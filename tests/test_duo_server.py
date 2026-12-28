#!/usr/bin/env python3
"""Tests fuer duo_server.py und build_context_digest.py.

Ausfuehren: python -m unittest tests.test_duo_server -v
"""
from __future__ import annotations

import json
import subprocess
import sys
import tempfile
import unittest
from http.server import ThreadingHTTPServer
from pathlib import Path
from threading import Thread
from urllib.error import HTTPError
from urllib.request import Request, urlopen

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT))

import duo_server  # noqa: E402

NODE = r"C:\Program Files\nodejs\node.exe"


class ServerGateTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        duo_server.Handler.node = NODE if Path(NODE).exists() else "node"

    def test_js_disabled_without_flag(self):
        with self.assertRaises(ValueError):
            duo_server.check_content(".js", "register({id:'x',hooks:{nightly(){}}});", False)

    def test_js_valid_with_flag(self):
        code = "function nightly(c){return {ops:[],draw:[]}}\nregister({id:'x',version:'1',hooks:{nightly}});\n"
        msg, warn = duo_server.check_content(".js", code, True)
        self.assertIn("node --check", msg)
        self.assertEqual(warn, [])

    def test_js_syntax_error_rejected(self):
        with self.assertRaises(ValueError) as ctx:
            duo_server.check_content(".js", "function nightly( { return {} }", True)
        self.assertIn("Syntax", str(ctx.exception))

    def test_js_forbidden_global_rejected(self):
        with self.assertRaises(ValueError) as ctx:
            duo_server.check_content(".js", "fetch('/x');", True)
        self.assertIn("fetch", str(ctx.exception))

    def test_python_gate_still_works(self):
        msg, _ = duo_server.check_content(".py", "x = 1\n")
        self.assertEqual(msg, "Python-Syntax OK")

    def test_expansion_controller_and_routes(self):
        class QuietHandler(duo_server.Handler):
            def log_message(self, *_args):
                pass

        with ThreadingHTTPServer(("127.0.0.1", 0), QuietHandler) as server:
            thread = Thread(target=server.serve_forever, daemon=True)
            thread.start()

            def post(endpoint, **payload):
                request = Request(
                    f"http://127.0.0.1:{server.server_port}/duo/expansion/{endpoint}",
                    data=json.dumps({
                        "world": {"modules": [
                            {"id": "hab", "type": "HAB", "x": 20, "y": 10, "width": 5, "height": 4},
                        ]},
                        "sol": 1,
                        **payload,
                    }).encode(),
                    headers={"Content-Type": "application/json"},
                )
                try:
                    response = urlopen(request, timeout=5)
                except HTTPError as error:
                    response = error
                with response:
                    return response.code, json.load(response)

            try:
                status, needs = post("needs", colony_state={"housing": .7, "food": .4})
                self.assertEqual(status, 200, needs)
                self.assertIn("top_priorities", needs)

                spec = {"id": "copper", "type": "IND", "x": 2, "y": 2,
                        "width": 5, "height": 5, "tier": 3, "generatorType": "copper-production"}
                patch = {"action": "create", "module_spec": spec}
                status, result = post("patch", **patch)
                self.assertEqual(status, 200, result)

                operations = [{"kind": "patch", "payload": patch}]
                status, overlap = post(
                    "patch", operations=operations, action="create",
                    module_spec={**spec, "id": "overlap"},
                )
                self.assertEqual(status, 422, overlap)

                route = {"from_id": "copper", "to_id": "hab", "kind": "road"}
                status, routed = post("route", operations=operations, **route)
                self.assertEqual(status, 200, routed)
                self.assertGreater(routed["tile_count"], 2)

                operations.append({"kind": "route", "payload": route})
                status, committed = post("commit", operations=operations, summary="Test")
                self.assertEqual(status, 200, committed)
                self.assertEqual(committed["dirty_module_ids"], ["copper"])
                module = next(m for m in committed["modules"] if m["id"] == "copper")
                self.assertEqual((module["generator_type"], module["tier"]), ("copper-production", 3))
                self.assertEqual(committed["routes"], [{k: v for k, v in routed.items() if k != "dirty_module_ids"}])
            finally:
                server.shutdown()
                thread.join()


class DigestTests(unittest.TestCase):
    def test_digest_is_small_and_hypothetical(self):
        with tempfile.TemporaryDirectory() as td:
            d = Path(td)
            (d / "forschung_log.md").write_text(
                "# log\n- [r0] [HYP_A] HYPOTHESE | hypothese_1.md | CSI und Ressourcenabbau in geschlossener Kolonie\n"
                "- [r1] [CHECK_B] GEGENPRÜFUNG | gegenpruefung_1.md | falsch: Arbeitsteilung fehlt, CSI < 20 kritisch\n",
                encoding="utf-8",
            )
            (d / "formeln.md").write_text(
                "## r0 · 1. ENTWURF (A) · hypothese_1.md\nCSI = R/D * 100; R_abbau(Agenten)\n",
                encoding="utf-8",
            )
            cp = subprocess.run(
                [sys.executable, str(ROOT / "build_context_digest.py"), "--dir", td],
                capture_output=True, text=True, timeout=60,
            )
            self.assertEqual(cp.returncode, 0, cp.stderr)
            out = json.loads((d / "duo_context_digest.json").read_text(encoding="utf-8"))
            self.assertLess(out["stand"]["letzte_runde"], 10)
            self.assertTrue(out["hypothesen"])
            self.assertFalse(out["fakten"])
            self.assertGreaterEqual(len(out["lessons"]), 1)
            self.assertLess((d / "duo_context_digest.json").stat().st_size, 4000)


class ServerContractTests(unittest.TestCase):
    def test_duo_server_accepts_generator_fields(self):
        s = (ROOT / "duo_server.py").read_text(encoding="utf-8")
        for need in (
            "asset_id: str = \"\"", "generator_type: str = \"\"",
            "raw.get(\"assetId\"", "raw.get(\"generatorType\"", "raw.get(\"isoType\"",
            "\"asset_id\", \"generator_type\"",
        ):
            self.assertIn(need, s, need)


if __name__ == "__main__":
    unittest.main()
