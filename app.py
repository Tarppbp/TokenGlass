"""TokenGlass desktop host. The renderer runs in a local WebView2 document."""
import base64
import ctypes
from ctypes import wintypes
import json
import os
from pathlib import Path
import threading
import time
import zlib

import webview
from engine import Engine
from pricing import PriceBook


ROOT = Path(__file__).resolve().parent
DATA = Path(os.environ["LOCALAPPDATA"]) / "TokenGlass"
HOME = Path(os.environ.get("CODEX_HOME") or Path.home() / ".codex")
TITLE = "TokenGlass"
user32 = ctypes.windll.user32


def enable_taskbar_minimize(hwnd):
    # WinForms drops these styles for a borderless form. Explorer checks them
    # when toggling the active taskbar button. Leave WS_CAPTION untouched.
    GWL_STYLE = -16
    WS_SYSMENU, WS_MINIMIZEBOX = 0x00080000, 0x00020000
    handle = wintypes.HWND(hwnd)
    style = user32.GetWindowLongW(handle, GWL_STYLE)
    updated = style | WS_SYSMENU | WS_MINIMIZEBOX
    if style != updated:
        user32.SetWindowLongW(handle, GWL_STYLE, updated)
        # SWP_FRAMECHANGED without moving, resizing, reordering or activating.
        user32.SetWindowPos(handle, None, 0, 0, 0, 0, 0x0020 | 0x0017)


def document():
    ui = ROOT / "ui"
    text = (ui / "index.html").read_text("utf-8")
    for name in ("logo.svg", "style.css", "dashboard.js"):
        text = text.replace("{{" + name + "}}", (ui / name).read_text("utf-8"))
    return text


def pack(value):
    raw = json.dumps(value, ensure_ascii=False, separators=(",", ":")).encode("utf-8")
    return base64.b64encode(zlib.compress(raw, 2)).decode("ascii")


class Monitor:
    """Keep the WebView responsive during the initial index and subsequent scans."""
    def __init__(self):
        self.stop = threading.Event()
        self.wake = threading.Event()
        self.interval = 3
        self.status = {"checked": 0, "attempt": 0, "error": "", "progress": [0, 0]}
        self.feed = (0, None, None)

    def progress(self, done, total):
        self.status = dict(self.status, progress=[done, total])

    def publish(self, snapshot):
        version, previous, _ = self.feed
        if previous == snapshot:
            self.status = dict(self.status, checked=time.time(), attempt=time.time(), error="")
            return
        # Most refreshes add only a few rows. A rotated log or a late event
        # invalidates the prefix and the renderer receives a new snapshot.
        delta = None
        if previous is not None:
            size = len(previous["events"])
            if snapshot["events"][:size] == previous["events"]:
                delta = pack(dict(snapshot, events=snapshot["events"][size:]))
        self.feed = (version + 1, snapshot, delta)
        self.status = dict(self.status, checked=time.time(), attempt=time.time(), error="")

    def run(self):
        engine = None
        while not self.stop.is_set():
            self.wake.clear()
            started = time.monotonic()
            try:
                if engine is None:
                    engine = Engine(HOME, DATA / "index")
                engine.scan(progress=self.progress)
                self.publish(engine.snapshot())
            except Exception as exc:
                self.status = dict(self.status, attempt=time.time(), error=type(exc).__name__)
                engine = None
            self.wake.wait(max(0.2, self.interval - (time.monotonic() - started)))


def fit_bounds(rect, work, minimum, snap=0):
    """Constrain physical screen coordinates, including negative monitor origins."""
    x, y, width, height = rect
    left, top, right, bottom = work
    width = min(max(width, minimum[0]), right - left)
    height = min(max(height, minimum[1]), bottom - top)
    x = left if x <= left + snap else min(x, right - width)
    y = top if y <= top + snap else min(y, bottom - height)
    if right - x - width <= snap:
        x = right - width
    if bottom - y - height <= snap:
        y = bottom - height
    return [x, y, width, height]


class Bridge:
    def __init__(self, monitor):
        self._monitor = monitor
        self._prices = PriceBook(DATA)
        self._window = None
        self._saved = None
        self._settings = DATA / "preferences.json"
        self._pref_lock = threading.Lock()
        self._geometry = DATA / "window.json"
        self._positions = {}
        self._timer = None
        try:
            saved = json.loads(self._geometry.read_text("utf-8"))
            if isinstance(saved, dict):
                for key in ("main", "mini"):
                    rect = saved.get(key)
                    if (isinstance(rect, list) and len(rect) == 4
                            and all(type(n) is int and abs(n) < 100000 for n in rect)
                            and min(rect[2:]) > 0):
                        self._positions[key] = rect
                self._positions["maximized"] = saved.get("maximized") is True
        except (OSError, ValueError):
            pass

    def prices(self, mode):
        if mode == "local":
            return self._prices.state
        return self._prices.refresh(force=mode == "manual")

    def preferences(self):
        try:
            prefs = json.loads(self._settings.read_text("utf-8"))
            if isinstance(prefs, dict):
                return prefs
        except (OSError, ValueError):
            pass
        return {}

    def remember(self, theme, period, options):
        if theme not in ("light", "dark", "system") or period not in ("today", "12h", "24h", "7d", "30d", "all"):
            return
        if not isinstance(options, dict) or options.get("start") not in ("monitor", "home", "projects", "models", "history"):
            return
        prefs = {"theme": theme, "period": period, "start": options["start"]}
        for field in ("smooth", "compact", "reduce", "shortcuts"):
            prefs[field] = bool(options.get(field))
        prefs["autoPrices"] = options.get("autoPrices", True) is True
        prefs["historical"] = options.get("historical", True) is True
        code = options.get("currency")
        prefs["currency"] = code if isinstance(code, str) and code in self._prices.state["fx"]["rates"] else "USD"
        with self._pref_lock:
            temp = self._settings.with_suffix(".tmp")
            temp.write_text(json.dumps(prefs), "utf-8")
            temp.replace(self._settings)

    def cadence(self, seconds):
        if seconds in (1, 5, 15):
            previous = self._monitor.interval
            self._monitor.interval = seconds
            if seconds < previous:
                self._monitor.wake.set()

    def poll(self, version):
        monitor = self._monitor
        revision, snapshot, delta = monitor.feed
        status = dict(monitor.status, version=revision)
        if revision and revision != version:
            append = version == revision - 1 and delta is not None
            status.update(append=append, payload=delta if append else pack(snapshot))
        return status

    def refresh(self):
        self._monitor.wake.set()

    def copy_number(self, value):
        from System import Action
        from System.Windows.Forms import Clipboard
        if isinstance(value, int) and value >= 0:
            self._window.native.Invoke(Action(lambda: Clipboard.SetText(str(value))))

    def _place(self, rect, mini=False):
        from System.Drawing import Rectangle, Size
        from System.Windows.Forms import Screen
        form = self._window.native
        area = Screen.FromRectangle(Rectangle(*rect)).WorkingArea
        scale = (user32.GetDpiForWindow(form.Handle.ToInt64()) or 96) / 96
        minimum = (min(area.Width, round(820 * scale)), min(area.Height, round(600 * scale)))
        if mini:
            minimum = (1, 1)
            rect = [*rect[:2], round(348 * scale), round(176 * scale)]
        result = fit_bounds(rect, (area.Left, area.Top, area.Right, area.Bottom),
                            minimum, round(14 * scale) if mini else 0)
        if form.MinimumSize != Size(*minimum):
            form.MinimumSize = Size(*minimum)
        bounds = Rectangle(*result)
        if form.Bounds != bounds:
            form.Bounds = bounds
        return result

    def _save_position(self, *_):
        from System.Windows.Forms import FormWindowState
        form = self._window.native
        if form.IsDisposed or form.WindowState == FormWindowState.Minimized:
            return
        if user32.GetAsyncKeyState(1) & 0x8000:
            return
        mini = self._saved is not None
        updated = self._positions.copy()
        maximized = form.WindowState == FormWindowState.Maximized
        if not mini:
            updated["maximized"] = maximized
        if not maximized:
            r = form.Bounds
            updated["mini" if mini else "main"] = self._place([r.X, r.Y, r.Width, r.Height], mini)
        if updated == self._positions:
            return
        try:
            temp = self._geometry.with_suffix(".tmp")
            temp.write_text(json.dumps(updated), "utf-8")
            temp.replace(self._geometry)
            self._positions = updated
        except OSError:
            pass

    def _queue_save(self, *_):
        self._timer.Stop()
        self._timer.Start()

    def _save_when_idle(self, *_):
        if not user32.GetAsyncKeyState(1) & 0x8000:
            self._timer.Stop()
            self._save_position()

    def _display_changed(self, *_):
        from System import Action
        form = self._window.native
        if not form.IsDisposed and form.IsHandleCreated:
            form.BeginInvoke(Action(self._update_screen))

    def _update_screen(self):
        from System.Windows.Forms import FormWindowState, Screen
        form = self._window.native
        if form.WindowState == FormWindowState.Maximized:
            form.MaximizedBounds = Screen.FromControl(form).WorkingArea
        self._queue_save()

    def _closing(self, *_):
        from Microsoft.Win32 import SystemEvents
        SystemEvents.DisplaySettingsChanged -= self._display_changed
        self._timer.Stop()
        self._save_position()

    def action(self, command):
        window = self._window
        if command == "repository":
            os.startfile("https://github.com/Tarppbp/TokenGlass")
        elif command == "close":
            window.destroy()
        elif command == "minimize":
            window.minimize()
        else:
            from System import Action
            from System.Windows.Forms import Screen, FormWindowState, Timer
            form = window.native

            def apply():
                hwnd = form.Handle.ToInt64()
                scale = user32.GetDpiForWindow(hwnd) / 96
                work = Screen.FromControl(form).WorkingArea
                maximized = form.WindowState == FormWindowState.Maximized
                if command == "setup":
                    # WinForms may choose a cascaded position on high-DPI displays.
                    width = min(int(1240 * scale), work.Width - int(44 * scale))
                    height = min(int(850 * scale), work.Height - int(38 * scale))
                    default = [work.Left + (work.Width - width) // 2,
                               work.Top + (work.Height - height) // 2, width, height]
                    self._place(self._positions.get("main", default))
                    if self._positions.get("maximized"):
                        form.MaximizedBounds = Screen.FromControl(form).WorkingArea
                        form.WindowState = FormWindowState.Maximized
                    if self._timer is None:
                        self._timer = Timer()
                        self._timer.Interval = 300
                        self._timer.Tick += self._save_when_idle
                        form.LocationChanged += self._queue_save
                        form.SizeChanged += self._queue_save
                        from Microsoft.Win32 import SystemEvents
                        SystemEvents.DisplaySettingsChanged += self._display_changed
                        form.FormClosing += self._closing
                        self._queue_save()
                    enable_taskbar_minimize(hwnd)
                    radius = ctypes.c_int(2)
                    ctypes.windll.dwmapi.DwmSetWindowAttribute(
                        wintypes.HWND(hwnd), 33, ctypes.byref(radius), 4)
                    form.webview.CoreWebView2.Settings.AreBrowserAcceleratorKeysEnabled = False
                    form.webview.CoreWebView2.Settings.IsZoomControlEnabled = False
                    form.webview.CoreWebView2.Settings.IsPinchZoomEnabled = False
                elif command == "maximize" and not self._saved:
                    self._save_position()
                    form.MaximizedBounds = work
                    form.WindowState = FormWindowState.Normal if maximized else FormWindowState.Maximized
                elif command == "mini" and not self._saved:
                    self._save_position()
                    if maximized:
                        form.WindowState = FormWindowState.Normal
                    r = form.Bounds
                    self._saved = ([r.X, r.Y, r.Width, r.Height], maximized)
                    default = [work.Right - int(368 * scale), work.Top + int(26 * scale),
                               int(348 * scale), int(176 * scale)]
                    self._place(self._positions.get("mini", default), mini=True)
                    form.TopMost = True
                elif command == "expand" and self._saved:
                    self._save_position()
                    bounds, was_max = self._saved
                    form.TopMost = False
                    self._saved = None
                    self._place(bounds)
                    if was_max:
                        form.MaximizedBounds = Screen.FromControl(form).WorkingArea
                        form.WindowState = FormWindowState.Maximized
                elif command.startswith("size-") and not maximized and not self._saved:
                    edges = ("w", "e", "n", "nw", "ne", "s", "sw", "se")
                    if command[5:] in edges:
                        user32.ReleaseCapture()
                        user32.SendMessageW(hwnd, 0x0112, 0xF001 + edges.index(command[5:]), 0)

            form.Invoke(Action(apply))


def main():
    kernel = ctypes.windll.kernel32
    kernel.CreateMutexW.restype = wintypes.HANDLE
    mutex = kernel.CreateMutexW(None, False, "Local\\TokenGlass.Usage.Monitor")
    if mutex and kernel.GetLastError() == 183:
        hwnd = user32.FindWindowW(None, TITLE)
        if hwnd:
            if user32.IsIconic(hwnd):
                user32.ShowWindow(hwnd, 9)
            user32.SetForegroundWindow(hwnd)
        return
    DATA.mkdir(parents=True, exist_ok=True)
    user32.SetProcessDpiAwarenessContext(-4)
    rect = wintypes.RECT()
    user32.SystemParametersInfoW(48, 0, ctypes.byref(rect), 0)
    scale = user32.GetDpiForSystem() / 96
    width = min(1240, int((rect.right - rect.left) / scale) - 44)
    height = min(850, int((rect.bottom - rect.top) / scale) - 38)
    monitor = Monitor()
    bridge = Bridge(monitor)
    threading.Thread(target=monitor.run, daemon=True).start()
    webview.settings["ALLOW_FILE_URLS"] = False
    window = webview.create_window(
        TITLE, html=document(), js_api=bridge, width=width, height=height,
        min_size=(min(width, 820), min(height, 600)), frameless=True,
        easy_drag=False, shadow=True, background_color="#FAFAFB",
    )
    bridge._window = window
    window.events.closed += monitor.stop.set
    webview.start(gui="edgechromium", private_mode=False,
                  storage_path=str(DATA / "WebView"), icon=str(ROOT / "app.ico"))


if __name__ == "__main__":
    try:
        main()
    except Exception as error:
        user32.MessageBoxW(None, f"TokenGlass 启动失败（{type(error).__name__}）。请检查 WebView2 运行时和本地数据目录。", TITLE, 16)
