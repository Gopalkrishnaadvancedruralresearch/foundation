CHARAN DAS v51 — STOP SPEECH FIX

Replace these files in /intelligence/:
1. index.html
2. charandas-pwa-sw.js
3. charandas-release.js
4. charandas-release.json

This update adds a dedicated STOP SPEAKING button beside Hands-Free Mic.
During speech, speech recognition remains active and ignores speaker echo except the explicit Stop command.
Speaking Stop cancels current speech without stopping the listening session.
The physical STOP SPEAKING button cancels speech and turns off hands-free listening.

Keep all existing JSON datasets, GIFs, guides and other assets unchanged.
Do not modify /kalam-zero-lab/ or Cloudflare Workers.

After upload, close the installed PWA completely and reopen it, or clear only the site's cached files / use the browser's refresh controls so the new service-worker cache is installed.

Checks performed: JavaScript syntax, JSON parsing, ZIP integrity.
Live microphone/voice interruption must still be tested on the target mobile device and browser.
