CHARAN DAS v49 — RESTORED DESIGN + HANDS-FREE FIRST VOICE

WHAT CHANGED
- Restores the v47 visual design. The v48 multi-colour patchwork override has been removed.
- Moves the companion role/name/voice controls to the bottom, immediately above the footer.
- The page never speaks on load. A remembered face may be shown visually, but it is not an explicit selection.
- Speech starts only after BOTH: (1) the visitor explicitly selects a companion, and (2) the visitor activates Hands-Free.
- If Hands-Free is pressed before a companion is selected, the page displays a prompt to select one. After selection, Charan Das asks the visitor's name, then gender, remembers those details locally, and starts the conversation.
- Auto voice resets on companion change and follows that companion's gender. Manual voice selection remains available.
- Stop cancels current speech; Start/Resume can be used during Hands-Free.
- Preserves both knowledge JSON files and all existing companion GIFs/guides. The PWA cache now includes the AntEngage dataset.

IMPORTANT ABOUT INTELLIGENCE
- charandas-public-buddy-rag.json is the shared factual knowledge set (37 entries in this package).
- charandas-antengage-empathy.json contains 4,008 synthetic empathy conversations. It is used as an example-retrieval resource for empathy, not as a general trained AI model.
- Password-free Normal Chat is browser-local retrieval plus built-in rules and simple calculations. It does not have a general-purpose LLM connected, so it cannot answer arbitrary open-domain questions like a full AI chatbot. To add that capability without exposing API keys, a separately authorised/rate-limited server endpoint or a user-provided local model is required. This package does not change Cloudflare or call a paid AI API.

UPLOAD
Back up /intelligence/ first. Replace only these files:
- index.html
- charandas-pwa-sw.js
- charandas-release.js
- charandas-release.json
Keep the other JSON, GIF, image and help files in /intelligence/ unchanged. Do not upload or move anything into /kalam-zero-lab/.

CHECKS
JavaScript syntax, JSON parsing and ZIP integrity are checked. Browser microphone permissions, speech voice availability and visual layout still require live testing on your Chrome/Edge device. No live website, Cloudflare Worker, credentials or Google Drive settings were changed.
