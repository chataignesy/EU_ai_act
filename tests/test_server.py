#!/usr/bin/env python3
"""Unit tests for server.py security and HTTP behavior (zero live LLM calls)."""

from __future__ import annotations

import http.client
import pathlib
import tempfile
import threading
import unittest

import sys

ROOT_DIR = pathlib.Path(__file__).resolve().parent.parent
if str(ROOT_DIR) not in sys.path:
    sys.path.insert(0, str(ROOT_DIR))

import server  # noqa: E402


class ServerSecurityAllowlistTest(unittest.TestCase):
    def setUp(self) -> None:
        self.tmpdir = tempfile.TemporaryDirectory(prefix="mrm_test_root_")
        self.root = pathlib.Path(self.tmpdir.name)
        (self.root / "data").mkdir()
        (self.root / ".git").mkdir()

        # Sensitive files that must never be served
        (self.root / ".env").write_text("GEMINI_API_KEY=SECRET_DUMMY_KEY\n", encoding="utf-8")
        (self.root / ".git" / "config").write_text("[core]\n\trepositoryformatversion = 0\n", encoding="utf-8")
        (self.root / "server.py").write_text("# server source\n", encoding="utf-8")
        (self.root / "README.md").write_text("# private readme\n", encoding="utf-8")

        # Allowed static files
        (self.root / "index.html").write_text("<html>index</html>", encoding="utf-8")
        (self.root / "assessor.html").write_text("<html>assessor</html>", encoding="utf-8")
        (self.root / "app.js").write_text("/* app */", encoding="utf-8")
        (self.root / "assessor.js").write_text("/* assessor */", encoding="utf-8")
        (self.root / "styles.css").write_text("body {}", encoding="utf-8")
        (self.root / "data" / "mrm_v1_to_v2_diff.json").write_text('{"assessor_system_prompt": "SERVER PROMPT"}', encoding="utf-8")
        (self.root / "data" / "mrm_v1_to_v2_diff.js").write_text("window.MRM_DIFF_DATA = {};", encoding="utf-8")

        if hasattr(server, "create_server"):
            self.httpd = server.create_server("127.0.0.1", 0, root_dir=self.root)
        else:
            import functools
            from http.server import ThreadingHTTPServer
            handler = functools.partial(server.AssessorHandler, directory=str(self.root))
            self.httpd = ThreadingHTTPServer(("127.0.0.1", 0), handler)

        self.port = self.httpd.server_address[1]
        self.thread = threading.Thread(target=self.httpd.serve_forever, daemon=True)
        self.thread.start()

    def tearDown(self) -> None:
        self.httpd.shutdown()
        self.httpd.server_close()
        self.thread.join(timeout=5)
        self.tmpdir.cleanup()

    def _request(self, method: str, path: str, headers: dict[str, str] | None = None, body: bytes | None = None):
        conn = http.client.HTTPConnection("127.0.0.1", self.port, timeout=5)
        try:
            conn.request(method, path, body=body, headers=headers or {})
            resp = conn.getresponse()
            data = resp.read()
            return resp.status, dict(resp.getheaders()), data
        finally:
            conn.close()

    def test_blocked_paths_return_404_for_get_and_head(self) -> None:
        blocked = [
            "/.env",
            "/%2eenv",
            "/.git/config",
            "/server.py",
            "/data/",
            "/../README.md",
            "/README.md",
        ]
        for method in ("GET", "HEAD"):
            for path in blocked:
                with self.subTest(method=method, path=path):
                    status, _headers, data = self._request(method, path)
                    self.assertEqual(status, 404, f"{method} {path} returned {status}, expected 404")
                    self.assertNotIn(b"SECRET_DUMMY_KEY", data)

    def test_foreign_host_header_rejected(self) -> None:
        for path in ("/index.html", "/api/config", "/.env"):
            with self.subTest(path=path):
                status, _headers, data = self._request("GET", path, headers={"Host": "evil.example"})
                self.assertEqual(status, 403, f"GET {path} with Host: evil.example returned {status}, expected 403")
                self.assertNotIn(b"SECRET_DUMMY_KEY", data)

    def test_allowed_static_files_return_200_for_get_and_head(self) -> None:
        allowed = [
            "/",
            "/index.html",
            "/assessor.html",
            "/app.js",
            "/assessor.js",
            "/styles.css",
            "/data/mrm_v1_to_v2_diff.json",
            "/data/mrm_v1_to_v2_diff.js",
        ]
        for path in allowed:
            with self.subTest(method="GET", path=path):
                status, _headers, data = self._request("GET", path)
                self.assertEqual(status, 200, f"GET {path} returned {status}")
                self.assertTrue(len(data) > 0, f"GET {path} returned empty body")
            with self.subTest(method="HEAD", path=path):
                status, _headers, data = self._request("HEAD", path)
                self.assertEqual(status, 200, f"HEAD {path} returned {status}")
                self.assertEqual(data, b"", f"HEAD {path} must have empty body")


if __name__ == "__main__":
    unittest.main()
