@echo off
echo Uploading project to GitHub...
echo.

git init
git add .
git commit -m "Initial commit: Dana Trails landing page with MongoDB fallback, lead management, and AI tour planner"
git branch -M main
git remote add origin https://github.com/victorgalam/landigpage_homework.git
git push -u origin main

echo.
echo Upload complete!
pause
