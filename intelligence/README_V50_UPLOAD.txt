CHARAN DAS v50 — FOUNDER MODE ROUTING FIX
Date: 14 December 2026

This update corrects a major access-mode bug:
- After successful Founder login, Normal Chat is disabled.
- Open-ended Founder questions are sent directly to the authenticated secure Worker /chat endpoint.
- Founder mode does not use the Normal Chat canned-response / local FAQ path.
- If secure live AI fails, the page displays a clear Founder service-unavailable message. It does not silently answer from Normal Chat.
- The Normal Chat access button is disabled during Founder and Client protected sessions.
- Logout restores password-free Normal Chat.

Replace only these files in /intelligence/:
1. index.html
2. charandas-pwa-sw.js
3. charandas-release.js
4. charandas-release.json

Keep all JSON knowledge files, AntEngage dataset, GIFs, guides, icons and manifest unchanged.
Do not modify /kalam-zero-lab/.
Do not change Cloudflare Worker settings as part of this HTML update.

Important:
- Founder live AI still depends on the secure Worker /chat route, its authenticated cookie, and a working server-side AI provider.
- This HTML routes Founder messages correctly; it cannot repair an unavailable Worker/provider.
- After uploading, refresh the installed mobile PWA/site so the v35 service-worker cache activates.
- Test: Founder login -> ask "Who is the Prime Minister of India?" -> confirm a live AI answer. If the Worker fails, the UI should show a Founder service error, never a Normal Chat fallback.
