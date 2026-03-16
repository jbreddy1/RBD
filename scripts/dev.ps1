$ErrorActionPreference = "Stop"

$root = Split-Path -Parent $PSScriptRoot
$cmd = Join-Path $env:WINDIR "System32\\cmd.exe"

# Ensure cmd.exe is discoverable for tools that spawn it.
$env:PATH = (Join-Path $env:WINDIR "System32") + ";" + $env:PATH

$client = Start-Process -PassThru -FilePath $cmd -ArgumentList @(
  "/c",
  "cd /d `"$root\client`" && npm run dev"
) -WindowStyle Normal

$server = Start-Process -PassThru -FilePath $cmd -ArgumentList @(
  "/c",
  "cd /d `"$root\server`" && npm run dev"
) -WindowStyle Normal

Write-Host "Client dev server starting (Vite)."
Write-Host "API dev server starting (Express)."
Write-Host "Close either window to stop that process."

Wait-Process -Id @($client.Id, $server.Id)

