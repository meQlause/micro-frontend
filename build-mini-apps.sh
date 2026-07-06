#!/usr/bin/env bash
# Builds app-hr and app-accounting, then copies their single-file bundles
# into shell/public/mini-apps/ so the shell's own dev server can serve
# them as static assets. Run this once (and again after changing a
# mini-app) before `npm run dev` inside shell/.
set -e

cd "$(dirname "$0")"

echo "Building app-hr..."
cd app-hr
npm install
npm run build
cd ..

echo "Building app-accounting..."
cd app-accounting
npm install
npm run build
cd ..

mkdir -p shell/public/mini-apps
cp app-hr/dist/hr-app.js shell/public/mini-apps/hr-app.js
cp app-accounting/dist/accounting-app.js shell/public/mini-apps/accounting-app.js

echo "Done. hr-app.js and accounting-app.js are now in shell/public/mini-apps/"
