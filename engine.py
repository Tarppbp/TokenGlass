"""Read-only Codex usage index. Only usage counters and log cursors are cached."""
from __future__ import annotations

import hashlib
import io
import json
import os
import re
import sqlite3
import zlib
from contextlib import closing
from dataclasses import dataclass, field, replace
from datetime import datetime
from pathlib import Path

try:
    import zstandard
except ImportError:
    zstandard = None


READ_ERRORS = (OSError, EOFError) + ((zstandard.ZstdError,) if zstandard else ())
COUNTERS = ("total_tokens", "cached_input_tokens", "output_tokens", "reasoning_output_tokens")
UUID = re.compile(r"[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}", re.I)
PRIVATE = re.compile(
    r"https?://\S+|[\w.+-]+@[\w.-]+\.[a-z]+|(?:sk-|ghp_|github_pat_|Bearer\s+)\S+"
    r"|(?:password|token|secret|密码|密钥)\s*[=:：]\s*\S+|[a-z0-9_-]{32,}", re.I
)


def _clean(text, length):
    line = (text or "").strip().split("\n", 1)[0].strip("# \t")
    line = " ".join(PRIVATE.sub("…", line).split())
    return line if len(line) <= length else line[:length - 1] + "…"


def _metadata(home):
    databases = sorted(home.glob("state_*.sqlite"), key=lambda path: path.stat().st_mtime)
    if not databases:
        return {}, {}
    with closing(sqlite3.connect(databases[-1].as_uri() + "?mode=ro", uri=True, timeout=0.2)) as db:
        fields = {row[1] for row in db.execute("PRAGMA table_info(threads)")}
        columns = ", ".join(name if name in fields else "NULL"
                            for name in ("id", "name", "title", "cwd", "model"))
        threads = {}
        for key, name, title, path, model in db.execute(f"SELECT {columns} FROM threads"):
            path = (path or "").removeprefix("\\\\?\\")
            label = _clean(name, 44) or _clean(title, 26)
            threads[key] = (label, _clean(name, 80) or _clean(title, 48), path, model)
        edges = {}
        if db.execute("PRAGMA table_info(thread_spawn_edges)").fetchone():
            edges = dict(db.execute("SELECT child_thread_id, parent_thread_id FROM thread_spawn_edges"))
    return threads, edges


def _counts(values):
    if not values or values.get("total_tokens") is None:
        return None
    if ("input_tokens" in values and "output_tokens" in values
            and values["input_tokens"] + values["output_tokens"] != values["total_tokens"]):
        return None
    return [int(values.get(key) or 0) for key in COUNTERS]


def _valid(counts):
    if not counts:
        return False
    total, cached, output, reasoning = counts
    return total > 0 and 0 <= reasoning <= output and 0 <= cached <= total - output


@dataclass
class _Rollout:
    thread: str
    identity: str = ""
    modified: int = -1
    size: int = 0
    offset: int = 0
    anchor: str = ""
    has_meta: bool = False
    parent: str = ""
    review: bool = False
    history_start: int = 0
    model: str = ""
    quota: dict | None = None
    rows: list = field(default_factory=list)
    invalid: int = 0

    def consume(self, record):
        kind = record["type"]
        item = record["payload"]
        if kind == "session_meta" and not self.has_meta:
            # Spawned rollouts can also contain a copy of the parent's metadata.
            self.has_meta = True
            self.thread = item.get("id") or self.thread
            source = item.get("source")
            agent = source.get("subagent", {}) if isinstance(source, dict) else {}
            if not isinstance(agent, dict):
                agent = {}
            self.parent = item.get("parent_thread_id") or (agent.get("thread_spawn") or {}).get("parent_thread_id") or ""
            self.review = agent.get("other") == "guardian"
            self.history_start = item.get("subagent_history_start_ordinal") or 0
            return
        if record.get("ordinal", self.history_start) < self.history_start:
            return
        if kind == "turn_context":
            self.model = item.get("model") or self.model
            return
        if kind != "event_msg" or item.get("type") != "token_count":
            return
        at = int(datetime.fromisoformat(record["timestamp"]).timestamp() * 1000)
        limits = item.get("rate_limits") or {}
        for window in (limits.get("primary"), limits.get("secondary")):
            if (limits.get("limit_id") in (None, "codex") and window
                    and window.get("window_minutes") == 10080
                    and window.get("used_percent") is not None and window.get("resets_at")):
                self.quota = {"at": at // 1000, "used": float(window["used_percent"]),
                              "reset": int(window["resets_at"])}
        info = item.get("info")
        if not info:
            return
        total = _counts(info.get("total_token_usage"))
        last = _counts(info.get("last_token_usage"))
        if total or last:
            self.rows.append([at, self.model, total, last])

    def parse(self, stream, compressed=False):
        for line in stream:
            prefix = line[:240]
            relevant = b'token_count' in prefix or b'turn_context' in prefix or b'session_meta' in prefix
            complete = compressed or line.endswith(b"\n")
            if not complete and not relevant:
                break
            try:
                if relevant:
                    self.consume(json.loads(line))
            except (ValueError, KeyError, TypeError, AttributeError, OverflowError):
                # Retain the cursor before a partial line so the next scan retries it.
                if not complete:
                    break
                self.invalid += 1
            self.offset += len(line)


def _anchor(stream, offset):
    start = max(0, offset - 512)
    stream.seek(start)
    return hashlib.blake2s(stream.read(offset - start), digest_size=16).hexdigest()


def _read(path, stat, old):
    match = UUID.search(path.name)
    thread = match[0] if match else path.name.split(".jsonl")[0]
    identity = str(stat.st_ino)
    current = _Rollout(thread, identity, stat.st_mtime_ns, stat.st_size)
    with path.open("rb") as stream:
        if path.suffix == ".zst":
            if zstandard is None:
                raise OSError("Missing zstandard")
            with zstandard.ZstdDecompressor().stream_reader(stream) as source:
                with io.BufferedReader(source, 256 * 1024) as reader:
                    current.parse(reader, compressed=True)
        else:
            if (old and old.identity == identity and stat.st_size > old.size
                    and old.anchor == _anchor(stream, old.offset)):
                # Keep the last known-good data if a concurrent read fails.
                current = replace(old, rows=old.rows.copy(), size=stat.st_size, modified=stat.st_mtime_ns)
            stream.seek(current.offset)
            current.parse(stream)
            current.anchor = _anchor(stream, current.offset)
    return current


def _aggregate(logs, threads, parents, issues):
    sources = list(logs)
    parents = dict(parents)
    for log in sources:
        if log.parent:
            parents[log.thread] = log.parent
    latest = max((log.quota for log in sources if log.quota), key=lambda q: q["at"], default=None)
    projects = {}
    events = []
    seen = set()
    for log in sources:
        root = log.thread
        visited = set()
        while root in parents and root not in visited:
            visited.add(root)
            root = parents[root]
        default_model = threads.get(log.thread, (None, None, None, None))[3]
        if log.review:
            default_model = "codex-auto-review"
        # Guardian retries sometimes clone the preceding guardian's last snapshot.
        stream = (log.review, (log.parent or log.thread) if log.review else log.thread)
        previous = None
        for at, model, total, last in log.rows:
            counts = last
            if total:
                if previous == total:
                    continue
                if previous and previous[0] < total[0]:
                    delta = [value - old for value, old in zip(total, previous)]
                    if _valid(delta):
                        counts = delta
                previous = total
            if not _valid(counts):
                continue
            key = (stream, tuple(total) if total else (at, *counts))
            if key in seen:
                continue
            seen.add(key)
            if root not in projects:
                name, title, path, _ = threads.get(root, (None, None, "", None))
                name = name or "会话 " + root[-6:]
                projects[root] = {"name": name, "title": title or name, "path": path}
            resolved = "codex-auto-review" if log.review else (model or default_model or "未知模型")
            events.append([at // 1000, root, resolved, *counts])
    events.sort(key=lambda event: event[0])
    if any(log.invalid for log in sources):
        issues.append("部分日志记录格式异常，已跳过。")
    return {"events": events, "projects": projects, "quota": latest, "issues": issues}


class Engine:
    """Call scan on one worker. Snapshot readers see only completed scans."""

    def __init__(self, codex_home: Path, cache_dir: Path):
        self.home = Path(codex_home).resolve()
        self.cache = Path(cache_dir) / "usage-v1.sqlite"
        self.logs = {}
        self.threads = {}
        self.edges = {}
        self._snapshot = {"events": [], "projects": {}, "quota": None, "issues": []}
        self._loaded = False

    def _load(self):
        self.cache.parent.mkdir(parents=True, exist_ok=True)
        with closing(sqlite3.connect(self.cache, timeout=0.3)) as db:
            db.execute("CREATE TABLE IF NOT EXISTS usage (path TEXT PRIMARY KEY, data BLOB)")
            for key, data in db.execute("SELECT path, data FROM usage"):
                try:
                    self.logs[key] = _Rollout(**json.loads(zlib.decompress(data)))
                except (zlib.error, ValueError, TypeError):
                    continue

    def _save(self, changed, removed):
        with closing(sqlite3.connect(self.cache, timeout=0.3)) as db, db:
            db.executemany("DELETE FROM usage WHERE path=?", ((key,) for key in removed))
            for key in changed:
                data = json.dumps(vars(self.logs[key]), separators=(",", ":")).encode()
                db.execute("INSERT OR REPLACE INTO usage VALUES (?,?)", (key, zlib.compress(data, 1)))

    def scan(self, progress=None):
        issues = []
        first = not self._loaded
        if first:
            try:
                self._load()
            except (OSError, sqlite3.Error):
                issues.append("本机索引不可用，正在从日志读取。")
            self._loaded = True
        try:
            threads, edges = _metadata(self.home)
        except (OSError, sqlite3.Error):
            threads, edges = self.threads, self.edges
            issues.append("暂时无法读取会话名称。")
        pending = []
        present = set()
        for directory in ("sessions", "archived_sessions"):
            for path in (self.home / directory).rglob("rollout-*.jsonl*"):
                if not path.name.endswith((".jsonl", ".jsonl.zst")):
                    continue
                key = hashlib.sha256(os.fsencode(path)).hexdigest()
                try:
                    stat = path.stat()
                except OSError:
                    present.add(key)
                    issues.append("部分日志暂时无法访问。")
                    continue
                present.add(key)
                old = self.logs.get(key)
                if (old and old.size == stat.st_size and old.modified == stat.st_mtime_ns
                        and old.identity == str(stat.st_ino)):
                    continue
                pending.append((stat.st_mtime_ns, key, path, stat))
        changed = []
        removed = self.logs.keys() - present
        for key in removed:
            del self.logs[key]
        if pending and progress:
            progress(0, len(pending))
        for index, (_, key, path, stat) in enumerate(sorted(pending, reverse=True), 1):
            try:
                self.logs[key] = _read(path, stat, self.logs.get(key))
                changed.append(key)
            except READ_ERRORS:
                issues.append("部分压缩日志暂时无法读取。" if path.suffix == ".zst" else "部分日志暂时无法访问。")
            if progress:
                progress(index, len(pending))
        if changed or removed:
            try:
                self._save(changed, removed)
            except (OSError, sqlite3.Error):
                issues.append("无法写入本机索引，本次数据仍可使用。")
        issues = list(dict.fromkeys(issues))
        if (first or changed or removed or issues != self._snapshot["issues"]
                or threads != self.threads or edges != self.edges):
            self.threads, self.edges = threads, edges
            self._snapshot = _aggregate(self.logs.values(), threads, edges, issues)

    def snapshot(self):
        return self._snapshot
