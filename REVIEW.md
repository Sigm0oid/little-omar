# Little Omar (`06-little-explorers-paid-quiz-app`) — PM Review & Changelog

## 1. PM Review (Toddler Game, Ages 2–5)

### Design & Visual Consistency
- **Strengths**: The olive-sage canvas with glossy-eyed kawaii pastel fruit illustrations and pure-white cutout silhouettes matches the owner's reference aesthetic and reads clearly on mobile.
- **Gaps Found & Fixed**:
  - Previously, sorting drop targets used mixed brown-outlined cartoon SVGs that clashed with the flat pastel kawaii style. Replaced with `zone_art.js` (18 flat pastel kawaii objects — bookshelf, toy chest, laundry basket, heart jar, thought cloud, dinner plate, thank-you star, fruit bowl, compost bin, recycle bin, terracotta planter, welcome house, gift box, cozy bed, sun, prayer mat, wash sink, trophy).
  - Out of respect, the Islamic prayer mat (`prayermat`) intentionally has **no face**.
  - Sorting item tiles were plain stark white cards; updated to soft cycling pastel tints (butter, sky, blush, sage) with rounded corners and pop-in chip animations.
  - Added a 3rd shadow-matching set (`garden`: flower, cloud, leaf, mushroom) to expand mechanic variety.

### UI/UX & Reading-Free Accessibility
- **Touch Dragging (Critical Bug Fixed)**: HTML5 `draggable` / `ondrop` does **not** fire on mobile touch or Capacitor Android WebView. Replaced both the sorting game and shadow matching board with a unified **Pointer-Event drag system** (`pointerdown`/`pointermove`/`pointerup`/`pointercancel` with a floating ghost element and live `elementsFromPoint` drop-zone highlighting) while keeping **tap-to-place** working everywhere.
- **Voice Prompts for Non-Readers (Ages 2–5)**: Added `sfx.say(text, lang)` and **🔊 Listen** buttons on every sorting level and shadow set. Tapping a tile or shadow shape now speaks its name aloud in EN or AR, making the game playable without reading.
- **Tap Targets & Mobile Layout**: Enforced `>=48px` touch targets on all buttons (`.btn`, `.btn-icon`, `.btn-voice`), `>=72px` on shadow cards, and `>=82px` on sorting tiles. Fixed responsive grid rules so 390×844 phones have zero horizontal overflow.
- **Navigation & Progression Bugs Fixed**:
  - `Next Level` button previously skipped calling `renderLevels()` and didn't scroll `#gameStage` into view — fixed.
  - Locked-level feedback previously used blocking browser `alert()` — replaced with a gentle inline toast.
  - Added a global progress bar at the top and mini progress bars inside every level card.
  - Added a `Reset Progress` action inside the math-gated Parent Zone so toddlers cannot accidentally wipe all stars.
- **Level Unlock Mode**: Kept `TEST_UNLOCK_ALL = true` in `app.js` as requested for testing. When flipping to `false`, Level N strictly requires Level N−1 to be completed.

### Scale & Packaging
- **APK Staging Bug Fixed**: `.github/workflows/build-and-publish-android.yml` now copies `zone_art.js` and `designs.html` into `www/` alongside `index.html`, `styles.css`, `app.js`, `sfx.js`, `shadow_art.js`, `tasks_100.js`, and `manifest.json`.
- **Zero-Build Architecture**: Preserved zero build step — open `index.html` directly or deploy to Cloudflare Pages with no bundler required.
- **Monthly Packs**: `packs.js` and the Gemini monthly pack generator workflow (`.github/workflows/monthly-pack.yml`) exist as scaffolding but are not yet wired into `index.html` (kept intentionally separate until monthly JSON packs are validated for ages 2–5).

## 2. Decisions Made
1. **Pointer-Event Drag + Tap-to-Place**: Chose unified pointer events over a third-party drag library to stay zero-build and work identically on Android WebView, iOS Safari, and desktop browsers.
2. **Flat Pastel Kawaii Drop Objects (`zone_art.js`)**: Separated into its own file so all 10 levels get distinct real-world objects without bloating `app.js`, and omitted a face on the prayer mat out of respect.
3. **Keep `TEST_UNLOCK_ALL = true`**: Preserved per owner instruction with a subtle `"All unlocked (test)"` pill in the level header.
4. **Offline-First Web Speech + Web Audio**: Kept zero external MP3 dependencies so the Capacitor APK works 100% offline.
5. **Inline Toast + Parent-Gated Reset**: Replaced `alert()` with an accessible toast and placed full-progress reset behind the math gate.

## 3. Open Questions for Owner
1. **Turn off test unlock?**: When ready for toddler testing/launch, should `TEST_UNLOCK_ALL` in `app.js` be flipped to `false` (strict Level N−1 unlock)?
2. **Monetization vs. Free Sadaqah Jariyah**: The Parent Zone currently displays demo `$2.99/mo` and `$24.99/yr` tiers. Should all 100 tasks be 100% free as Sadaqah Jariyah, or keep a paid tier / optional tip jar?
3. **Designs Picker (`designs.html`)**: Now that the olive-sage kawaii theme is live, should we keep or retire `designs.html` and its header 🎨 icon to simplify the toddler top bar?
4. **Custom Voice Clips**: Web Speech API voices vary by Android device (especially Arabic). Would you like recorded cheerful EN/AR voice clips for "Yay!", "Oh no!", and Bismillah/Alhamdulillah in v2?
5. **Monthly Pack Integration**: Should `packs.js` / Gemini-generated monthly packs render inside a "Bonus Packs" section in `index.html`?

## 4. Changes Made
- **Added** [`zone_art.js`](zone_art.js): 18 flat pastel kawaii SVG drop-target objects matching the olive-sage theme (no face on prayer mat).
- **Updated** [`app.js`](app.js):
  - Wired `renderZoneArt()` for every level's real-object drop zones.
  - Replaced HTML5 drag-and-drop with unified pointer-event dragging + tap-to-place for both sorting and shadow matching.
  - Added spoken voice prompt buttons, item tap speech, inline toast, global & per-level progress bars, fixed Next Level navigation, and added parent-gated Reset Progress.
  - Kept `TEST_UNLOCK_ALL = true`.
- **Updated** [`styles.css`](styles.css): Fixed 390×844 mobile layout overflow, compact PLAY badges, pastel kawaii tile palette, floating `.drag-ghost`, `>=44px` touch targets, toast & modal styling.
- **Updated** [`index.html`](index.html): Loaded `zone_art.js`, added global progress bar, test-mode badge, toast region, and parent-gated reset row; kept the Arabic Sadaqah Jariyah footer intact.
- **Updated** [`sfx.js`](sfx.js): Added `say(text, lang)` helper for voice prompts.
- **Updated** [`shadow_art.js`](shadow_art.js): Added 3rd shadow-matching set (`garden`: flower, cloud, leaf, mushroom).
- **Updated** [`.github/workflows/build-and-publish-android.yml`](.github/workflows/build-and-publish-android.yml): Added `zone_art.js` and `designs.html` to `www/` staging.
- **Added** [`REVIEW.md`](REVIEW.md): This document.

## 5. Next-Step Ideas
1. **Replace emoji sorting tiles with kawaii SVG art** (starting with Levels 1–2: books, toys, clothes) so the entire game shares one cohesive illustration set.
2. **Add more mini-game mechanics** inside the 10-level map: e.g., a "Find the Odd One Out" round and a "Order the Routine" step-sequencer (Wudu / Bedtime).
3. **Celebration Sticker Book**: Reward every completed level with a collectible kawaii sticker saved in `localStorage`.
4. **Offline Service Worker**: Add a lightweight `sw.js` for true offline PWA play and faster Android cold start.
5. **Pre-recorded Voice Assets**: Bundle small warm EN/AR audio clips for core reactions (`yay`, `ohno`, `bismillah`, `alhamdulillah`, `salam`) with Web Speech fallback.
