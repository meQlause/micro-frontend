# Builds app-hr and app-accounting, then copies their single-file bundles
# into shell/public/mini-apps/ so the shell's own dev server can serve
# them as static assets. Run this once (and again after changing a
# mini-app) before `npm run dev` inside shell/.

$ErrorActionPreference = "Stop"

Set-Location $PSScriptRoot

Write-Host "Building app-hr..."
Set-Location app-hr
npm install
npm run build
Set-Location ..

Write-Host "Building app-accounting..."
Set-Location app-accounting
npm install
npm run build
Set-Location ..

New-Item -ItemType Directory -Force -Path "shell/public/mini-apps" | Out-Null
Copy-Item "app-hr/dist/hr-app.js" "shell/public/mini-apps/hr-app.js" -Force
Copy-Item "app-accounting/dist/accounting-app.js" "shell/public/mini-apps/accounting-app.js" -Force

Write-Host "Done. hr-app.js and accounting-app.js are now in shell/public/mini-apps/"
