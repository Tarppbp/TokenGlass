"""Public price discovery. No session data, credentials or model requests."""
import json
import math
import re
import threading
import time
import urllib.request
from pathlib import Path

OFFICIAL = "https://developers.openai.com/api/docs/pricing.md"
BACKUP = "https://raw.githubusercontent.com/Tarppbp/TokenGlass/main/prices.json"
SEED = Path(__file__).with_name("prices.json")
MODEL = re.compile(r"[a-z0-9][a-z0-9_.-]{0,99}")


def download(url):
    request = urllib.request.Request(url, headers={"User-Agent": "TokenGlass/1.3"})
    with urllib.request.urlopen(request, timeout=9) as response:
        raw = response.read(1_000_001)
        if len(raw) > 1_000_000:
            raise ValueError("unexpected size")
        return raw


def number(value):
    return type(value) in (int, float) and math.isfinite(value) and 0 < value <= 100000


def valid(row):
    return (isinstance(row, list) and len(row) in (3, 6)
            and all(number(v) or (i % 3 == 1 and v is None) for i, v in enumerate(row))
            and all(row[i] is None or row[i] <= row[i-1] for i in range(1, len(row), 3)))


def parse_prices(raw):
    """Read only the Standard text and Codex tables, using column names."""
    result = {}
    active = False
    header = []
    for line in raw.decode("utf-8").splitlines():
        line = line.strip()
        if line.startswith("### Standard pricing data"):
            active = True
        elif line.startswith("#") or line in ("Fast", "Batch", "Ultrafast"):
            active = False
        if not line.startswith("|"):
            header = []
            continue
        cells = [v.strip() for v in line.strip("|").split("|")]
        if "Model" in cells:
            header = cells
            continue
        if not header or cells[0].startswith("---"):
            continue
        fields = dict(zip(header, cells))
        codex = fields.get("Category") == "Codex" and "30m write" in header
        if not (active or codex):
            continue
        if len(cells) != len(header):
            raise ValueError("unexpected columns")
        model = fields["Model"].split(" (")[0].lower()
        if not MODEL.fullmatch(model):
            continue
        prefixes = ("Short context ", "Long context ") if "Short context input" in header else ("",)
        rates = []
        for prefix in prefixes:
            for key in ("Input", "Cached input", "Output"):
                value = fields.get(prefix + (key.lower() if prefix else key), "")
                if value == "-":
                    rates.append(None)
                elif re.fullmatch(r"\$\d+(\.\d+)?", value):
                    rates.append(float(value[1:]))
                else:
                    raise ValueError("unexpected price")
        if not valid(rates) or (model in result and result[model] != rates):
            raise ValueError("inconsistent pricing")
        result[model] = rates
    if len(result) < 10 or not any(len(v) == 6 for v in result.values()):
        raise ValueError("incomplete tables")
    return result


def validate(state, bundled=False):
    if not isinstance(state, dict) or not isinstance(state.get("models"), dict):
        raise ValueError("missing price table")
    if type(state.get("checked", 0)) is not int or type(state.get("at")) is not int:
        raise ValueError("invalid date")
    if not bundled and max(state["at"], state.get("checked", 0)) > time.time()+3600:
        raise ValueError("future timestamp")
    if state["at"] <= 0 or len(state["models"]) < 10:
        raise ValueError("invalid timestamp or size")
    for key, history in state["models"].items():
        if not MODEL.fullmatch(key) or not history:
            raise ValueError("invalid model")
        previous = 0
        for stamp, rates in history:
            if not previous < stamp <= state["at"] or not valid(rates):
                raise ValueError("invalid price history")
            previous = stamp
    return state


class PriceBook:
    def __init__(self, directory):
        self.path = directory / "prices.json"
        self.lock = threading.Lock()
        self.state = validate(json.loads(SEED.read_bytes()), bundled=True)
        try:
            self.state = validate(json.loads(self.path.read_bytes()))
        except (OSError, ValueError, TypeError, KeyError, AttributeError):
            pass

    def refresh(self, force=False):
        with self.lock:
            now = int(time.time())
            old = self.state
            if not force and 0 <= now - old.get("checked", 0) < 86400:
                return old
            data = dict(old, checked=now, warning="")
            warnings = []
            try:
                rates = parse_prices(download(OFFICIAL))
                previous = old["models"].keys() - set(old.get("missing", []))
                if len(rates.keys() & previous) < len(previous) * .8:
                    raise ValueError("unexpected missing models")
                source = "OpenAI"
                stamp = now
            except Exception:
                try:
                    backup = validate(json.loads(download(BACKUP)))
                    if backup["at"] <= old["at"]:
                        raise ValueError("older backup")
                    rates = {k: v[-1][1] for k, v in backup["models"].items()}
                    source, stamp = "GitHub", backup["at"]
                    warnings.append("官网暂不可用，使用项目备份")
                except Exception:
                    rates = {}
                    warnings.append("价格更新失败，沿用本地价格")
            if rates and stamp >= old["at"]:
                models = old["models"].copy()
                for key, values in rates.items():
                    history = models.get(key, [])
                    if not history or history[-1][1] != values:
                        models[key] = [item for item in history if item[0] < stamp] + [[stamp, values]]
                data.update(at=stamp, source=source, models=models, missing=sorted(models.keys()-rates.keys()))
            data["warning"] = " · ".join(warnings)
            validate(data, bundled=old["at"] > now)
            try:
                temp = self.path.with_suffix(".tmp")
                temp.write_text(json.dumps(data, ensure_ascii=False), "utf-8")
                temp.replace(self.path)
            except OSError:
                data["warning"] += " 价格未能保存"
            self.state = data
            return data
