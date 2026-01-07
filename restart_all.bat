@echo off
echo Stopping old processes...
taskkill /F /IM node.exe
echo Starting Backend...
cd backend
start "Dana Backend" npm run dev
timeout /t 5
echo Starting Frontend...
cd ..
start "Dana Frontend" npm run dev
echo Done! Windows should appear.
pause
