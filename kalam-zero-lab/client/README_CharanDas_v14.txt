CHARAN DAS v14 — HTML FIRST PACKAGE

WHAT IS INCLUDED
- AIintelligence1.html: updated Charan Das interface.
- HTML TXT copy.
- charandas-pwa-manifest.json.
- charandas-pwa-sw.js and TXT copy.
- 192px and 512px humanoid PWA icons.
- Eight persona GIFs: Rupali, Mitaly, Noori, Merry, Archana, Hanuman, Bhimsen and Anand.

V14 FRONT-END CHANGES
1. Adds two independently selectable MITR face treatments: MITR 3D Portrait and MITR SingBha OLED.
2. Keeps the eight persona identities and their individual colour/voice settings.
3. Keeps Head Only / Full Body and the installable PWA shell.
4. Removes the separate Bhagavad Gita archive integration from the Founder Drive load/sync path. The unified history filename remains garrf_companion_rag_sync.json.
5. Adds per-account Google Drive UI: Founder uses the authorised Foundation account; Client has a separate Connect My Google Drive route; Guest is explicitly temporary and does not connect to Drive.
6. Removes the misleading canned reply that said a conversation was saved when it was not. A live AI failure is shown as a failure.
7. Shows a Google Drive saved confirmation only when the relevant save endpoint returns success.
8. The PWA service worker does not cache authentication, Google OAuth, client or chat API requests.

IMPORTANT BACKEND DEPENDENCY
This is the HTML-first stage requested. The existing deployed Worker v5.4.1 does NOT yet implement the new Client Google Drive routes used by this HTML:
- GET /client/google/status
- GET /client/google/oauth/start
- POST /client/google/sync
- GET /client/google/sync
- POST /client/google/disconnect
The Client Google Drive and automatic Client history save will NOT work until the matching Worker update is deployed. Do not test or advertise Client Drive saving before that Worker update.
The existing Worker also needs a matching test of client login, the Client's own AI endpoint, and session cookie behaviour. Founder/Guest chat routes retain the current Worker contract.

INSTALL / UPLOAD
Upload all package files into the same Hostinger folder:
public_html/kalam-zero-lab/
Rename the HTML to AIintelligence1.html after backing up the current live file.
Keep the manifest, service worker, icons and eight GIF files in that same folder.

Do not change Cloudflare Worker until the separate Worker update is provided and reviewed.
Do not copy a Founder password or session cookie to a Client or Guest device.
