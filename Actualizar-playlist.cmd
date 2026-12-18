@echo off
cd /d "%~dp0"
powershell -NoProfile -Command "$ErrorActionPreference='Stop'; $songs = @(Get-ChildItem -LiteralPath 'music' -File | Where-Object { $_.Extension -in '.mp3','.m4a','.opus','.ogg','.wav' } | Sort-Object Name | ForEach-Object { $_.Name }); $json=ConvertTo-Json -InputObject $songs -Compress; Set-Content -LiteralPath 'music\playlist.js' -Encoding UTF8 -Value ('window.musicFiles = '+$json+';'); Write-Host ('Pistas: '+$songs.Count)"
if errorlevel 1 echo Error al actualizar music/playlist.js
pause
