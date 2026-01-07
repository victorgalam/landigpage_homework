@echo off
echo ==========================================
echo DANA.TRAILS - Automated Installer & Starter
echo ==========================================

echo [0/4] Cleaning up old processes...
taskkill /F /IM node.exe >nul 2>&1

echo [1/4] Installing Backend Dependencies...
cd backend
call npm install
if %errorlevel% neq 0 (
    echo Error installing backend dependencies!
    pause
    exit /b %errorlevel%
)

echo [2/4] Starting Backend Server...
start "DanaTrails Backend" cmd /k "npm run dev"

echo [3/4] Installing Frontend Dependencies...
cd ..
call npm install
if %errorlevel% neq 0 (
    echo Error installing frontend dependencies!
    pause
    exit /b %errorlevel%
)

echo [4/4] Starting Frontend...
echo The website will open automatically when ready...
start "DanaTrails Frontend" npm run dev

echo ==========================================
echo System is running!
echo Backend: http://localhost:5000
echo Frontend: http://localhost:3000
echo ==========================================
pause
