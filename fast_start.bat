@echo off
echo ==========================================
echo DANA.TRAILS - Fast Start (Skip Install)
echo ==========================================

echo [1/2] Starting Backend Server...
cd backend
start "DanaTrails Backend" npm run dev

echo [2/2] Starting Frontend...
cd ..
echo The browser should open automatically...
start "DanaTrails Frontend" npm run dev

echo Done!
pause
