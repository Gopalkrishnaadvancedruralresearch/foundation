# Charan Das — GARRF Intelligence v45

**Upload destination:** `https://garrf.in/intelligence/` only. Do not move, rename, overwrite or modify anything in `/kalam-zero-lab/`; it remains the separate Research Zero Funding initiative.

## What changed in v45
- One common installation area is visible to every visitor: computer/phone, robot, or personal system. No password is needed to install.
- Installation and service access are separate. A person installs first and signs in only when entering a protected service.
- **Normal Chat** remains password-free and local.
- **Guest** requires the Guest password; the temporary trial uses the existing secure Worker.
- **Client** requires Client credentials and a separately configured Client backend.
- **Founder Login** is discreetly placed at the very bottom, below the copyright line.
- Removed the large release banner and the long instruction block from the landing page. Detailed guides remain separate files.

## Access and privacy
1. Normal Chat: no password, no paid AI-provider calls; public companion retrieval and local personal notes.
2. Guest: password-protected temporary AI trial; no Founder-private RAG/history/Drive. Worker-side expiry and usage limits remain essential.
3. Client: Client Own Intel uses the client's own HTTPS Worker/backend; provider keys must remain on that backend.
4. Founder: existing GARRF Founder authentication and authorised private services. Do not share Founder credentials.

Local personal knowledge is browser storage and local retrieval, not AI model training. It is not encrypted; do not save passwords or highly sensitive information. Export it before clearing browser data or changing devices.

## Installation note
The install dialog offers the conversational PWA/browser installation (Level 1) and describes optional hardware integration (Level 2). The browser install button does not itself flash Arduino/ESP32 firmware, connect sensors, drive servos, or install an onboard AI model. Raspberry Pi/PC/phone can host the browser interface; microcontrollers generally need a separately configured controller/bridge.

## Upload instructions
1. Back up the current `/intelligence/` folder.
2. Upload **all files in this package** into `/intelligence/`, keeping the files together beside `index.html`. Replace same-named files only after backup.
3. Do not upload anything into `/kalam-zero-lab/`.
4. Hard-refresh the site. If previously installed as a PWA, close and reopen it so the bumped service-worker cache can activate.
5. Test all five face sets, head/full-body controls, chat, local knowledge, Guest with the actual password, Client setup, and Founder login.

## Verification limits
This package has not been uploaded to Hostinger and has not been live-browser tested. No Cloudflare Worker, secrets, authentication configuration or Google Drive settings were changed. Guest and Client routes must be verified against their actual backends before credentials are distributed.

## Attribution
Gopalkrishna Advanced Rural Research Foundation (GARRF, garrf.in) · Made in India · Developed by Dr. Annamdas Venu Gopal Madhav.

AntEngage source citation retained in `ANTENGAGE_ACKNOWLEDGEMENT.txt`: Pradhan, Dibyaprakash (2026), “AntEngage Empathy Conversation Dataset”, Mendeley Data, V1, doi: 10.17632/c7d2mcp99w.1.
