# LinkGuide — Home connectivity, made accessible

Independent prototype for **Innovate for Inclusion 2**, Microsoft & EY, “Home, in your hands” track. Written and developed with AI assistance. Not affiliated with a network operator.

**Problem:** When internet fails, support interfaces, router status indicators and technical manuals can be inaccessible to people with low vision, limited mobility or cognitive differences. A cloud-only chatbot can become unavailable when the connection itself fails.

**Live demo:** https://linkguide-jifri.roamingblimp16.chatgpt.site

## Version 3 — user-testing release
- A redesigned, responsive interface with **bundled Noto Sans typefaces** (Latin, Malayalam and Devanagari; SIL OFL license in `fonts/LICENSE.txt`) and clear icon-based, manually selectable guides.
- Four interface and guide languages: **English, Spanish, Malayalam and Hindi**. Every guide contains three localized steps; draft translations need native-speaker review. Language is saved locally, and switching within a guide preserves progress.
- **Ask LinkGuide**, a conversational, local AI guide that uses an original synthetic example set and a Naive Bayes intent classifier to suggest one of five written guides. It asks for confirmation, permits manual selection and abstains when unsure. It does not use an LLM, access a router, diagnose hardware, or autonomously execute actions. No API key, account, telemetry or server processing of typed descriptions.
- Large text (150%), high contrast, focused mode, explicit keyboard focus, progress, human help, skip inaccessible checks, and localized support note. Fifteen prerecorded English audio guides are preserved; for other languages, read-aloud uses an available local device voice, or shows the text if unavailable. Optional speech recognition can use the browser vendor's online service.
- The app caches 32 files, including all 15 audio tracks, four-language text, six bundled font files and AI models. Offline use requires a successful first installation in a supported HTTPS browser; the readiness indicator confirms cache completion.
- Anonymous feedback preparation with ease rating, guide outcome and optional comments. No automatic upload: testers review and choose to copy and share their response. No fabricated feedback.

## Run & test
Serve the source over HTTPS or localhost, e.g. `python3 -m http.server 8000`. Publish root application files and `fonts/` and `audio/` as static assets, preserving relative paths.

```sh
node test-model.js
node test-evaluation.js
node test-multilingual.js
node test-offline.js
```

Version 3 development checks: 20 original English regression cases + 25 original synthetic stress cases; 20 multilingual synthetic/near-training checks; translation shape for 100 UI strings and 15 steps per language. Mocked network failure successfully cached/served all 32 app files and MP3 byte ranges. Browser preview: Malayalam and Hindi query confirmations, skip and human support flow with language switching to Spanish, English audio played, feedback note generated, and all four language layouts at 375 CSS pixels (390px iframe) checked at default and 150% text, high contrast and focused mode with no horizontal overflow. These are engineering checks only, not independent model accuracy, disability accessibility certification or physical iPhone testing. Real device airplane-mode, assistive technology, local voices and consenting users' feedback remain pending. No measured impact is claimed.

The original December 23 pitch video presents v2. Version 3 retains the original five guides and offline-first principles, improves usability and includes a consent-based feedback workflow. See `USER-TESTING.md` for protocol; use genuine user outcomes to inform the next release.

## Deployment & business case
Potential opt-in integration into a provider's existing help portal or app. Production integration requires authorized device documentation, accessibility review, consent and provider testing. Measure successful self-service, handoff quality, time to resolution and accessibility task completion before claiming impact. Never disconnect equipment supporting an emergency or medical device.
