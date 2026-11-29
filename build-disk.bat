@echo off
rem Rebuilds js\disk.js from the drive folder. Run this after changing anything in drive\.
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0tools\build-disk.ps1"
pause
