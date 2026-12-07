#!/usr/bin/env bash
set -euo pipefail

# ==============================================================================
# Homedroid / Termux One-Command Deployment Script
# Project : jomkahwin.muxxdev.com (Digital Wedding Card Marketplace)
# Sessions: kadkahwin-web (static SPA on PORT 4173) & kadkahwin-tunnel
# ==============================================================================

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$SCRIPT_DIR"

ENV_FILE="$SCRIPT_DIR/.env.homedroid"
WEB_SESSION="kadkahwin-web"
TUNNEL_SESSION="kadkahwin-tunnel"

echo "=============================================="
echo "  JomKahwin MuxxDev — Homedroid Deploy Script"
echo "=============================================="

# 1. Check required packages (tmux, cloudflared, git, node/npm)
MISSING_PKGS=()

if ! command -v tmux >/dev/null 2>&1; then
  echo "[ERROR] 'tmux' tidak dijumpai."
  MISSING_PKGS+=("tmux")
fi

if ! command -v cloudflared >/dev/null 2>&1; then
  echo "[ERROR] 'cloudflared' tidak dijumpai."
  MISSING_PKGS+=("cloudflared")
fi

if ! command -v git >/dev/null 2>&1; then
  echo "[ERROR] 'git' tidak dijumpai."
  MISSING_PKGS+=("git")
fi

if ! command -v node >/dev/null 2>&1 || ! command -v npm >/dev/null 2>&1; then
  echo "[ERROR] 'nodejs' / 'npm' tidak dijumpai."
  MISSING_PKGS+=("nodejs")
fi

if [ "${#MISSING_PKGS[@]}" -gt 0 ]; then
  echo ""
  echo "Sila pasang pakej yang diperlukan di Termux / Homedroid dengan arahan:"
  echo "  pkg update && pkg install -y ${MISSING_PKGS[*]}"
  echo ""
  exit 1
fi

# 2. Load environment variables from .env.homedroid
if [ ! -f "$ENV_FILE" ]; then
  echo "[ERROR] Fail '$ENV_FILE' tidak dijumpai!"
  echo "Sila salin fail contoh dan masukkan Cloudflare Tunnel token anda:"
  echo "  cp .env.homedroid.example .env.homedroid"
  echo "  nano .env.homedroid"
  exit 1
fi

set -a
# shellcheck disable=SC1090
source "$ENV_FILE"
set +a

# Sanitize optional trailing CR in case .env.homedroid was edited on Windows
CF_TUNNEL_TOKEN="${CF_TUNNEL_TOKEN:-}"
CF_TUNNEL_TOKEN="${CF_TUNNEL_TOKEN%$'\r'}"
PORT="${PORT:-4173}"
PORT="${PORT%$'\r'}"

if [ -z "$CF_TUNNEL_TOKEN" ] || [ "$CF_TUNNEL_TOKEN" = "your_cloudflare_tunnel_token_here" ]; then
  echo "[ERROR] CF_TUNNEL_TOKEN belum ditetapkan dalam .env.homedroid."
  echo "Sila kemas kini CF_TUNNEL_TOKEN dengan token sebenar dari Cloudflare Zero Trust."
  exit 1
fi

# 3. Pull latest code, install dependencies, and build production bundle
if [ -d ".git" ]; then
  echo "[1/4] Menarik kod terkini dari Git (git pull)..."
  git pull
else
  echo "[1/4] Langkau 'git pull' (direktori ini bukan repositori Git)."
fi

echo "[2/4] Memasang kebergantungan (npm install)..."
npm install

echo "[3/4] Membina versi produksi (npm run build)..."
npm run build

if [ ! -d "$SCRIPT_DIR/dist" ]; then
  echo "[ERROR] Folder dist/ tidak terhasil selepas 'npm run build'."
  exit 1
fi

# 4. Start or restart detached tmux sessions
echo "[4/4] Memulakan sesi tmux ('$WEB_SESSION' & '$TUNNEL_SESSION')..."

if tmux has-session -t "$WEB_SESSION" 2>/dev/null; then
  echo "  - Memulakan semula sesi '$WEB_SESSION'..."
  tmux kill-session -t "$WEB_SESSION"
fi

tmux new-session -d -s "$WEB_SESSION" -c "$SCRIPT_DIR" \
  "set -a && . $(printf '%q' "$ENV_FILE") && set +a && PORT=${PORT} exec node scripts/start-server.mjs"

if tmux has-session -t "$TUNNEL_SESSION" 2>/dev/null; then
  echo "  - Memulakan semula sesi '$TUNNEL_SESSION'..."
  tmux kill-session -t "$TUNNEL_SESSION"
fi

tmux new-session -d -s "$TUNNEL_SESSION" -c "$SCRIPT_DIR" \
  "set -a && . $(printf '%q' "$ENV_FILE") && set +a && CF_TUNNEL_TOKEN=\$(printf '%s' \"\$CF_TUNNEL_TOKEN\" | tr -d '\r') && exec cloudflared tunnel run --token \"\$CF_TUNNEL_TOKEN\""

echo ""
echo "=============================================="
echo "  BERJAYA! Semua servis sedang berjalan."
echo "=============================================="
echo "  Web App (SPA) : http://localhost:${PORT} (tmux: $WEB_SESSION)"
echo "  CF Tunnel     : aktif (tmux: $TUNNEL_SESSION)"
echo ""
echo "Arahan berguna:"
echo "  tmux ls                         # Senarai semua sesi aktif"
echo "  tmux attach -t $WEB_SESSION     # Lihat log pelayan web"
echo "  tmux attach -t $TUNNEL_SESSION  # Lihat log Cloudflare Tunnel"
echo "  (Tekan Ctrl+B kemudian D untuk keluar dari tmux tanpa hentikan servis)"
echo "=============================================="
