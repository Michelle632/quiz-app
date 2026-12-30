#!/usr/bin/env bash
# Runs once, when the dev container is created.
set -euo pipefail
cd "$(dirname "$0")/../backend"

npm ci
if [ ! -f .env ]; then
  cp .env.example .env
  # A real secret for this container, in place of the placeholder.
  sed -i "s#^JWT_SECRET=.*#JWT_SECRET=$(openssl rand -hex 32)#" .env
fi

cat <<'MSG'

Ready. Next, in two terminals:
  cd backend && npm run dev                    # API on port 5001
  cd frontend && python3 -m http.server 5500   # then open /login.html on port 5500
Tests: cd backend && npm test                  # on an in-memory MongoDB
MSG
