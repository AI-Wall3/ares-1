#!/usr/bin/env python3
"""duo_server.py - statischer Webserver + kontrollierter Speicher-Endpunkt fuer das ARES-1-Duo.
Schreibt NUR nach <dir>/duo_data, nur whitelisted Dateinamen/Endungen, ueberschreibt nie,
fuehrt keinen Code aus (nur Syntaxpruefung)."""
import argparse, ast, hashlib, json, os, re, sqlite3, subprocess, sys, tempfile, time
from dataclasses import asdict, dataclass, field
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from typing import Any, Literal

NAME_RE = re.compile(r"^[A-Za-z0-9][A-Za-z0-9._-]{0,63}$")
EXTS = {".py", ".sql", ".json", ".csv", ".md", ".txt"}
JS_EXTS = {".js"}
MAX_CHARS = 300_000
JS_FORBIDDEN = re.compile(r"\b(fetch|XMLHttpRequest|importScripts|WebSocket|Worker|indexedDB|document|window|localStorage|sessionStorage|Function)\b")
JS_DANGEROUS = re.compile(r"\b(eval|open|require)\s*\(")
RISKY_IMPORTS = {"subprocess", "socket", "ctypes", "shutil", "urllib", "requests", "http"}
RISKY_CALLS = {"eval", "exec", "compile", "__import__", "system", "popen", "rmtree", "remove", "unlink"}


def check_content(ext, text, lab_modules=False):
    warnings = []
    if ext == ".js":
        if not lab_modules:
            raise ValueError("JavaScript-Dateien deaktiviert (Server ohne --lab-modules)")
        forbidden = sorted(set(JS_FORBIDDEN.findall(text)))
        if forbidden:
            raise ValueError("JavaScript: verbotene Globals: " + ", ".join(forbidden))
        warnings = sorted(set(JS_DANGEROUS.findall(text)))
        with tempfile.NamedTemporaryFile("w", suffix=".js", encoding="utf-8", delete=False) as fh:
            fh.write(text)
            tmp = fh.name
        try:
            try:
                cp = subprocess.run([Handler.node, "--check", tmp], capture_output=True, text=True, timeout=10)
            except subprocess.TimeoutExpired:
                raise ValueError("JavaScript-Pruefung: Timeout")
            if cp.returncode != 0:
                raise ValueError("JavaScript-Syntax: " + (cp.stderr or cp.stdout).strip()[-300:])
        finally:
            if os.path.exists(tmp):
                os.unlink(tmp)
        return "JavaScript-Syntax OK (node --check)" + (" | WARNUNG " + ",".join(warnings) if warnings else ""), warnings
    if ext == ".py":
        tree = ast.parse(text)  # SyntaxError -> 422
        for node in ast.walk(tree):
            if isinstance(node, ast.Import):
                names = {a.name.split(".")[0] for a in node.names}
            elif isinstance(node, ast.ImportFrom):
                names = {(node.module or "").split(".")[0]}
            else:
                names = set()
            for n in names & RISKY_IMPORTS:
                warnings.append(f"Import {n}")
            if isinstance(node, ast.Call):
                fn = node.func
                nm = fn.id if isinstance(fn, ast.Name) else getattr(fn, "attr", "")
                if nm in RISKY_CALLS:
                    warnings.append(f"Aufruf {nm}()")
        return "Python-Syntax OK", sorted(set(warnings))
    if ext == ".json":
        json.loads(text)
        return "JSON gueltig", warnings
    if ext == ".sql":
        if not sqlite3.complete_statement(text):
            raise ValueError("SQL endet nicht mit vollstaendigem Statement (;)")
        return "SQL-Statements vollstaendig", warnings
    return "ungeprueft (Textformat)", warnings


# ---- optionale Ausfuehrung (nur mit --run): Test-Runner mit AST-Gate. KEINE echte Sicherheitsgrenze! ----
ALLOWED_IMPORTS = {"argparse", "json", "math", "statistics", "random", "dataclasses", "typing", "collections", "itertools",
                   "heapq", "re", "datetime", "csv", "io", "hashlib", "enum", "functools", "decimal", "fractions",
                   "textwrap", "unittest", "copy", "operator", "string", "time", "cmath", "bisect", "abc", "os", "sys"}
ATTR_ALLOW = {"os": {"path", "sep", "linesep", "getenv", "environ", "getcwd"},
              "sys": {"argv", "exit", "stdout", "stderr", "stdin", "version_info", "maxsize"}}
BANNED_NAMES = {"eval", "exec", "compile", "__import__", "open", "input", "breakpoint", "globals", "locals", "vars",
                "getattr", "setattr", "delattr", "forschungsleitung"}
DUNDER_OK = {"__init__", "__name__", "__doc__", "__file__"}

# ---- Sol-Expansion: konstruktive Duo-Bau-Tools (Update #004/#005) ----
VALID_MODULE_TYPES = {"HAB", "AGR", "ISRU", "SOL", "FAB", "IND", "LAB", "STOR", "PARK"}
VALID_ACTIONS = {"create", "upgrade", "reconfigure"}
VALID_NETWORK_KINDS = {"road", "pipe", "power"}


@dataclass
class ModuleSpec:
    id: str
    type: str
    x: int
    y: int
    width: int
    height: int
    tier: int = 1
    elevation: float = 1.2
    hull_style: str = "truss_bay"
    roof_detail: str = "vents"
    palette_id: str = "mars_habitat"
    build_progress: float = 1.0
    wear: float = 0.0
    status_flag: str = "normal"
    ports: list[dict[str, str]] = field(default_factory=list)
    asset_id: str = ""
    generator_type: str = ""


def _as_module_spec(raw: Any) -> ModuleSpec:
    if not isinstance(raw, dict):
        raise ValueError("module_spec muss ein Objekt sein")
    mid = str(raw.get("id") or "").strip()
    if not re.fullmatch(r"[A-Za-z][A-Za-z0-9_-]{0,31}", mid):
        raise ValueError("Modul-ID ungueltig")
    mtype = str(raw.get("type") or "HAB").upper()
    if mtype not in VALID_MODULE_TYPES:
        raise ValueError("Modultyp ungueltig: " + mtype)
    try:
        x, y = int(raw.get("x", 0)), int(raw.get("y", 0))
        w, h = int(raw.get("width", raw.get("w", 4))), int(raw.get("height", raw.get("h", 3)))
    except (TypeError, ValueError) as exc:
        raise ValueError("Grid-Geometrie ungueltig") from exc
    if w <= 0 or h <= 0:
        raise ValueError("Modulgroesse muss positiv sein")
    ports = raw.get("ports", [])
    if not isinstance(ports, list):
        raise ValueError("ports muss eine Liste sein")
    clean_ports = []
    for p in ports[:12]:
        if isinstance(p, dict):
            clean_ports.append({
                "side": str(p.get("side", "north"))[:12],
                "type": str(p.get("type", "road"))[:12],
            })
    return ModuleSpec(
        id=mid, type=mtype, x=x, y=y, width=w, height=h,
        tier=min(3, max(1, int(raw.get("tier", 1)))),
        elevation=min(3.0, max(0.4, float(raw.get("elevation", 1.2)))),
        hull_style=str(raw.get("hull_style", "truss_bay"))[:24],
        roof_detail=str(raw.get("roof_detail", "vents"))[:24],
        palette_id=str(raw.get("palette_id", "mars_habitat"))[:24],
        build_progress=min(1.0, max(0.0, float(raw.get("build_progress", 1.0)))),
        wear=min(1.0, max(0.0, float(raw.get("wear", 0.0)))),
        status_flag=str(raw.get("status_flag", "normal"))[:16],
        ports=clean_ports,
        asset_id=str(raw.get("asset_id", raw.get("assetId", "")) or "")[:32],
        generator_type=str(raw.get("generator_type", raw.get("generatorType", raw.get("isoType", ""))) or "")[:32],
    )


class ColonyExpansionController:
    """Prueft Modul-Patches auf dem Grid und plant Netzwerkverbindungen.

    Der Controller ist zustandsarm: Modules/roads kommen pro Request aus dem
    Browser-Weltzustand. Damit bleibt die Experimentelle-Forschungsumgebung² im Browser die Autoritaet.
    """

    def __init__(self, grid_width: int = 80, grid_height: int = 45,
                 modules: list[dict[str, Any]] | None = None,
                 roads: list[Any] | None = None):
        self.grid_width = max(8, min(160, int(grid_width)))
        self.grid_height = max(8, min(100, int(grid_height)))
        self.modules: dict[str, ModuleSpec] = {}
        for raw in modules or []:
            try:
                spec = _as_module_spec(raw)
            except (ValueError, TypeError):
                continue
            self.modules[spec.id] = spec
        self.roads: set[tuple[int, int]] = set()
        for q in roads or []:
            if isinstance(q, (list, tuple)) and len(q) == 2:
                try:
                    self.roads.add((int(q[0]), int(q[1])))
                except (TypeError, ValueError):
                    pass
        self.staged_patches: list[dict[str, Any]] = []
        self.dirty_module_ids: set[str] = set()

    def snapshot(self) -> dict[str, Any]:
        return {
            "grid": {"width": self.grid_width, "height": self.grid_height},
            "modules": [asdict(m) for m in self.modules.values()],
            "roads": [{"x": x, "y": y} for x, y in sorted(self.roads)],
        }

    def _overlaps(self, x: int, y: int, w: int, h: int, ignore_id: str | None = None) -> bool:
        if x < 0 or y < 0 or x + w > self.grid_width or y + h > self.grid_height:
            return True
        for mid, m in self.modules.items():
            if mid == ignore_id:
                continue
            if not (x + w <= m.x or m.x + m.width <= x or y + h <= m.y or m.y + m.height <= y):
                return True
        return False

    def _find_nearby_slot(self, x: int, y: int, w: int, h: int, max_radius: int = 12) -> tuple[int, int] | None:
        for r in range(1, max_radius + 1):
            for dx in range(-r, r + 1):
                for dy in range(-r, r + 1):
                    if abs(dx) != r and abs(dy) != r:
                        continue
                    nx, ny = x + dx, y + dy
                    if not self._overlaps(nx, ny, w, h):
                        return nx, ny
        return None

    def get_sol_needs_report(self, sol: int, colony_state: dict[str, Any]) -> dict[str, Any]:
        raw = colony_state.get("needs") if isinstance(colony_state, dict) else None
        needs = {k: min(1.0, max(0.0, float(v))) for k, v in (raw or {}).items()} if isinstance(raw, dict) else {}
        defaults = {
            "housing": max(0.0, 1.0 - float(colony_state.get("housing", 0.7) or 0)),
            "food": max(0.0, 1.0 - float(colony_state.get("food", 0.6) or 0)),
            "water": max(0.0, 1.0 - float(colony_state.get("water", 0.6) or 0)),
            "power": max(0.0, 1.0 - float(colony_state.get("power", 0.6) or 0)),
            "tools": max(0.0, 1.0 - float(colony_state.get("tools", 0.7) or 0)),
            "maintenance": max(0.0, 1.0 - float(colony_state.get("maintenance", 0.8) or 0)),
            "social_space": max(0.0, 1.0 - float(colony_state.get("social_space", 0.8) or 0)),
        }
        for k, v in defaults.items():
            needs.setdefault(k, v)
        prioritized = sorted(needs.items(), key=lambda item: item[1], reverse=True)
        return {
            "ok": True, "sol": int(sol), "grid_size": {"width": self.grid_width, "height": self.grid_height},
            "module_count": len(self.modules), "needs_deficit": needs,
            "top_priorities": [{"category": k, "deficit": round(v, 3)} for k, v in prioritized[:3]],
            "sectors": (colony_state.get("sectors") or [])[:8] if isinstance(colony_state, dict) else [],
        }

    def propose_module_patch(self, action: str, module_spec: Any, rationale: str = "") -> dict[str, Any]:
        if action not in VALID_ACTIONS:
            return {"ok": False, "error": "Ungueltige Aktion: " + str(action)}
        try:
            spec = _as_module_spec(module_spec)
        except (ValueError, TypeError) as exc:
            return {"ok": False, "error": str(exc)}
        if action == "create":
            if spec.id in self.modules:
                return {"ok": False, "error": "Modul existiert bereits: " + spec.id}
            if self._overlaps(spec.x, spec.y, spec.width, spec.height):
                alt = self._find_nearby_slot(spec.x, spec.y, spec.width, spec.height)
                return {
                    "ok": False,
                    "error": "Fussabdruck ueberlappt ein Modul oder liegt ausserhalb des Grids",
                    "suggested_slot": {"x": alt[0], "y": alt[1]} if alt else None,
                }
            spec.build_progress = min(spec.build_progress, 0.25)
            self.modules[spec.id] = spec
            self.dirty_module_ids.add(spec.id)
            self.staged_patches.append({"action": action, "id": spec.id, "rationale": str(rationale)[:240]})
            return {"ok": True, "module": asdict(spec)}
        old = self.modules.get(spec.id)
        if old is None:
            return {"ok": False, "error": "Modul nicht gefunden: " + spec.id}
        nx, ny = int(module_spec.get("x", old.x)), int(module_spec.get("y", old.y))
        nw = int(module_spec.get("width", module_spec.get("w", old.width)))
        nh = int(module_spec.get("height", module_spec.get("h", old.height)))
        if self._overlaps(nx, ny, nw, nh, ignore_id=spec.id):
            alt = self._find_nearby_slot(nx, ny, nw, nh)
            return {"ok": False, "error": "Neuer Fussabdruck kollidiert", "suggested_slot": {"x": alt[0], "y": alt[1]} if alt else None}
        old.x, old.y, old.width, old.height = nx, ny, nw, nh
        if action == "upgrade":
            old.tier = min(3, old.tier + 1)
            old.elevation = min(3.0, old.elevation + 0.3)
            old.build_progress = 0.5
        aliases = {"asset_id": ("assetId",), "generator_type": ("generatorType", "isoType")}
        for key in ("hull_style", "roof_detail", "palette_id", "status_flag", "wear", "build_progress", "ports", "asset_id", "generator_type"):
            if key in module_spec or any(alias in module_spec for alias in aliases.get(key, ())):
                setattr(old, key, getattr(spec, key))
        self.dirty_module_ids.add(spec.id)
        self.staged_patches.append({"action": action, "id": spec.id, "rationale": str(rationale)[:240]})
        return {"ok": True, "module": asdict(old)}

    def route_network(self, from_id: str, to_id: str, kind: str = "road") -> dict[str, Any]:
        kind = str(kind)
        if kind not in VALID_NETWORK_KINDS:
            return {"ok": False, "error": "Netzwerkart ungueltig: " + kind}
        a, b = self.modules.get(str(from_id)), self.modules.get(str(to_id))
        if not a or not b:
            return {"ok": False, "error": "Beide Modul-IDs muessen existieren"}
        blocked = set()
        for mod in self.modules.values():
            if mod.id in (a.id, b.id):
                continue
            for xx in range(mod.x, mod.x + mod.width):
                for yy in range(mod.y, mod.y + mod.height):
                    blocked.add((xx, yy))
        start = (a.x + a.width // 2, a.y + a.height // 2)
        goal = (b.x + b.width // 2, b.y + b.height // 2)
        queue, prev = [start], {start: None}
        for node in queue:
            if node == goal:
                break
            for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                nxt = (node[0] + dx, node[1] + dy)
                if not (0 <= nxt[0] < self.grid_width and 0 <= nxt[1] < self.grid_height):
                    continue
                if nxt in blocked or nxt in prev:
                    continue
                prev[nxt] = node
                queue.append(nxt)
        if goal not in prev:
            return {"ok": False, "error": "Kein freier Pfad gefunden"}
        path, node = [], goal
        while node is not None:
            path.append(node)
            node = prev[node]
        path.reverse()
        if kind == "road":
            self.roads.update(path)
        return {
            "ok": True, "kind": kind, "from_id": a.id, "to_id": b.id,
            "tile_count": len(path), "tiles": [{"x": x, "y": y} for x, y in path],
        }

    def commit_sol_expansion(self, sol: int, summary: str) -> dict[str, Any]:
        payload = {
            "ok": True, "sol": int(sol), "summary": str(summary)[:240],
            "patches": list(self.staged_patches),
            "dirty_module_ids": sorted(self.dirty_module_ids),
            "modules": [asdict(m) for m in self.modules.values()],
            "roads": [{"x": x, "y": y} for x, y in sorted(self.roads)],
        }
        self.staged_patches.clear()
        self.dirty_module_ids.clear()
        return payload


def _expansion_operation(ctrl, kind, payload):
    if kind == "patch":
        return ctrl.propose_module_patch(payload.get("action", ""), payload.get("module_spec") or {}, payload.get("rationale", ""))
    if kind == "route":
        return ctrl.route_network(payload.get("from_id", ""), payload.get("to_id", ""), payload.get("kind", "road"))
    raise ValueError("Unbekannte Bauoperation")


def gate(files):
    stems = {Path(n).stem for n in files}
    for name, text in files.items():
        for node in ast.walk(ast.parse(text)):
            if isinstance(node, (ast.Import, ast.ImportFrom)):
                if isinstance(node, ast.ImportFrom) and node.level:
                    raise ValueError(f"{name}: relativer Import nicht erlaubt")
                mods = [a.name for a in node.names] if isinstance(node, ast.Import) else [node.module or ""]
                for m in mods:
                    root = m.split(".")[0]
                    if root not in ALLOWED_IMPORTS and root not in stems:
                        raise ValueError(f"{name}: Import '{root}' nicht erlaubt")
                if isinstance(node, ast.ImportFrom) and (node.module or "") in ATTR_ALLOW:
                    for a in node.names:
                        if a.name not in ATTR_ALLOW[node.module]:
                            raise ValueError(f"{name}: from {node.module} import {a.name} nicht erlaubt")
            elif isinstance(node, ast.Name) and node.id in BANNED_NAMES:
                raise ValueError(f"{name}: Name '{node.id}' verboten")
            elif isinstance(node, ast.Attribute):
                if node.attr.startswith("__") and node.attr not in DUNDER_OK:
                    raise ValueError(f"{name}: Attribut '{node.attr}' verboten")
                if isinstance(node.value, ast.Name) and node.value.id in ATTR_ALLOW and node.attr not in ATTR_ALLOW[node.value.id]:
                    raise ValueError(f"{name}: {node.value.id}.{node.attr} nicht erlaubt")


def run_tests(files, target, timeout):
    mod = Path(target).stem
    with tempfile.TemporaryDirectory(prefix="duo_run_") as tmp:
        for n, t in files.items():
            (Path(tmp) / n).write_text(t, encoding="utf-8", newline="\n")
        env = {"SYSTEMROOT": os.environ.get("SYSTEMROOT", ""), "PYTHONIOENCODING": "utf-8"}
        try:
            cp = subprocess.run([sys.executable, "-B", "-s", "-X", "utf8", "-m", "unittest", "-v", mod], cwd=tmp, env=env,
                                capture_output=True, text=True, timeout=timeout, encoding="utf-8", errors="replace")
        except subprocess.TimeoutExpired:
            return False, f"Timeout nach {timeout} s"
        out = (cp.stdout + cp.stderr).strip()
        tail = out[-1500:]
        return cp.returncode == 0, tail


class Handler(SimpleHTTPRequestHandler):
    data_dir = None
    port = 8080
    run_enabled = False
    run_timeout = 15
    lab_modules = False
    node = "node"

    def log_message(self, fmt, *args):
        first = str(args[0]) if args else ""
        if "/duo/" in first or "code %d" in str(fmt):
            super().log_message(fmt, *args)

    def _json(self, code, obj):
        body = json.dumps(obj, ensure_ascii=False).encode("utf-8")
        self.send_response(code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(body)

    def _origin_ok(self):
        allowed = {f"http://127.0.0.1:{self.port}", f"http://localhost:{self.port}"}
        origin = self.headers.get("Origin")
        return not origin or origin in allowed

    def _read_json(self):
        n = int(self.headers.get("Content-Length") or 0)
        if n <= 0 or n > MAX_CHARS * 4:
            raise ValueError("Groesse ungueltig")
        return json.loads(self.rfile.read(n).decode("utf-8"))

    def do_GET(self):
        if self.path == "/duo/list":
            files = sorted(p.name for p in self.data_dir.iterdir() if p.is_file())
            return self._json(200, {"ok": True, "dir": str(self.data_dir), "files": files})
        return super().do_GET()

    def _expansion(self):
        """Sol-Bedarfsbericht, Modul-Patches, Routing und Commit (Update #005)."""
        if not self._origin_ok():
            return self._json(403, {"ok": False, "error": "Origin nicht erlaubt"})
        if not (self.headers.get("Content-Type") or "").startswith("application/json"):
            return self._json(415, {"ok": False, "error": "nur application/json"})
        try:
            req = self._read_json()
            if not isinstance(req, dict):
                raise ValueError("Anfrage muss ein Objekt sein")
            grid = req.get("grid") or {}
            if not isinstance(grid, dict):
                grid = {}
            world = req.get("world") or {}
            ctrl = ColonyExpansionController(
                grid.get("w", grid.get("width", 80)), grid.get("h", grid.get("height", 45)),
                (world.get("modules") or []) if isinstance(world, dict) else [],
                (world.get("roads") or []) if isinstance(world, dict) else [],
            )
            kind = self.path.rsplit("/", 1)[-1]
            if kind == "needs":
                result = ctrl.get_sol_needs_report(req.get("sol", 0), req.get("colony_state") or {})
            elif kind in {"patch", "route", "commit"}:
                operations = req.get("operations", [])
                if not isinstance(operations, list) or len(operations) > 12:
                    raise ValueError("Bauauftrag muss eine Liste mit bis zu 12 Operationen sein")
                routes = []
                for index, operation in enumerate(operations):
                    if not isinstance(operation, dict) or not isinstance(operation.get("payload"), dict):
                        raise ValueError("Ungültige Bauoperation")
                    staged = _expansion_operation(ctrl, operation.get("kind"), operation["payload"])
                    if not staged.get("ok"):
                        return self._json(422, {**staged, "operation_index": index})
                    if operation["kind"] == "route":
                        routes.append(staged)
                if kind == "commit":
                    result = ctrl.commit_sol_expansion(req.get("sol", 0), req.get("summary", ""))
                    result["routes"] = routes
                else:
                    result = _expansion_operation(ctrl, kind, req)
            else:
                return self._json(404, {"ok": False, "error": "unbekannter Expansions-Endpunkt"})
            if not result.get("ok"):
                return self._json(422, result)
            if getattr(ctrl, "dirty_module_ids", None):
                result["dirty_module_ids"] = sorted(ctrl.dirty_module_ids)
            return self._json(200, result)
        except ValueError as exc:
            return self._json(422, {"ok": False, "error": str(exc)})
        except Exception as exc:
            return self._json(400, {"ok": False, "error": f"Anfrage ungueltig: {exc}"})

    def _run(self):
        allowed = {f"http://127.0.0.1:{self.port}", f"http://localhost:{self.port}"}
        origin = self.headers.get("Origin")
        if origin and origin not in allowed:
            return self._json(403, {"ok": False, "error": "Origin nicht erlaubt"})
        if not self.run_enabled:
            return self._json(403, {"ok": False, "error": "Ausfuehrung deaktiviert (Server ohne --run gestartet)"})
        try:
            n = int(self.headers.get("Content-Length") or 0)
            req = json.loads(self.rfile.read(min(n, MAX_CHARS * 8)).decode("utf-8"))
            files = {str(k): str(v) for k, v in dict(req.get("files", {})).items()}
            target = str(req.get("target", ""))
            if not files or len(files) > 8 or target not in files:
                raise ValueError("files/target ungueltig")
            for k, v in files.items():
                if not NAME_RE.match(k) or not k.endswith(".py") or len(v) > MAX_CHARS:
                    raise ValueError(f"Datei nicht erlaubt: {k!r}")
            gate(files)
        except (SyntaxError, ValueError) as exc:
            return self._json(422, {"ok": False, "error": f"Gate: {exc}"})
        except Exception as exc:
            return self._json(400, {"ok": False, "error": f"Anfrage ungueltig: {exc}"})
        ok, out = run_tests(files, target, self.run_timeout)
        summary = " ".join(out.splitlines()[-3:]) if out else ""
        if ok:
            return self._json(200, {"ok": True, "summary": summary[-300:]})
        return self._json(422, {"ok": False, "error": "Tests fehlgeschlagen: " + out[-700:]})

    def do_POST(self):
        if self.path == "/duo/run":
            return self._run()
        if self.path.startswith("/duo/expansion/"):
            return self._expansion()
        if self.path != "/duo/save":
            return self._json(404, {"ok": False, "error": "unbekannter Endpunkt"})
        allowed = {f"http://127.0.0.1:{self.port}", f"http://localhost:{self.port}"}
        origin = self.headers.get("Origin")
        if origin and origin not in allowed:
            return self._json(403, {"ok": False, "error": "Origin nicht erlaubt"})
        if not (self.headers.get("Content-Type") or "").startswith("application/json"):
            return self._json(415, {"ok": False, "error": "nur application/json"})
        try:
            n = int(self.headers.get("Content-Length") or 0)
            if n <= 0 or n > MAX_CHARS * 4:
                return self._json(413, {"ok": False, "error": "Groesse ungueltig"})
            req = json.loads(self.rfile.read(n).decode("utf-8"))
            name, text = str(req.get("name", "")), str(req.get("content", ""))
        except Exception as exc:
            return self._json(400, {"ok": False, "error": f"Anfrage ungueltig: {exc}"})
        ext = Path(name).suffix.lower()
        allowed_exts = EXTS | (JS_EXTS if self.lab_modules else set())
        if not NAME_RE.match(name) or ext not in allowed_exts or ".." in name:
            return self._json(400, {"ok": False, "error": f"Dateiname/Endung nicht erlaubt: {name!r}"})
        if not text.strip() or len(text) > MAX_CHARS:
            return self._json(400, {"ok": False, "error": "Inhalt leer oder zu gross"})
        try:
            checks, warnings = check_content(ext, text, self.lab_modules)
        except (SyntaxError, ValueError) as exc:
            line = getattr(exc, "lineno", None)
            msg = f"{type(exc).__name__}" + (f" Zeile {line}" if line else "") + f": {getattr(exc, 'msg', exc)}"
            return self._json(422, {"ok": False, "error": msg})
        stem, version, target = Path(name).stem, 1, self.data_dir / name
        while target.exists():
            if target.read_text(encoding="utf-8", errors="replace") == text:
                return self._json(200, {"ok": True, "saved": target.name, "bytes": len(text.encode()), "checks": checks + ", unveraendert", "warnings": warnings})
            version += 1
            target = self.data_dir / f"{stem}_v{version}{ext}"
        target.write_text(text, encoding="utf-8", newline="\n")
        entry = {"ts": time.strftime("%Y-%m-%dT%H:%M:%S"), "file": target.name, "author": str(req.get("author", ""))[:40],
                 "task": str(req.get("task", ""))[:120], "sol": req.get("sol"), "sha256": hashlib.sha256(text.encode()).hexdigest(),
                 "checks": checks, "warnings": warnings}
        with open(self.data_dir / "_index.jsonl", "a", encoding="utf-8") as fh:
            fh.write(json.dumps(entry, ensure_ascii=False) + "\n")
        return self._json(200, {"ok": True, "saved": target.name, "bytes": len(text.encode()), "checks": checks, "warnings": warnings})


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--port", type=int, default=8080)
    ap.add_argument("--dir", default=str(Path(__file__).resolve().parent))
    ap.add_argument("--run", action="store_true", help="Unit-Tests der Duo-Skripte ausfuehren (AST-Gate, keine echte Experimentelle-Forschungsumgebung)")
    ap.add_argument("--run-timeout", type=int, default=15)
    ap.add_argument("--lab-modules", action="store_true", help="Labormodule (.js) annehmen: node --check + statisches Gate, keine Ausfuehrung")
    ap.add_argument("--node", default="node", help="Pfad zur node-Binary fuer --check")
    a = ap.parse_args()
    root = Path(a.dir).resolve()
    Handler.data_dir = root / "duo_data"
    Handler.data_dir.mkdir(exist_ok=True)
    Handler.port = a.port
    Handler.run_enabled, Handler.run_timeout = a.run, a.run_timeout
    Handler.lab_modules, Handler.node = a.lab_modules, a.node
    os.chdir(root)
    srv = ThreadingHTTPServer(("127.0.0.1", a.port), lambda *x, **k: Handler(*x, directory=str(root), **k))
    print(f"duo_server: http://127.0.0.1:{a.port}  |  Duo-Dateien: {Handler.data_dir}  |  Test-Ausfuehrung: {'AN' if a.run else 'AUS'}  |  Labormodule: {'AN' if a.lab_modules else 'AUS'}")
    srv.serve_forever()


if __name__ == "__main__":
    main()
