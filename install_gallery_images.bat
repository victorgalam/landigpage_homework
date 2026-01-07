@echo off
echo Installing gallery images...
if not exist "public\assets" mkdir "public\assets"

copy "C:\Users\victo\.gemini\antigravity\brain\e528fbf4-8d55-4093-9548-12e4f5acfaa6\jerusalem_alley_1767748158665.png" "public\assets\jerusalem.jpg"
copy "C:\Users\victo\.gemini\antigravity\brain\e528fbf4-8d55-4093-9548-12e4f5acfaa6\deadsea_salt_1767748173205.png" "public\assets\deadsea.jpg"

echo Gallery images installed!
pause
