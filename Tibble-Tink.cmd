@echo off
setlocal
cd /d "%~dp0"
echo Lernland - Tibble Tink einrichten
echo Erstellt alle Ansagen mit vorhandenem ElevenLabs-Guthaben.
echo Bitte Zusatzabrechnung in ElevenLabs ausschalten.
echo Vorhandene Aufnahmen werden bei der Fortsetzung wiederverwendet.
echo.
where node.exe >nul 2>nul
if errorlevel 1 goto node
powershell.exe -NoProfile -Command "$ErrorActionPreference='Stop'; if(-not $env:ELEVENLABS_API_KEY){$env:ELEVENLABS_API_KEY=[Environment]::GetEnvironmentVariable('ELEVENLABS_API_KEY','User')}; if(-not $env:ELEVENLABS_API_KEY){$secure=Read-Host 'Lokaler ElevenLabs-API-Schluessel (Eingabe verdeckt, Enter zum Abbrechen)' -AsSecureString; if($secure.Length -eq 0){exit 2}; $env:ELEVENLABS_API_KEY=[System.Net.NetworkCredential]::new('',$secure).Password}; node.exe .\tibble.cjs generate; exit $LASTEXITCODE"
if errorlevel 1 goto error
call npm.cmd test
if errorlevel 1 goto error
echo Fertig. Unter Ton und Stimme kannst du nun Tibble Tink auswaehlen.
echo Auf weiteren Geraeten im Erwachsenenbereich Tibble-Tink.lernland laden.
set "GAME=%~dp0spiel.html"
if exist "%~dp0..\Lernland.html" (
  fc.exe /b "%~dp0spiel.html" "%~dp0..\Lernland.html" >nul
  if not errorlevel 1 set "GAME=%~dp0..\Lernland.html"
)
start "" "%GAME%"
exit /b 0
:node
echo Bitte Node.js ab Version 20 installieren.
goto end
:error
echo Vorgang gestoppt. Bitte die Meldung oben beachten.
:end
pause
exit /b 1

