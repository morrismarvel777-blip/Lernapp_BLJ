@echo off
setlocal
cd /d "%~dp0"
echo Lernland - Tibble Tink direkt auf der Webseite
echo Im Spiel unter Ton und Stimme auf Tibble Tink tippen.
echo Neue Aufnahmen verbrauchen ElevenLabs-Guthaben. Das Fenster offen lassen.
echo.
where node.exe >nul 2>nul
if errorlevel 1 goto node
powershell.exe -NoProfile -Command "$ErrorActionPreference='Stop'; if(-not $env:ELEVENLABS_API_KEY){$env:ELEVENLABS_API_KEY=[Environment]::GetEnvironmentVariable('ELEVENLABS_API_KEY','User')}; if(-not $env:ELEVENLABS_API_KEY){$secure=Read-Host 'Lokaler ElevenLabs-API-Schluessel (Eingabe verdeckt, Enter zum Abbrechen)' -AsSecureString; if($secure.Length -eq 0){exit 2}; $env:ELEVENLABS_API_KEY=[System.Net.NetworkCredential]::new('',$secure).Password}; node.exe .\server.cjs --local; exit $LASTEXITCODE"
if errorlevel 1 pause
exit /b
:node
echo Bitte Node.js ab Version 20 installieren.
pause
exit /b 1
