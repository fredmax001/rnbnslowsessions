#!/bin/bash
# Deploy script for RNB & Slow Sessions
SERVER="72.62.254.251"
USER="root"
PASS='${SSHPASS}'
REMOTE_WEB="/var/www/rnbnslowsessions"
REMOTE_API="/opt/rnb-admin-api"
LOCAL_DIST="$(dirname "$0")/app/dist"
LOCAL_SERVER="$(dirname "$0")/app/server"

export SSHPASS="$PASS"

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
