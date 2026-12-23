# LinkGuide — Home connectivity, made accessible

An independent prototype for **Innovate for Inclusion 2**, Microsoft & EY, "Home, in your hands" track. Written and developed with AI assistance. Not affiliated with any network operator.

**Problem:** When home internet fails, support interfaces, router status indicators and technical manuals can be inaccessible to people with low vision, limited mobility or cognitive differences. Existing cloud-only chatbots can also become inaccessible when the connection itself is down.

**Live demo:** https://linkguide-jifri.roamingblimp16.chatgpt.site

## Prototype
- Accessible text-first app with optional speech input and read-aloud, large text, high contrast, focused mode, clear keyboard focus and manual alternatives. Fifteen prerecorded English audio tracks provide spoken guides without depending on browser text-to-speech.
- Five guides: no internet, weak signal, connect device, streaming/TV and initial router setup.
- Lightweight **multinomial Naive Bayes** intent classifier trained on 62 original synthetic phrases. It runs locally and asks users to confirm its guess; uncertain and unknown queries get a manual fallback. The displayed score is a relative confidence estimate, not calibrated.
- Separate safety-reviewed generic guides. No router scanning, account access, remote reset, credential collection or provider contact.
- Human handoff: skip an inaccessible step to try an alternative, or copy a summary of selected guide and user-reported step outcomes.
- Service worker caches all 24 app files (including 15 audio tracks) after a successful first HTTPS/local installation, with explicit readiness status and byte-range support for offline audio. Optional speech recognition may use the browser vendor's online service. Accessibility preferences stay local. No telemetry, backend, API keys or paid services.

## Run
Serve this directory over HTTPS or localhost. For local testing:
```sh
python3 -m http.server 8000
```
Open http://localhost:8000. For static hosting, publish all root application assets and the audio directory; keep relative paths unchanged. Offline caching needs a supported browser and secure context, and must happen before connectivity is lost.

```sh
node test-model.js
node test-evaluation.js
node test-offline.js
```

## Evaluation and limitations
**Version 2 verified:** 20 synthetic regression cases and a separate 25-case synthetic development stress set passed (20 recognized intents and five correct abstentions). A mocked network-failure service-worker test verified all 24 cache entries, 15 offline audio byte range responses, suffix/invalid ranges and fallback navigation. On the live local preview, the browser confirmed 24/24 files saved and actual audio playback (nonzero playhead, ready state 4). At a 390-pixel mobile iframe viewport (375 CSS pixels of usable content width), standard and 150% text with high contrast and focused mode had no horizontal overflow; the skip-step action and support-note handoff worked. These are prototype engineering checks, not clinical/accessibility certification, real-world classifier accuracy, or a physical iPhone/Safari test. Real airplane-mode tests, assistive-technology testing and lived-experience feedback are still pending. No measured user impact or carrier integration is claimed.

Next steps: co-design with consenting people with relevant lived experience; include screen reader/keyboard/zoom tests and task completion versus existing support. Verify offline cache after first online use; track unknown intent rates without collecting personal data; add multilingual examples and vetted provider-specific guides. The user can always select manual guides and contact a human.

## Deployment & business case
Potential integration into a provider's existing help portal or app as an opt-in offline assistant. The prototype is intentionally carrier-independent; production integration would need authorized device documentation, accessibility review, consent and provider testing. Measure successful self-service, handoff quality, time to resolution and accessibility task completion before making impact claims.
