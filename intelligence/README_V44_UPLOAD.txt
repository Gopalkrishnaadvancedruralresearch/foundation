# Charan Das — GARRF Intelligence v44

**Upload destination:** `https://garrf.in/intelligence/` only. Do not move, rename or modify anything in `/kalam-zero-lab/`; it remains the separate Research Zero Funding initiative.

## Four access options
1. **Guest:** secure Worker courtesy-password trial. Guest AI uses the secure Worker while the session is valid. When the trial expires or a live AI/quota error occurs, the page switches to local Normal Chat. No Founder-private data or Drive access.
2. **Normal Chat:** no password and no paid AI-provider calls. Public companion retrieval/dialogue plus user-entered personal notes stored in the current browser's local storage.
3. **Client:** Client Own Intel login/setup remains separate and uses the client's own HTTPS Worker/backend. Provider keys stay inside that backend. Client setup must be configured and tested before credentials are distributed.
4. **Founder:** existing GARRF Founder login, intentionally discreet at the bottom of the page. Do not share Founder credentials.

## Local personal knowledge
- “Teach Charan Das” stores a preferred name and personal notes under `charandas_local_personal_knowledge_v1` in localStorage.
- This is local retrieval/personalisation, **not AI model training**.
- It is not sent to GARRF/Cloudflare/paid providers by Normal Chat.
- The personal notebook and open-chat history are separate; users can delete either separately.
- Export personal knowledge and history backups before clearing browser data or changing devices.
- Local storage is not encrypted and may be visible to anyone using the same browser profile. Do not save secrets or highly sensitive information.

## Quota and routing
- Signed-out Normal Chat never calls the paid model endpoint.
- Valid Guest/Courtesy sessions use `/auth/courtesy-login` and `/chat` on the existing secure Worker. This package does not change the Worker or its secrets.
- If Guest AI returns an error (including a quota/service-unavailable response), the browser disables further Guest AI calls for that session and continues with local Normal Chat.
- The Worker must still enforce Courtesy expiry and server-side usage limits. Browser-side UI is not a security boundary.

## Files
- `index.html` — v44 app, preserving five face sets and existing feature sections.
- `charandas-public-buddy-rag.json` — public GARRF/companion knowledge.
- `charandas-antengage-empathy.json` — converted dataset with attribution/licence metadata.
- Existing PWA manifest/service worker/release files, eight character GIFs, icons and setup guides.
- `CHARAN_DAS_ACCESS_AND_LOCAL_MEMORY_HELP.html` — new user help guide.

## Upload
1. Back up the existing `/intelligence/` directory.
2. Upload all package files to `/intelligence/`, replacing same-named files only after backup.
3. Keep all JSON, GIF, icon, manifest, service-worker and release files beside `index.html`.
4. Do not upload anything to `/kalam-zero-lab/`.
5. Hard-refresh the page and test all five face sets, robot controls, local chat, local knowledge save/delete/export, Guest trial with the actual Courtesy password, quota fallback and Client setup.

**Not done by this package:** no Cloudflare Worker deployment, secret changes, Hostinger upload or live browser test. Confirm Guest and Client routes against the deployed Worker before giving credentials to users.

## Attribution
Pradhan, Dibyaprakash (2026), “AntEngage Empathy Conversation Dataset”, Mendeley Data, V1, doi: 10.17632/c7d2mcp99w.1. Licence: CC BY-SA 4.0; attribution/licence metadata is retained in the converted JSON.

Gopalkrishna Advanced Rural Research Foundation (GARRF, garrf.in) · Made in India · Developed by Dr. Annamdas Venu Gopal Madhav.
