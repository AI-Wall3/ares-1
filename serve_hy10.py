"""Serve the standalone ARES-1 HY10 browser build on the local computer."""

import argparse
import json
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlsplit


ROOT = Path(__file__).resolve().parent
ENTRY = "ares1_labor_hy10.html"
ASSETS = {
    ENTRY: "text/html; charset=utf-8",
    "ares1_labor_hy6.css": "text/css; charset=utf-8",
    "ares1_labor_hy9.css": "text/css; charset=utf-8",
    "ares1_hy6_colony.js": "application/javascript; charset=utf-8",
    "ares1_hy7_map.js": "application/javascript; charset=utf-8",
    "ares1_hy9_mission.js": "application/javascript; charset=utf-8",
    "ares1_hy10_catalogue.js": "application/javascript; charset=utf-8",
    "ares1_hy10_questions.js": "application/javascript; charset=utf-8",
    "ares1_labor_hy10.js": "application/javascript; charset=utf-8",
    "mars_asset_generator.js": "application/javascript; charset=utf-8",
    "mars_citizen_sprites.json": "application/json",
    "mars_citizen_sprites.png": "image/png",
    "ares1_hy9_panorama.jpg": "image/jpeg",
}


class ReleaseHandler(BaseHTTPRequestHandler):
    def respond(self, head_only=False):
        path = urlsplit(self.path).path
        if path == "/healthz":
            data = json.dumps({"product": "ARES-1 HY10", "entry": f"/{ENTRY}"}).encode()
            content_type = "application/json"
        else:
            name = ENTRY if path == "/" else path.removeprefix("/")
            if name not in ASSETS:
                self.send_error(404)
                return
            data = (ROOT / name).read_bytes()
            content_type = ASSETS[name]
        self.send_response(200)
        self.send_header("Content-Type", content_type)
        self.send_header("Content-Length", str(len(data)))
        self.send_header("Cache-Control", "no-cache")
        self.send_header("X-Content-Type-Options", "nosniff")
        self.end_headers()
        if not head_only:
            self.wfile.write(data)

    def do_GET(self):
        self.respond()

    def do_HEAD(self):
        self.respond(head_only=True)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--port", type=int, default=8090)
    options = parser.parse_args()
    missing = [name for name in ASSETS if not (ROOT / name).is_file()]
    if missing:
        parser.exit(1, "Fehlende Release-Dateien: " + ", ".join(missing) + "\n")
    with ThreadingHTTPServer(("127.0.0.1", options.port), ReleaseHandler) as server:
        print(f"ARES-1 HY10  http://127.0.0.1:{server.server_port}/{ENTRY}", flush=True)
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            pass


if __name__ == "__main__":
    main()
