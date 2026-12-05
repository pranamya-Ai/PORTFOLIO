@echo off
cd /d "%~dp0"
echo Starting Pranamya Nellikunja Portfolio...
start "" "http://127.0.0.1:4173"
call npm.cmd run preview -- --port 4173 --host 127.0.0.1
pause
