#!/usr/bin/env python3
"""
kdump_recv.py — receives kernel dump chunks from PS4 exploit over LAN.

Usage:
  1. Find your PC's LAN IP (ipconfig / ifconfig)
  2. Run:  python3 kdump_recv.py
  3. On PS4 browser open:
     https://rmiharg.github.io/test/jb.html?afterglow=1&kbase=idt&kdump=1&kdhost=YOUR_PC_IP

The dump is saved as kernel_1404_live.bin in the current directory.
"""

import http.server
import sys
import os

PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 9020
OUTFILE = "kernel_1404_live.bin"

class KDumpHandler(http.server.BaseHTTPRequestHandler):
    def do_POST(self):
        offset = int(self.headers.get("X-Offset", "0"))
        size = int(self.headers.get("X-Size", "0"))
        total = int(self.headers.get("X-Total", "0"))
        body = self.rfile.read(int(self.headers.get("Content-Length", size)))

        with open(OUTFILE, "r+b" if os.path.exists(OUTFILE) else "wb") as f:
            # pre-extend if needed
            f.seek(0, 2)
            cur = f.tell()
            if cur < total:
                f.write(b"\x00" * (total - cur))
            f.seek(offset)
            f.write(body)

        pct = int((offset + len(body)) * 100 / total) if total else 0
        print(f"  recv {offset:#010x} +{len(body):#08x}  ({pct}%)")

        self.send_response(200)
        self.send_header("Access-Control-Allow-Origin", "*")
        self.end_headers()
        self.wfile.write(b"ok")

    def do_OPTIONS(self):
        """handle CORS preflight"""
        self.send_response(200)
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type, X-Offset, X-Size, X-Total")
        self.end_headers()

    def log_message(self, fmt, *args):
        pass  # quiet default logging

if __name__ == "__main__":
    # remove stale file
    if os.path.exists(OUTFILE):
        os.remove(OUTFILE)
    print(f"kdump receiver listening on 0.0.0.0:{PORT}")
    print(f"output: {OUTFILE}")
    print(f"waiting for PS4...")
    srv = http.server.HTTPServer(("0.0.0.0", PORT), KDumpHandler)
    try:
        srv.serve_forever()
    except KeyboardInterrupt:
        sz = os.path.getsize(OUTFILE) if os.path.exists(OUTFILE) else 0
        print(f"\ndone — {OUTFILE} = {sz} bytes")
