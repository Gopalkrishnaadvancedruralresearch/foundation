# AI Avatar Teaching Module — Nandu

**Module Owner:** Nandu  
**Location:** `ai-avatar-teaching-Nandu/`  
**Purpose:** Dedicated workspace within the GARRF repository for developing and maintaining the **Prof. GARRF-Anna / AI Acharya** PDF reading, slide/PPT processing, AI explanation, browser slide teaching, voice synthesis, and animated avatar presenter system.

---

## Implemented Capabilities Summary

| Capability | Status | Details |
| --- | --- | --- |
| PDF uploading & page rendering | **Implemented** | `pdf.js` 3.11.174 (`pdfjsLib`), `<canvas>` rendering, plus `.docx` (`mammoth.js`) & OCR (`tesseract.js`) |
| PDF text & equation extraction | **Implemented** | Block/equation extraction (`loadPdfFile`, `analysePDF`, `buildEquations`) |
| AI document understanding & explanations | **Implemented (Hybrid)** | Local extractive fallback (`extractive`, `distillToSlide`) + optional remote AI endpoints |
| PDF-to-PPT generation | **Partial (Browser Slides Only)** | Builds interactive browser slide decks (`buildClassSlides`, `buildLogicalDeck`, `generateSlidesFromWorker`) and exports Offline HTML / `.md` / `.csv` / `.mp4` / `.garrfmodule`. **Does NOT export downloadable `.pptx` files** (no `PptxGenJS`). |
| PPT (`.pptx`) uploading & teaching | **Experimental Only** | Implemented in `Anna_trial.html` (v59) & `AIAcharya*.html` via `JSZip` (`loadPptxFile`, `searchPPTXSlides`), **not yet merged into active `GarrfAnnaPdfRedear.html` (v49)**. |
| Avatar-based slide-by-slide teaching | **Experimental / Partial** | Classroom/Studio slide navigation exists in v49; 2D Prof. GARRF-Anna pose rig & presenter movement live in `v52`–`v73` prototypes. |
| Text-to-speech & voice input | **Implemented** | Browser `window.speechSynthesis` (Indian-English voice selection) + `SpeechRecognition` (`webkitSpeechRecognition`) + Kokoro TTS export option. |
| Avatar animation & lip-sync | **Simulated / Experimental** | Timer/CSS mouth-open & pose switching (`startLipAnimation`, `pulseLip`, `setLipOpen`) during speech; offline Wav2Lip video prototype lives separately in `videos/lipsync-studio/`. |

---

## Key Files in This Module

### Active Entry Point
- [`GarrfAnnaPdfRedear.html`](GarrfAnnaPdfRedear.html) — **Prof. GARRF-Anna v49 Studio** (linked from `kalam-zero-lab/index.html` and `WhatsGARRF/`).

### Exclusive Avatar Assets (`assets/`)
- `assets/anna.png`, `assets/anna_attention.jpeg`, `assets/anna_open.jpeg`, `assets/anna_point.jpeg`, `assets/anna_thumbs.jpeg` — Prof. GARRF-Anna pose sprites.
- `assets/legacy-product/ANNA.png` — Earlier Anna product graphic.

### Exact Files by Responsibility
- **PDF Processing:** `GarrfAnnaPdfRedear.html`, `experiments/garff-anna-pdf-versions/GarrfAnnaPdfRedear{1,2,5,AIonline}.html`, `experiments/ai-acharya/AIAcharya_Research{,1,2,3}.html`, `experiments/ai-acharya/AIAcharyapdf.html`, `experiments/ai-acharya/teachingbot.html`
- **Slide / Browser-PPT Generation:** `GarrfAnnaPdfRedear.html` (`buildClassSlides`), `experiments/garff-anna-avatar-ppt/GRAFFanna_PPT.html` (`generateSlidesFromWorker`, `buildLocalFallbackSlides`), `experiments/garff-anna-avatar-ppt/Anna_trial.html` (`buildLogicalDeck`, `buildClassSlides`)
- **PPT (`.pptx`) Upload & Parsing:** `experiments/garff-anna-avatar-ppt/{Anna_trial,GARRF_ANNATRIAL1,GARRFannaAIteacher}.html` (`loadPptxFile`), `experiments/ai-acharya/{AIAcharya,AIAcharyaOK,AIAcharya_Research,AIAcharya_Research1,AIAcharyapdfexcel,teachingbot}.html`
- **Avatar Rendering & Lip/Pose Animation:** `experiments/garff-anna-avatar-ppt/{GarrfAnnaPdfRedearAIonlineAnna,GARRF_ANNAfullhands,GarrfAnnaPDF,Anna_trial,GARRF_ANNATRIAL1,GARRFannaAIteacher,GRAFFanna_PPT}.html`
- **Voice & Speech Generation:** All Studio HTML files via `window.speechSynthesis` / `webkitSpeechRecognition` (`pickVoices`, `speakPhrases`, `speakText`, `speakCurrentSlide`, `voiceCmd`)

---

## API Integrations (No Secrets Stored)
- **Cloudflare Worker Proxy:** Configured in `GRAFFanna_PPT.html` and `Anna_trial.html` (`https://garrfclass.annamdas-ntu.workers.dev/`).
- **GARRF Proxy Endpoint:** Placeholder/configurable `CFG.endpoint` (e.g., `https://garrf.in/api/prof-anna`, persisted in `localStorage` under `garrf_ai_endpoint` or teacher/founder worker keys).
- **Local Ollama:** Configurable `CFG.ollamaUrl` calling `/api/chat` (default model `qwen2.5vl:7b`).
- **BYO-Key Cloud Providers (Experimental v59 / `AIAcharyapdf.html`):** Optional user-supplied settings in `localStorage` for Google Gemini (`gemini-2.5-flash`), OpenAI-compatible (`/v1`, default `gpt-4o-mini`), or Anthropic (`https://api.anthropic.com/v1/messages`).

---

## Shared & External Dependencies Outside This Folder
- **Shared Repo Assets:**
  - `../kalam-zero-lab/assets/logo.jpeg` (local relative logo in Studio pages)
  - `https://garrf.in/images/logo.jpeg` (absolute logo fallback)
  - `https://garrf.in/ai_assistants/prakruthi.html` (linked for student access/password inquiries)
- **External CDN Libraries:** `pdf.js` (3.11.174), `mammoth.js` (1.4.21 / 1.6.0), `jszip` (3.10.1), `xlsx` (SheetJS), `tesseract.js` (4 / 5), `mp4-muxer` (5.2.2), `katex` (0.16.11) / `mathjax` (3), `chart.js`.
- **Related Avatar/Lip-Sync Reference Modules (Kept Separate):**
  - `../ai-avatar/index.html` (*AI Maa* — 200-hour project title tool using `Transformers.js`)
  - `../ai-avatar/experiments/avatar.html` & `../videos/index.html` (*Dr. Venu AI* looped-video Q&A prototypes)
  - `../videos/lipsync-studio/Dr_Venu_AI_LipSync_Today.ipynb` (offline Colab `Wav2Lip` notebook)

---

## Running & Testing Locally
1. Serve the repository root over HTTP (do not open via `file://` due to PDF.js worker/fetch CORS rules):
   ```powershell
   python -m http.server 8765 --bind 127.0.0.1
   ```
2. Open:
   - Main lab hub: `http://127.0.0.1:8765/kalam-zero-lab/index.html` → click **"Research Assistant: GARRF ANNA, AI Teacher"**
   - Direct active studio: `http://127.0.0.1:8765/ai-avatar-teaching-Nandu/GarrfAnnaPdfRedear.html`
   - Experimental v59 (`.pptx` + Avatar + Export): `http://127.0.0.1:8765/ai-avatar-teaching-Nandu/experiments/garff-anna-avatar-ppt/Anna_trial.html`
   - Experimental v73 (PDF-to-Slides + Pose Presenter): `http://127.0.0.1:8765/ai-avatar-teaching-Nandu/experiments/garff-anna-avatar-ppt/GRAFFanna_PPT.html`

---

## Important Functions & Known Limitations
- **Important Functions:** `loadPdfFile`, `loadDocx`, `loadPptxFile` (v59), `analysePDF`, `extractive`, `distillToSlide`, `buildClassSlides`, `buildLogicalDeck`, `generateSlidesFromWorker` (v73), `ocRenderSlide`, `ocSpeak`, `speakPhrases`, `startLipAnimation` / `setLipOpen`, `setTeacherPose` / `moveTeacherToElement`.
- **Known Limitations:**
  - Active `GarrfAnnaPdfRedear.html` (v49) lacks `.pptx` upload and lacks the 2D Anna avatar rig found in `v52`–`v73`.
  - No file exports `.pptx` (only browser slides, HTML, MD, CSV, MP4, `.garrfmodule`).
  - `experiments/garff-anna-pdf-versions/class/index.html` has a pre-existing broken `logo.jpeg` relative reference.
  - External AI worker/API calls and interactive browser DOM workflows depend on runtime network/API credentials and were not executed live during static organization.

## Recommended Files to Study First
1. [`GarrfAnnaPdfRedear.html`](GarrfAnnaPdfRedear.html) (current production baseline)
2. [`experiments/garff-anna-avatar-ppt/Anna_trial.html`](experiments/garff-anna-avatar-ppt/Anna_trial.html) (most feature-complete prototype: PDF + `.pptx` + Avatar + Export)
3. [`experiments/garff-anna-avatar-ppt/GRAFFanna_PPT.html`](experiments/garff-anna-avatar-ppt/GRAFFanna_PPT.html) (cleanest slide-generation + 4-pose presenter architecture)
4. [`AI_AVATAR_TEACHING_HANDOVER.md`](AI_AVATAR_TEACHING_HANDOVER.md) (full investigation & workflow trace)
