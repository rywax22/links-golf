#!/bin/sh
cd "$(dirname "$0")/.." || exit 1
exec python3 - <<'PY'
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import webbrowser
server=ThreadingHTTPServer(('127.0.0.1',8749),SimpleHTTPRequestHandler)
webbrowser.open(f'http://127.0.0.1:{server.server_port}/game/Play.html')
server.serve_forever()
PY
