# Charan Das — GARRF Intelligence Demo v43

**Upload destination:** `https://garrf.in/intelligence/` only. Do not move, rename or modify anything in `/kalam-zero-lab/`; that is a separate Research Zero Funding initiative.

## Package contents
- `index.html` — current v43 app, based on the saved v42/v41 line; preserves the existing five face sets and feature UI.
- `charandas-public-buddy-rag.json` — curated public GARRF/companion knowledge.
- `charandas-antengage-empathy.json` — converted AntEngage conversation examples (4,008 records) with source citation/licence metadata.
- `charandas-pwa-manifest.json` and `charandas-pwa-sw.js` — PWA support; cache bumped to v28.
- `charandas-release.json` and `charandas-release.js` — version metadata and cross-origin-safe update check for downloaded HTML copies.
- `ANTENGAGE_ACKNOWLEDGEMENT.txt` — source credit and licence note.
- Robot/PWA assets: eight existing character GIFs, two app icons and three setup guides.

## Upload steps
1. Back up the current files in `/intelligence/`.
2. Upload these files to `/intelligence/` and use `index.html` as the page entry. Replace same-named app files only.
3. Keep the existing images, GIFs, icons and help files in that folder; this update does not remove or rename them.
4. Ensure `https://garrf.in/intelligence/charandas-release.js` is publicly reachable. Downloaded HTML checks this file to find newer releases.
5. Hard-refresh the hosted page (Ctrl+F5) and test all five face sets, head/full-body controls, chat, local history, and update check.

## Guest mode and API quota protection
- Signed-out visitors and Courtesy/Guest mode are routed to local public companion replies and local dataset retrieval only. They do not call the paid AI Worker route.
- The 10-minute paid Guest AI trial is paused in this demo. Founder/Client authenticated paths remain as they were. No Cloudflare Worker or secret changes are included.
- Guest responses are retrieval/script-based, not live generative AI. The first response explains limited public knowledge and possible hallucinations.

## Conversation history
- Guest history is stored in the current browser's local storage (same browser/device profile), not sent to GARRF or Google Drive. Use **Export my history** to carry it to another device, then **Import history** there.
- Clearing browser data may erase it. Moving the HTML to another device does not move history. Use the app's available export/import or sign-in workflow to transfer it.
- Never share passwords, bank details or confidential information in guest mode.

## Downloaded robot copy and updates
- Keep `index.html`, both JSON knowledge files, manifest, service worker, and release files together in one folder.
- For browser security, run the local copy from a small local web server or install from the hosted HTTPS GARRF page; `file://` mode may block loading local JSON files.
- The update checker loads `https://garrf.in/intelligence/charandas-release.js` and offers the hosted GARRF copy when a newer version is published. The downloaded copy is not silently overwritten.
- Online access is required to check updates and fetch the hosted GARRF page. Local saved history remains on the device.

## Dataset acknowledgement
Pradhan, Dibyaprakash (2026), “AntEngage Empathy Conversation Dataset”, Mendeley Data, V1, doi: 10.17632/c7d2mcp99w.1

Licence: CC BY-SA 4.0. Attribution and licence details are retained in the converted JSON. See `ANTENGAGE_ACKNOWLEDGEMENT.txt`.

GARRF — Gopalkrishna Advanced Rural Research Foundation (GARRF, garrf.in). Made in India. Developed by Dr. Annamdas Venu Gopal Madhav.
