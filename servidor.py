# Servidor do POKÉMON PAPER (igual ao http.server, mas sem guardar arquivo velho)
#   python3 servidor.py   ->  http://127.0.0.1:5197/
import http.server, os
os.chdir(os.path.dirname(os.path.abspath(__file__)))

class SemCache(http.server.SimpleHTTPRequestHandler):
    extensions_map = {**http.server.SimpleHTTPRequestHandler.extensions_map, ".js": "text/javascript"}
    def end_headers(self): self.send_header("Cache-Control", "no-store"); super().end_headers()
    def log_message(self, *a): pass

http.server.ThreadingHTTPServer(("127.0.0.1", 5197), SemCache).serve_forever()
