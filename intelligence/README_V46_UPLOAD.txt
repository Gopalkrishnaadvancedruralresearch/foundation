# Charan Das — GARRF Intelligence v46 (Demo Voice Fix)

Upload destination: https://garrf.in/intelligence/ only. Back up the existing folder first. Never modify /kalam-zero-lab/.

## Today's fixes
- Signed-out greeting: “Hi, you are not logged in.”
- Simple local time questions are answered immediately using the device's local clock, even before login.
- “Stop”, “stop speaking”, “be quiet” and similar direct commands cancel speech immediately, including hands-free speech.
- Hands-free recognition now attempts to restart after a recognition session ends, including after pauses.
- Removed the long hands-free activation speech and unsolicited spoken idle/waiting prompt.
- Removed the repetitive long public-mode disclaimer and generic self-introduction paragraph. Unknown questions receive a short, honest response.
- Public replies no longer append the same long explanation to every first response.

## Upload
1. Back up `/intelligence/`.
2. Extract this ZIP and upload all files together into `/intelligence/`, replacing same-named files.
3. Hard-refresh the page. Close/reopen any installed PWA so service-worker cache v31 activates.
4. Test: open signed out; ask “What time is it now?”; ask a general question; start Hands-Free, wait a minute, ask a question; interrupt speech with “Stop”.

## Verification
All inline JavaScript blocks passed `node --check`; JSON files parsed successfully; ZIP integrity checked. This is not a live browser/microphone test. Speech recognition depends on browser support and microphone permission; keep the page in the foreground and allow microphone access. No Cloudflare Worker, passwords, API keys, Hostinger deployment or Google Drive configuration was changed.

## Attribution
Gopalkrishna Advanced Rural Research Foundation (GARRF, garrf.in) · Made in India · Developed by Dr. Annamdas Venu Gopal Madhav.
