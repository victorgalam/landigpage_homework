@echo off
echo Installing new images...
if not exist "public\assets" mkdir "public\assets"

copy "C:\Users\victo\.gemini\antigravity\brain\e528fbf4-8d55-4093-9548-12e4f5acfaa6\hero_bg_nature_1767747665497.png" "public\assets\hero-bg.jpg"
copy "C:\Users\victo\.gemini\antigravity\brain\e528fbf4-8d55-4093-9548-12e4f5acfaa6\springs_tour_picnic_1767747681270.png" "public\assets\springs.jpg"
copy "C:\Users\victo\.gemini\antigravity\brain\e528fbf4-8d55-4093-9548-12e4f5acfaa6\navigation_workshop_map_1767747697788.png" "public\assets\navigation.jpg"
copy "C:\Users\victo\.gemini\antigravity\brain\e528fbf4-8d55-4093-9548-12e4f5acfaa6\desert_trek_night_1767747711067.png" "public\assets\desert.jpg"

echo Images installed!
pause
