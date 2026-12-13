CHARAN DAS — GARRF v22 BEGINNER ROBOT PACKAGE

Main page: AIintelligence1.html
Beginner guide: Charan_Das_Beginners_Robot_Setup_Guide.html
Quick guide: BEGINNER_ROBOT_QUICK_GUIDE.txt
Robot installation/hardware guide: CHARAN_DAS_ROBOT_INSTALLATION_HELP.html
PWA support files: charandas-pwa-manifest.json, charandas-pwa-sw.js, charandas-humanoid-192.png, charandas-humanoid-512.png
Assets: eight companion GIFs are included in this same folder.

All three face sets are retained. Eight companions: Rupali, Mitaly, Noori, Merry, Archana, Hanuman, Bhimsen and Anand.

PLATFORM NOTES
- Android phone/tablet or Raspberry Pi with Chromium: recommended host for the full animated web application.
- ESP32/ESP32-S3: primarily a Wi-Fi hardware controller; not a general-purpose Chromium browser.
- Arduino Uno/Nano/Mega: sensor/actuator controller connected to a browser-capable host.
- Humanoid: phone/tablet can act as its head/display, with a separate controller for motors and sensors.

GOOGLE DRIVE
Drive history can work when the robot runs the full Charan Das web app in a browser, the user signs in and authorises Drive through the GARRF secure Worker. A standalone face-only export does not automatically include login, history or Drive sync. Never embed secrets or tokens in device code.

ROBOT EXPORT
The robot export remains protected by GARRF Founder authorisation through the secure Worker. This package does not bypass the lock or claim that server-side export authorisation is configured.

Upload AIintelligence1.html and all eight GIF files together into Hostinger /kalam-zero-lab/ after backing up the current page. This package does not change the Cloudflare Worker.

GARRF — Gopalkrishna Advanced Rural Research Foundation (GARRF, garrf.in). Made in India.
Copyright © Dr. Annamdas Venu Gopal Madhav, GARRF, 2026.

Validation: ZIP integrity and inline JavaScript syntax are checked locally. Not deployed or live-browser tested.

HELP MENU: Main HTML now includes a HELP dropdown that opens all three guides in a new tab. Keep every help file beside the main HTML on the server/device.
INSTALL: Main HTML includes Install on Robot guidance. On supported HTTPS browsers it can be installed as a PWA; this does not flash ESP32/Arduino firmware.
OFFLINE: Service worker caches the static app shell and companion GIFs only. AI, authentication and Google Drive still require network and valid authorisation.
