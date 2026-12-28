#!/usr/bin/env python3
"""Zero-dependency local server & unified LLM backend proxy for the MRM Diff Explorer & Use-Case Assessor.

Supports four LLM backends (NO local LLM / Ollama):
  - agy_cli     : Official installed Google Antigravity CLI (`agy -p`) using your Gemini / Antigravity subscription
  - claude_cli  : Official installed Claude Code CLI (`claude -p`) using your Claude subscription
  - gemini_api  : Google Gemini API key (from .env GEMINI_API_KEY or browser sessionStorage)
  - openai_api  : OpenAI API key (from .env OPENAI_API_KEY or browser sessionStorage)

Endpoints:
  GET  /api/config     -> reports available backends & defaultBackend (never exposes API keys)
  POST /api/interview  -> sends conversational intake transcript to the selected backend
"""

from __future__ import annotations

import argparse
import json
import os
import pathlib
import posixpath
import shutil
import subprocess
import tempfile
import urllib.error
import urllib.parse
import urllib.request
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

ROOT_DIR = pathlib.Path(__file__).resolve().parent
MAX_BODY_BYTES = 128 * 1024
LOOPBACK_HOSTS = {"127.0.0.1", "localhost", "::1", "[::1]"}
ALLOWED_STATIC_FILES: dict[str, tuple[str, str]] = {
    "/": ("index.html", "text/html; charset=utf-8"),
    "/index.html": ("index.html", "text/html; charset=utf-8"),
    "/assessor.html": ("assessor.html", "text/html; charset=utf-8"),
    "/app.js": ("app.js", "application/javascript; charset=utf-8"),
    "/assessor.js": ("assessor.js", "application/javascript; charset=utf-8"),
    "/styles.css": ("styles.css", "text/css; charset=utf-8"),
    "/data/mrm_v1_to_v2_diff.json": ("data/mrm_v1_to_v2_diff.json", "application/json; charset=utf-8"),
    "/data/mrm_v1_to_v2_diff.js": ("data/mrm_v1_to_v2_diff.js", "application/javascript; charset=utf-8"),
}
DEFAULT_MODELS = {
    "gemini_api": "gemini-2.5-flash",
    "openai_api": "gpt-4o-mini",
}


def load_dotenv(env_path: pathlib.Path) -> None:
    """Load simple KEY=VALUE entries from .env into os.environ if not already set."""
    if not env_path.is_file():
        return
    for raw_line in env_path.read_text(encoding="utf-8").splitlines():
        line = raw_line.strip()
        if not line or line.startswith("#") or "=" not in line:
            continue
        key, value = line.split("=", 1)
        key = key.strip()
        value = value.strip().strip('"').strip("'")
        if key and key not in os.environ:
            os.environ[key] = value


def find_claude_cli() -> str | None:
    return shutil.which("claude") or shutil.which("claude.exe")


def find_agy_cli() -> str | None:
    return shutil.which("agy") or shutil.which("agy.exe")


def detect_backends() -> dict[str, bool]:
    return {
        "agy_cli": bool(find_agy_cli()),
        "claude_cli": bool(find_claude_cli()),
        "gemini_api": bool(os.environ.get("GEMINI_API_KEY", "").strip()),
        "openai_api": bool(os.environ.get("OPENAI_API_KEY", "").strip()),
    }


def pick_default_backend(backends: dict[str, bool]) -> str | None:
    for name in ("agy_cli", "claude_cli", "gemini_api", "openai_api"):
        if backends.get(name):
            return name
    return None


def format_transcript(messages: list[dict]) -> str:
    lines: list[str] = []
    for m in messages:
        role = "ASSISTANT" if m.get("role") == "assistant" else "USER"
        content = str(m.get("content", "")).strip()
        if content:
            lines.append(f"{role}: {content}")
    return "\n\n".join(lines)


def load_system_prompt(root_dir: pathlib.Path = ROOT_DIR) -> str:
    data_path = root_dir / "data" / "mrm_v1_to_v2_diff.json"
    data = json.loads(data_path.read_text(encoding="utf-8"))
    prompt = str(data.get("assessor_system_prompt", "")).strip()
    if not prompt:
        raise RuntimeError("assessor_system_prompt is missing from data/mrm_v1_to_v2_diff.json.")
    return prompt


def call_claude_cli(system_prompt: str, messages: list[dict]) -> str:
    claude_path = find_claude_cli()
    if not claude_path:
        raise RuntimeError("Claude Code CLI (`claude`) was not found on PATH.")

    transcript = format_transcript(messages)
    user_input = (
        "Conversation so far:\n\n"
        f"{transcript}\n\n"
        "Respond with STRICT JSON ONLY matching Schema A or Schema B from the system instructions."
    )
    # Intentionally do NOT pass --bare so OAuth/subscription login works natively.
    cmd = [
        claude_path,
        "-p",
        "--output-format",
        "text",
        "--no-session-persistence",
        "--tools",
        "",
        "--system-prompt",
        system_prompt,
    ]
    with tempfile.TemporaryDirectory(prefix="mrm_cli_") as tmpdir:
        proc = subprocess.run(
            cmd,
            input=user_input,
            capture_output=True,
            text=True,
            encoding="utf-8",
            errors="replace",
            timeout=90,
            cwd=tmpdir,
        )
    if proc.returncode != 0:
        err = (proc.stderr or proc.stdout or "").strip()[:600]
        raise RuntimeError(f"Claude CLI exited with code {proc.returncode}: {err}")
    out = (proc.stdout or "").strip()
    if not out:
        raise RuntimeError("Claude CLI returned an empty response.")
    return out


def call_agy_cli(system_prompt: str, messages: list[dict]) -> str:
    agy_path = find_agy_cli()
    if not agy_path:
        raise RuntimeError("Antigravity CLI (`agy`) was not found on PATH.")

    transcript = format_transcript(messages)
    combined_input = (
        f"SYSTEM INSTRUCTIONS:\n{system_prompt}\n\n"
        "---\n"
        f"CONVERSATION SO FAR:\n{transcript}\n\n"
        "---\n"
        "Do NOT call any tools or read/write any files. Follow the system instructions above and respond with STRICT JSON ONLY matching Schema A or Schema B."
    )

    cmd = [
        agy_path,
        "--output-format",
        "text",
        "--disable-slash-commands",
        "--mode",
        "plan",
        "--print-timeout",
        "90s",
        f"-p={combined_input}",
    ]
    with tempfile.TemporaryDirectory(prefix="mrm_cli_") as tmpdir:
        proc = subprocess.run(
            cmd,
            capture_output=True,
            text=True,
            encoding="utf-8",
            errors="replace",
            timeout=100,
            cwd=tmpdir,
        )
    if proc.returncode != 0:
        err = (proc.stderr or proc.stdout or "").strip()[:600]
        raise RuntimeError(f"Antigravity CLI (`agy`) exited with code {proc.returncode}: {err}")
    out = (proc.stdout or "").strip()
    if not out:
        raise RuntimeError("Antigravity CLI (`agy`) returned an empty response.")
    return out


def resolve_api_key(backend: str, override_key: str | None) -> str:
    if override_key and override_key.strip():
        return override_key.strip()
    env_name = "GEMINI_API_KEY" if backend in ("gemini_api", "gemini") else "OPENAI_API_KEY"
    return os.environ.get(env_name, "").strip()


def call_gemini_api(api_key: str, model: str, system_prompt: str, messages: list[dict]) -> str:
    safe_model = urllib.parse.quote(model or DEFAULT_MODELS["gemini_api"], safe="-._")
    url = (
        f"https://generativelanguage.googleapis.com/v1beta/models/{safe_model}:generateContent"
        f"?key={urllib.parse.quote(api_key, safe='')}"
    )
    contents = []
    for m in messages:
        role = "model" if m.get("role") == "assistant" else "user"
        text = str(m.get("content", ""))
        if text:
            contents.append({"role": role, "parts": [{"text": text}]})

    payload = {
        "systemInstruction": {"parts": [{"text": system_prompt}]},
        "contents": contents,
        "generationConfig": {
            "responseMimeType": "application/json",
            "temperature": 0.1,
        },
    }
    req = urllib.request.Request(
        url,
        data=json.dumps(payload).encode("utf-8"),
        headers={"Content-Type": "application/json"},
        method="POST",
    )
    with urllib.request.urlopen(req, timeout=60) as resp:
        data = json.loads(resp.read().decode("utf-8"))
    candidates = data.get("candidates") or []
    if not candidates:
        raise ValueError("Gemini API returned no candidates.")
    parts = (candidates[0].get("content") or {}).get("parts") or []
    text_out = "".join(str(p.get("text", "")) for p in parts).strip()
    if not text_out:
        raise ValueError("Gemini API returned an empty response.")
    return text_out


def call_openai_api(api_key: str, model: str, system_prompt: str, messages: list[dict]) -> str:
    url = "https://api.openai.com/v1/chat/completions"
    chat_messages = [{"role": "system", "content": system_prompt}]
    for m in messages:
        role = "assistant" if m.get("role") == "assistant" else "user"
        text = str(m.get("content", ""))
        if text:
            chat_messages.append({"role": role, "content": text})

    payload = {
        "model": model or DEFAULT_MODELS["openai_api"],
        "messages": chat_messages,
        "response_format": {"type": "json_object"},
        "temperature": 0.1,
    }
    req = urllib.request.Request(
        url,
        data=json.dumps(payload).encode("utf-8"),
        headers={
            "Content-Type": "application/json",
            "Authorization": f"Bearer {api_key}",
        },
        method="POST",
    )
    with urllib.request.urlopen(req, timeout=60) as resp:
        data = json.loads(resp.read().decode("utf-8"))
    choices = data.get("choices") or []
    if not choices:
        raise ValueError("OpenAI API returned no choices.")
    text_out = str((choices[0].get("message") or {}).get("content", "")).strip()
    if not text_out:
        raise ValueError("OpenAI API returned an empty response.")
    return text_out


def normalize_static_route(raw_path: str) -> str | None:
    parsed = urllib.parse.urlparse(raw_path)
    decoded = urllib.parse.unquote(parsed.path)
    if "\x00" in decoded or "\\" in decoded:
        return None
    segments = [seg for seg in decoded.split("/") if seg]
    if ".." in segments:
        return None
    if decoded == "/":
        return "/"
    normalized = posixpath.normpath("/" + decoded.lstrip("/"))
    if decoded.endswith("/") and normalized != "/":
        return None
    return normalized


def build_allowed_hosts(bind_host: str, port: int) -> set[str]:
    clean = bind_host.strip().lower()
    hosts: set[str] = set()
    if clean in ("0.0.0.0", "::", ""):
        base_hosts = {"127.0.0.1", "localhost", "[::1]"}
    elif clean in LOOPBACK_HOSTS:
        base_hosts = {"127.0.0.1", "localhost", "[::1]"}
    else:
        bracketed = f"[{clean}]" if ":" in clean and not clean.startswith("[") else clean
        base_hosts = {bracketed}
    for h in base_hosts:
        hosts.add(f"{h}:{port}")
        if port in (80, 443):
            hosts.add(h)
    return hosts


class AssessorHandler(BaseHTTPRequestHandler):
    root_dir: pathlib.Path = ROOT_DIR
    allowed_hosts: set[str] = set()

    def _is_allowed_host(self) -> bool:
        host_header = (self.headers.get("Host") or "").strip().lower()
        if not host_header:
            return False
        if self.allowed_hosts:
            return host_header in self.allowed_hosts
        port = self.server.server_address[1]
        return host_header in build_allowed_hosts("127.0.0.1", port)

    def _send_json(self, status_code: int, body: dict, head_only: bool = False) -> None:
        raw = json.dumps(body).encode("utf-8")
        self.send_response(status_code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(raw)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        if not head_only:
            self.wfile.write(raw)

    def _serve_static(self, head_only: bool = False) -> None:
        if not self._is_allowed_host():
            self._send_json(403, {"ok": False, "error": "Forbidden Host header."}, head_only=head_only)
            return

        parsed = urllib.parse.urlparse(self.path)
        if parsed.path == "/api/config":
            backends = detect_backends()
            self._send_json(
                200,
                {
                    "proxyAvailable": True,
                    "defaultBackend": pick_default_backend(backends),
                    "backends": backends,
                    "defaultModels": DEFAULT_MODELS,
                },
                head_only=head_only,
            )
            return

        route = normalize_static_route(self.path)
        entry = ALLOWED_STATIC_FILES.get(route) if route is not None else None
        if not entry:
            self._send_json(404, {"ok": False, "error": "Not found"}, head_only=head_only)
            return

        rel_file, content_type = entry
        file_path = (self.root_dir / rel_file).resolve()
        try:
            file_path.relative_to(self.root_dir.resolve())
        except ValueError:
            self._send_json(404, {"ok": False, "error": "Not found"}, head_only=head_only)
            return
        if not file_path.is_file():
            self._send_json(404, {"ok": False, "error": "Not found"}, head_only=head_only)
            return

        raw = file_path.read_bytes()
        self.send_response(200)
        self.send_header("Content-Type", content_type)
        self.send_header("Content-Length", str(len(raw)))
        if rel_file.endswith((".html", ".js", ".css")):
            self.send_header("Cache-Control", "no-store, must-revalidate")
        self.end_headers()
        if not head_only:
            self.wfile.write(raw)

    def do_GET(self) -> None:
        self._serve_static(head_only=False)

    def do_HEAD(self) -> None:
        self._serve_static(head_only=True)

    def _is_allowed_origin(self) -> bool:
        origin = (self.headers.get("Origin") or "").strip().lower()
        if not origin:
            return True
        parsed_origin = urllib.parse.urlparse(origin)
        if parsed_origin.scheme not in ("http", "https") or not parsed_origin.netloc:
            return False
        port = self.server.server_address[1]
        allowed = self.allowed_hosts or build_allowed_hosts("127.0.0.1", port)
        return parsed_origin.netloc.lower() in allowed

    def do_POST(self) -> None:
        if not self._is_allowed_host():
            self._send_json(403, {"ok": False, "error": "Forbidden Host header."})
            return
        if not self._is_allowed_origin():
            self._send_json(403, {"ok": False, "error": "Cross-origin POST requests are not allowed."})
            return
        parsed = urllib.parse.urlparse(self.path)
        if parsed.path != "/api/interview":
            self._send_json(404, {"ok": False, "error": "Not found"})
            return

        content_type = (self.headers.get("Content-Type") or "").split(";", 1)[0].strip().lower()
        if content_type != "application/json":
            self._send_json(415, {"ok": False, "error": "Content-Type must be application/json."})
            return

        raw_length = self.headers.get("Content-Length", "").strip()
        try:
            length = int(raw_length) if raw_length else 0
            if length < 0:
                raise ValueError("negative Content-Length")
        except ValueError:
            self._send_json(400, {"ok": False, "error": "Invalid Content-Length header."})
            return

        if length > MAX_BODY_BYTES:
            self._send_json(413, {"ok": False, "error": f"Request body exceeds maximum size ({MAX_BODY_BYTES} bytes)."})
            return

        try:
            raw_body = self.rfile.read(length).decode("utf-8")
            body = json.loads(raw_body) if raw_body else {}
        except Exception as exc:
            self._send_json(400, {"ok": False, "error": f"Invalid JSON request body: {exc}"})
            return

        if not isinstance(body, dict):
            self._send_json(400, {"ok": False, "error": "JSON request body must be an object."})
            return

        # Support both `backend` (new unified contract) and `provider` (legacy)
        raw_backend = str(body.get("backend") or body.get("provider") or "").strip().lower()
        alias_map = {
            "gemini": "gemini_api",
            "openai": "openai_api",
            "claude": "claude_cli",
            "agy": "agy_cli",
            "gemini_cli": "agy_cli",
        }
        backend = alias_map.get(raw_backend, raw_backend)
        if not backend:
            backend = pick_default_backend(detect_backends()) or ""

        if backend not in ("agy_cli", "claude_cli", "gemini_api", "openai_api"):
            self._send_json(400, {"ok": False, "error": f"Unsupported backend: {backend or 'none'}."})
            return

        try:
            system_prompt = load_system_prompt(self.root_dir)
        except Exception as exc:
            self._send_json(500, {"ok": False, "error": f"Server prompt configuration error: {exc}"})
            return

        messages = body.get("messages") or []
        if not isinstance(messages, list) or not messages:
            self._send_json(400, {"ok": False, "error": "messages must be a non-empty list."})
            return

        try:
            if backend == "agy_cli":
                content = call_agy_cli(system_prompt, messages)
            elif backend == "claude_cli":
                content = call_claude_cli(system_prompt, messages)
            elif backend == "gemini_api":
                api_key = resolve_api_key(backend, body.get("apiKey"))
                if not api_key:
                    self._send_json(400, {"ok": False, "error": "No GEMINI_API_KEY configured in .env or Connection settings."})
                    return
                model = str(body.get("model") or DEFAULT_MODELS["gemini_api"]).strip()
                content = call_gemini_api(api_key, model, system_prompt, messages)
            else:
                api_key = resolve_api_key(backend, body.get("apiKey"))
                if not api_key:
                    self._send_json(400, {"ok": False, "error": "No OPENAI_API_KEY configured in .env or Connection settings."})
                    return
                model = str(body.get("model") or DEFAULT_MODELS["openai_api"]).strip()
                content = call_openai_api(api_key, model, system_prompt, messages)

            self._send_json(200, {"ok": True, "backend": backend, "content": content})
        except urllib.error.HTTPError as exc:
            detail = exc.read().decode("utf-8", errors="replace")[:600]
            self._send_json(exc.code if 400 <= exc.code < 600 else 502, {"ok": False, "error": f"{backend} HTTP {exc.code}: {detail}"})
        except subprocess.TimeoutExpired:
            self._send_json(504, {"ok": False, "error": f"{backend} timed out after 90s."})
        except Exception as exc:
            self._send_json(502, {"ok": False, "error": f"{backend} request failed: {exc}"})


def create_server(host: str, port: int, root_dir: pathlib.Path = ROOT_DIR) -> ThreadingHTTPServer:
    resolved_root = pathlib.Path(root_dir).resolve()
    handler_cls = type(
        "ConfiguredAssessorHandler",
        (AssessorHandler,),
        {
            "root_dir": resolved_root,
            "allowed_hosts": set(),
        },
    )
    server = ThreadingHTTPServer((host, port), handler_cls)
    actual_port = server.server_address[1]
    handler_cls.allowed_hosts = build_allowed_hosts(host, actual_port)
    return server


def main() -> None:
    parser = argparse.ArgumentParser(description="Serve EU AI Act & DORA MRM Assessor with subscription CLI & API-key proxy.")
    parser.add_argument("--host", default="127.0.0.1", help="Bind host (default: 127.0.0.1)")
    parser.add_argument("--port", type=int, default=8000, help="Bind port (default: 8000)")
    args = parser.parse_args()

    if args.host.strip().lower() not in LOOPBACK_HOSTS:
        print(
            f"WARNING: Binding to non-loopback host '{args.host}'. "
            "Only bind externally on trusted networks."
        )

    load_dotenv(ROOT_DIR / ".env")
    backends = detect_backends()
    server = create_server(args.host, args.port, root_dir=ROOT_DIR)
    print(f"Serving {ROOT_DIR} at http://{args.host}:{args.port}/assessor.html")
    print(f"Detected backends: {backends} | default={pick_default_backend(backends)}")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nShutting down server.")
    finally:
        server.server_close()


if __name__ == "__main__":
    main()
