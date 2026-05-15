#!/bin/bash
# Deploy script for RNB & Slow Sessions
# 
# Usage:
#   1. Copy .env.deploy.example to .env.deploy and fill in your password
#   2. Run: ./deploy.sh
#   3. (Recommended long-term) Set up SSH key auth and remove sshpass dependency
#
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

# Load credentials from .env.deploy if it exists
if [[ -f "$SCRIPT_DIR/.env.deploy" ]]; then
  set -a
  source "$SCRIPT_DIR/.env.deploy"
  set +a
fi

SERVER="${DEPLOY_SERVER:-72.62.254.251}"
USER="${DEPLOY_USER:-root}"
REMOTE_WEB="/var/www/rnbnslowsessions"
REMOTE_API="/opt/rnb-admin-api"
LOCAL_DIST="$SCRIPT_DIR/app/dist"
LOCAL_SERVER="$SCRIPT_DIR/app/server"

if [[ -z "${SSHPASS:-}" ]]; then
  echo "Error: SSHPASS is not set."
  echo "Either export SSHPASS='your-password' or create a .env.deploy file:"
  echo "  cp .env.deploy.example .env.deploy"
  echo "Then edit .env.deploy and add your password."
  exit 1
fi

echo "=== [1/3] Syncing frontend dist ==="
sshpass -e rsync -avz --delete \
  --exclude='*.jpg' --exclude='*.JPG' --exclude='*.jpeg' \
  --exclude='*.png' --exclude='*.gif' --exclude='*.mp4' \
  --exclude='*.webm' --exclude='*.svg' --exclude='*.ico' \
  --exclude='*.woff' --exclude='*.woff2' --exclude='google-photos/' \
  --exclude='.DS_Store' \
  -e "ssh -o StrictHostKeyChecking=no" \
  "$LOCAL_DIST/" "$USER@$SERVER:$REMOTE_WEB/"

echo "=== [2/3] Syncing backend server src ==="
sshpass -e rsync -avz \
  --exclude='node_modules/' --exclude='uploads/' --exclude='data/' \
  --exclude='.DS_Store' \
  -e "ssh -o StrictHostKeyChecking=no" \
  "$LOCAL_SERVER/" "$USER@$SERVER:$REMOTE_API/"

echo "=== [3/3] Installing deps & restarting API ==="
sshpass -e ssh -o StrictHostKeyChecking=no "$USER@$SERVER" \
  "cd $REMOTE_API && npm install --production 2>&1 | tail -3 && pm2 restart rnb-admin-api && pm2 save && echo 'PM2 restarted OK'"

echo "=== Done! Site live at https://rnbnslowsessions.com ==="
