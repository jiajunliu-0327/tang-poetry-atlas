@echo off
setlocal
cd /d "%~dp0"
set URL=http://localhost:5173
set LOG=%~dp0tang-server.log

rem If the server is already running, just open the browser
curl -s -o nul %URL%
if not errorlevel 1 goto open

rem First run: install dependencies automatically
if not exist node_modules (
  echo First run: installing dependencies, please wait 1-2 minutes...
  call npm install --no-audit --no-fund
)

echo Starting Tang Poetry Atlas...
rem Inner cmd inherits this folder as cwd, so a relative log path avoids quote issues
start "tang-poetry-atlas" /min cmd /c "npm run dev > tang-server.log 2>&1"

rem Wait up to ~20s for the server to come up
set /a tries=0
:waitloop
ping -n 3 127.0.0.1 >nul
curl -s -o nul %URL%
if not errorlevel 1 goto open
set /a tries+=1
if %tries% lss 8 goto waitloop

echo.
echo [ERROR] Server failed to start.
echo See the log file: tang-server.log (in this folder)
echo.
type "%LOG%"
echo.
pause
exit /b 1

:open
start %URL%
echo.
echo Opened in browser: %URL%
echo To stop: close the minimized server window.
echo.
