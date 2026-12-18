"""Local preview and write-only JSONL receiver. No external Python packages."""
import json
import os
import re
from datetime import datetime, timezone
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlsplit
from mimetypes import guess_type

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent
RAW = HERE / "raw"
PORT = 8765
ORIGINS = {"https://qsi-lab.github.io", f"http://127.0.0.1:{PORT}", f"http://localhost:{PORT}"}
PUBLIC = {"index.html", "app.js", "styles.css", "data.js", "papers-data.js",
          "gen_paper_json.html", "analytics/track.js"}


def valid(row):
    if not isinstance(row, dict) or row.get("page") not in ("papers", "generator"):
        return False
    if not all(isinstance(value, str) for value in row.values()):
        return False
    if not re.fullmatch(r"[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}", row.get("session", "")):
        return False
    extra = row.keys() - {"event", "session", "page"}
    if row.get("event") == "page_view":
        return extra == {"source"} and row["source"] in ("direct", "internal", "external")
    if row["page"] != "papers":
        return False
    if row.get("event") == "paper_click":
        return (extra == {"kind", "paper"} and row["kind"] in ("link", "pdf", "doi")
                and bool(re.fullmatch(r"[A-Za-z0-9_.-]{1,128}", row["paper"])))
    if row.get("event") == "filter":
        return (extra == {"filter", "value"} and re.fullmatch(r"[a-zA-Z]{1,32}", row["filter"])
                and 0 < len(row["value"]) <= 128 and row["value"].isprintable())
    return False


def append(row):
    now = datetime.now(timezone.utc)
    record = {"time": now.isoformat(timespec="milliseconds"), **row}
    RAW.mkdir(mode=0o700, exist_ok=True)
    path = RAW / f"{now.date()}.jsonl"
    with os.fdopen(os.open(path, os.O_APPEND | os.O_CREAT | os.O_WRONLY, 0o600), "a", encoding="utf-8") as f:
        f.write(json.dumps(record, ensure_ascii=False) + "\n")


class Handler(BaseHTTPRequestHandler):
    def log_message(self, *args):
        pass  # Do not log requests, IP addresses, or search parameters.

    def finish_request(self, status):
        self.send_response(status)
        self.send_header("Cache-Control", "no-store")
        origin = self.headers.get("Origin")
        if origin in ORIGINS:
            self.send_header("Access-Control-Allow-Origin", origin)
        self.end_headers()

    def do_POST(self):
        if self.path != "/_visits":
            return self.finish_request(404)
        if self.headers.get("Origin") not in ORIGINS:
            return self.finish_request(403)
        try:
            size = int(self.headers.get("Content-Length", 0))
            if not 0 < size <= 2048:
                return self.finish_request(413)
            row = json.loads(self.rfile.read(size))
            if not valid(row):
                return self.finish_request(400)
        except (ValueError, RecursionError):
            return self.finish_request(400)
        append(row)
        self.finish_request(204)

    def do_GET(self):
        name = urlsplit(self.path).path.lstrip("/") or "index.html"
        if name not in PUBLIC and not re.fullmatch(r"figures/[A-Za-z0-9_.-]+\.png", name):
            return self.finish_request(404)
        path = (ROOT / name).resolve()
        if not path.is_file() or ROOT not in path.parents:
            return self.finish_request(404)
        body = path.read_bytes()
        self.send_response(200)
        self.send_header("Content-Type", guess_type(name)[0] or "application/octet-stream")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)


if __name__ == "__main__":
    print(f"http://127.0.0.1:{PORT}/  →  {RAW}")
    ThreadingHTTPServer(("127.0.0.1", PORT), Handler).serve_forever()
