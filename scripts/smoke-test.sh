#!/usr/bin/env bash
# End-to-end smoke test for the README quickstart:
#   iq init -> iq server start -> HTTP /term + /api/v1/health + telnet port -> shutdown
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
IQ_BIN="${IQ_BIN:-$ROOT/packages/cli/dist/src/index.js}"

if [[ ! -f "$IQ_BIN" ]]; then
  echo "smoke-test: CLI binary not found at $IQ_BIN (run a build first)" >&2
  exit 1
fi

TELNET_PORT="${SMOKE_TELNET_PORT:-2323}"
API_PORT="${SMOKE_API_PORT:-8383}"
TEMPLATE="${SMOKE_TEMPLATE:-eternity}"

# Prefer ephemeral ports when the defaults are already taken.
if command -v python3 >/dev/null 2>&1; then
  read -r TELNET_PORT API_PORT < <(python3 - "$TELNET_PORT" "$API_PORT" <<'PY'
import socket, sys
def free_port(preferred):
    preferred = int(preferred)
    for port in (preferred, 0):
        s = socket.socket()
        try:
            s.bind(("127.0.0.1", port))
            chosen = s.getsockname()[1]
            s.close()
            return chosen
        except OSError:
            s.close()
    raise SystemExit("no free port")
print(free_port(sys.argv[1]), free_port(sys.argv[2]))
PY
)
fi

WORKDIR="$(mktemp -d "${TMPDIR:-/tmp}/iniquity-smoke.XXXXXX")"
SERVER_PID=""
LOG_FILE="$WORKDIR/server.log"

cleanup() {
  if [[ -n "${SERVER_PID}" ]] && kill -0 "$SERVER_PID" 2>/dev/null; then
    kill "$SERVER_PID" 2>/dev/null || true
    wait "$SERVER_PID" 2>/dev/null || true
  fi
  rm -rf "$WORKDIR"
}
trap cleanup EXIT

echo "smoke-test: workdir=$WORKDIR telnet=$TELNET_PORT api=$API_PORT"

cd "$WORKDIR"
node "$IQ_BIN" init --template "$TEMPLATE"
[[ -f "$WORKDIR/iniquity.ts" ]]
[[ -f "$WORKDIR/package.json" ]]
[[ -d "$WORKDIR/assets" ]]

export IQ_API_PORT="$API_PORT"
node "$IQ_BIN" server start --port "$TELNET_PORT" --program "$WORKDIR/iniquity.ts" \
  >"$LOG_FILE" 2>&1 &
SERVER_PID=$!

ready=0
for _ in $(seq 1 60); do
  if ! kill -0 "$SERVER_PID" 2>/dev/null; then
    echo "smoke-test: server exited early" >&2
    cat "$LOG_FILE" >&2 || true
    exit 1
  fi
  if curl -fsS "http://127.0.0.1:${API_PORT}/api/v1/health" >/dev/null 2>&1; then
    ready=1
    break
  fi
  sleep 1
done

if [[ "$ready" -ne 1 ]]; then
  echo "smoke-test: timed out waiting for API health" >&2
  cat "$LOG_FILE" >&2 || true
  exit 1
fi

echo "smoke-test: checking /api/v1/health"
curl -fsS "http://127.0.0.1:${API_PORT}/api/v1/health" | tee "$WORKDIR/health.json" >/dev/null

echo "smoke-test: checking /term"
term_status="$(curl -sS -o "$WORKDIR/term.html" -w "%{http_code}" "http://127.0.0.1:${API_PORT}/term")"
if [[ "$term_status" != "200" ]]; then
  echo "smoke-test: GET /term returned HTTP $term_status" >&2
  cat "$LOG_FILE" >&2 || true
  exit 1
fi
grep -qi "xterm\|terminal\|iniquity\|bbs" "$WORKDIR/term.html"

echo "smoke-test: checking telnet port ${TELNET_PORT}"
python3 - "$TELNET_PORT" <<'PY'
import socket, sys
port = int(sys.argv[1])
s = socket.create_connection(("127.0.0.1", port), timeout=5)
s.close()
print("telnet port accepting connections")
PY

kill "$SERVER_PID"
wait "$SERVER_PID" 2>/dev/null || true
SERVER_PID=""

echo "smoke-test: ok"
