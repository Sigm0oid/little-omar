# Little Omar — Upgrade UX/UI Specification

**Target Audience:** Toddlers ages 2–5 (pre-reader, zero reliance on prose, generous `>= 64px` touch targets, forgiving drag & tap physics, joyful positive reinforcement).
**Visual Mandate:** Preserve the existing joyful storybook sky-blue + rolling green hills landing page, lush green meadow Shadow theme, chunky 3D rounded cards, and `Nunito` / `Fredoka` typography.

---

## 1. Landing Page (`viewHome`) — 3 Modes + Per-Track Progress

### 1.1 Preserve Existing Look & Feel
- Keep `body[data-theme="home"]` sky-to-grass gradient (`--bg-grad`), `.sky-sun`, `.sky-clouds`, `.meadow-butterfly`, `.meadow-hills`, `.home-mascot` (`window.renderOmarMascot("cheer", 104)`), `.topbar`, and `.site-footer`.
- Add subtle `.ramadan-decor` inside `.scene-bg` (see Section 4).

### 1.2 New 3rd Mode Card: Drag-and-Drop to the Correct Spot
Add `#modeDragDropBtn` (`.mode-card.mode-card--dragdrop`) alongside `#modeShadowBtn` and `#modePuzzlesBtn`.

**Color Palette Tokens (add to `:root` in `styles.css`):**
```css
--violet-top: #A77BFF;
--violet-bot: #7F52E0;
--violet-lip: #5B33B5;
```
- **Shadow Card (`.mode-card--shadow`):** Sunny Orange (`--orange-top` -> `--orange-bot`, lip `--orange-lip`) — *unchanged*.
- **Puzzles Card (`.mode-card--puzzles`):** Fresh Mint-Teal (`--mint-top` -> `--mint-bot`, lip `--mint-lip`) — *unchanged*.
- **Drag-and-Drop Card (`.mode-card--dragdrop`):** Playful Sky-Violet (`linear-gradient(160deg, var(--violet-top) 0%, var(--violet-bot) 100%)`, `box-shadow: 0 10px 0 var(--violet-lip), 0 18px 32px rgba(91, 51, 181, 0.32)`). Active state: `box-shadow: 0 4px 0 var(--violet-lip), 0 8px 16px rgba(91, 51, 181, 0.28)`.

**Card Artwork (`dragDropModeCardArtSVG()`):**
- Same `viewBox="0 0 220 156"` and `.mode-card-art` class as Shadow & Puzzles.
- Left/Upper-Left: A bright, unmistakable golden star/lantern or crescent token lifted slightly with a soft drop shadow.
- Center: A playful curved golden dashed arrow (`stroke="#FFD43B" stroke-width="5.5" stroke-dasharray="7 8"`) arcing from the lifted item into the target spot.
- Right/Lower-Right: A glowing rounded target spot (`rx="22"`, warm cream fill `rgba(255,253,247,0.3)`, chunky dashed white/gold border `#FFE066`) with a matching inner silhouette/glow and celebratory sparkles. Zero text.

### 1.3 Responsive 3-Card Grid (`.mode-grid`)
- **Desktop & Tablet (`>= 640px`):**
  ```css
  .mode-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: clamp(12px, 2.4vw, 22px);
    width: 100%;
    max-width: 780px;
    align-items: stretch;
  }
  ```
- **Mobile Portrait (`< 640px`):** Balanced **2 + 1** grid with zero horizontal overflow and comfortable above-the-fold fit on iPhone SE (`375x667`):
  ```css
  @media (max-width: 639px) {
    .mode-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      max-width: 440px;
      gap: 12px;
    }
    .mode-card--dragdrop {
      grid-column: 1 / -1;
      width: min(100%, 220px);
      justify-self: center;
    }
  }
  ```
- **Card Sizing & Touch Targets:**
  - Desktop/tablet: `min-height: clamp(204px, 31vh, 276px); padding: clamp(12px, 2.2vw, 22px) clamp(12px, 2vw, 18px) 14px; gap: 10px;`
  - Compact mobile (`max-height: 700px`): `min-height: 156px; border-radius: 26px;` — well above the `>= 64px` touch target floor while keeping Omar + 3 cards + footer visible without crowding.

### 1.4 Per-Track Progress Inside Each Mode Card
Directly at the bottom of every `.mode-card` (flex column, `justify-content: space-between`), render a zero-prose visual progress strip:

```html
<div class="mode-progress" aria-label="12 of 36 completed">
  <div class="mode-progress-track">
    <div class="mode-progress-fill" style="width: 33%"></div>
  </div>
  <span class="mode-progress-badge" dir="ltr">
    <!-- 16x16 golden star SVG -->
    <span>12/36</span>
  </span>
</div>
```

**Styling:**
- `.mode-progress`: `width: 100%; display: flex; align-items: center; gap: 8px; padding: 6px 8px; border-radius: 999px; background: rgba(59, 35, 20, 0.18);`
- `.mode-progress-track`: `flex: 1; height: 11px; border-radius: 999px; background: rgba(255, 255, 255, 0.34); overflow: hidden; box-shadow: inset 0 2px 3px rgba(59, 35, 20, 0.16);`
- `.mode-progress-fill`: `height: 100%; border-radius: 999px; background: linear-gradient(90deg, #FFE066 0%, #FFD43B 100%); box-shadow: 0 0 8px rgba(255, 224, 102, 0.65); transition: width 0.45s cubic-bezier(0.34, 1.56, 0.64, 1);`
- `.mode-progress-badge`: `display: inline-flex; align-items: center; gap: 3px; padding: 2px 8px; border-radius: 999px; background: rgba(255, 253, 247, 0.94); color: var(--ink); font-size: 12.5px; font-weight: 900; line-height: 1.2; flex-shrink: 0; box-shadow: 0 2px 4px rgba(59, 35, 20, 0.14);`

---

## 2. Mode Level Roadmap / Winding Road View (`viewRoad`)

Selecting **any** of the 3 mode cards on `viewHome` opens `viewRoad` for that track (`"shadow"` = 36 levels, `"puzzles"` = 32 levels, `"dragdrop"` = 36 levels) before entering a level.

### 2.1 Theme & Navigation
- Set `document.body.dataset.view = "road"` and `document.body.dataset.theme = "road"` (uses the joyful sky-blue + rolling green hills backdrop + subtle Ramadan background touches).
- Global topbar `#homeBtn` stays visible (top-left) to return to `viewHome`.
- Inside **all 3 game views** (`viewShadow`, `viewPuzzles`, `viewDragDrop`), include a chunky **Back-to-Road** button (`.icon-btn.icon-btn-road`, map/path icon, `min-width: 50px; min-height: 50px`) in the game HUD so toddlers/parents can return to the road at any time.

### 2.2 Road Top HUD (`.road-hud`)
Sticky or pinned at the top of `viewRoad` (`max-width: 680px; width: 100%; margin: 0 auto 8px; display: flex; align-items: center; justify-content: space-between; gap: 10px;`):
- **Track Progress Pill (`.road-track-pill`):**
  - Chunky cream pill (`background: rgba(255,253,247,0.92); border-radius: 999px; padding: 6px 14px; box-shadow: 0 5px 0 rgba(59,35,20,0.14); display: flex; align-items: center; gap: 10px; flex: 1; max-width: 340px;`).
  - Contains: mode-colored circular emblem (`36px`, orange for Shadow, mint for Puzzles, violet for Drag-and-Drop), mini progress bar (`height: 10px`), and `completed/total` with golden star icon.
- **Quick-Play CTA (`.road-play-btn`):**
  - Chunky 3D golden button (`min-width: 76px; min-height: 54px; border-radius: 999px; border: 3px solid rgba(255,255,255,0.75); background: linear-gradient(180deg, var(--gold-top), var(--gold-bot)); box-shadow: 0 6px 0 var(--gold-lip), 0 12px 20px rgba(196,112,0,0.28);`).
  - Displays a bold `▶` play triangle SVG (`28px`). Tapping launches the current/active unlocked level immediately.

### 2.3 Winding S-Curve Stepping-Stone Path
- **Scroll Container (`.road-scroll`):**
  - `flex: 1; width: 100%; max-width: 620px; margin: 0 auto; overflow-y: auto; overflow-x: hidden; -webkit-overflow-scrolling: touch; padding: 8px 0 24px; position: relative;`
  - On mount, smoothly auto-center the active/current node (`scrollTo` or `scrollIntoView({ behavior: "smooth", block: "center" })`).
- **Canvas (`.road-canvas`):**
  - `position: relative; width: 100%; height: <computedTotalHeight>px;`
  - **Deterministic S-Curve Coordinates** for level index `i` (`0 .. total - 1`, Level 1 at top):
    - `TOP_PAD = 72`, `STEP_Y = 92` (or `96`), `BOT_PAD = 120`.
    - `yPx(i) = TOP_PAD + i * STEP_Y`
    - `xPct(i) = 50 + Math.sin(i * 0.82) * 25` (keeps centers safely within `25%..75%` width so nodes and Omar never clip on 375px screens).
- **Winding SVG Path (`.road-path-svg`):**
  - `position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; z-index: 1;`
  - Uses `viewBox="0 0 100 <totalHeight>"` with `preserveAspectRatio="none"` OR pixel-matched width/height (recommended: compute SVG path using actual container width or `viewBox="0 0 400 <totalHeight>"` where `x = xPct * 4`) so strokes stay uniform without stretching!
  - Draw 3 layered `<path>` strokes through the node centers (smooth quadratic/Catmull-Rom curve):
    1. Outer path border: `stroke="rgba(139, 94, 42, 0.28)" stroke-width="34" stroke-linecap="round" stroke-linejoin="round"`
    2. Warm sandy/cream road body: `stroke="#FFF6DC" stroke-width="26" stroke-linecap="round" stroke-linejoin="round"`
    3. Subtle center dashes: `stroke="#E7C98F" stroke-width="4" stroke-dasharray="10 12" stroke-linecap="round"`

### 2.4 Stepping-Stone Node States (`.road-node`)
All nodes are `<button>` elements positioned via `left: <xPct>%; top: <yPx>px; transform: translate(-50%, -50%); z-index: 5;`.
Minimum touch target: `68px × 68px` (current node: `76px × 76px`).

| State | Class | Visual Treatment | Behavior |
|---|---|---|---|
| **Completed** | `.road-node--done` | Bright meadow-green gradient (`#69DB7C` -> `#37B24D`), 3D lip `0 6px 0 #248234`, `4px solid #FFFDF7`, bold white level number (`22px`), floating golden star badge (`24px`, top-right `-6px`) | Tappable — replays that level |
| **Current / Newly Unlocked** | `.road-node--current` | `76px × 76px`, bright golden gradient (`#FFE066` -> `#FFB82E`), 3D lip `0 7px 0 #CC8400`, `4px solid #FFFDF7`, bold dark ink number (`25px`), animated pulsing golden halo (`::after` ring `roadCurrentPulse 1.6s infinite`) | Tappable — starts this level |
| **Upcoming / Locked** | `.road-node--locked` | Soft pastel frosted stone (`rgba(255, 253, 247, 0.72)`), 3D lip `0 5px 0 rgba(59, 35, 20, 0.14)`, `3px solid rgba(255,255,255,0.65)`, muted number (`rgba(59,35,20,0.42)`) + tiny subtle lock dot at bottom-right | Level 1 always unlocked; completing level `N` unlocks `N+1`. Tapping locked node plays a soft wobble + gentle tap sound (never harsh). |

- **Parent Zone Support:** In `#subStep` of `#parentModal`, alongside **Reset Progress**, include an **Unlock All Levels** button (`.tier`) so grown-ups can unlock all 104 levels across all 3 tracks on demand (and Reset Progress re-locks back to Level 1).

### 2.5 Omar Mascot on the Road (`.road-omar`)
- Positioned inside `.road-canvas` (`position: absolute; z-index: 12; pointer-events: none; transform: translate(-50%, -62%);`) rendering `window.renderOmarMascot(mood, 78)`.
- **Smart Side Placement:**
  - If `xPct(idx) <= 50`: place Omar to the **right** of the node (`omarXPct = Math.min(86, xPct(idx) + 18)`).
  - If `xPct(idx) > 50`: place Omar to the **left** of the node (`omarXPct = Math.max(14, xPct(idx) - 18)`).
- **Smooth Walk/Hop Animation After Level Completion:**
  - Track `pendingRoadAdvance = { track, fromIdx, toIdx }` when a level is completed and the user returns to `viewRoad`.
  - Mount `.road-omar` initially at `fromIdx` coordinates with `transition: none`.
  - Auto-center `toIdx` in `.road-scroll`.
  - After `160ms` (next animation frame), apply class `.road-omar--moving` and update `left`/`top` to `toIdx`:
    ```css
    .road-omar {
      position: absolute;
      z-index: 12;
      pointer-events: none;
      transform: translate(-50%, -62%);
      filter: drop-shadow(0 8px 12px rgba(28, 78, 120, 0.24));
    }
    .road-omar--moving {
      transition:
        left 0.75s cubic-bezier(0.34, 1.28, 0.64, 1),
        top 0.75s cubic-bezier(0.34, 1.28, 0.64, 1);
    }
    .road-omar--moving .omar-mascot {
      animation: omarRoadHop 0.75s ease-in-out;
    }
    @keyframes omarRoadHop {
      0%   { transform: translateY(0) scale(1) rotate(0deg); }
      25%  { transform: translateY(-18px) scale(1.06) rotate(-5deg); }
      50%  { transform: translateY(-3px) scale(0.97) rotate(3deg); }
      75%  { transform: translateY(-14px) scale(1.05) rotate(-3deg); }
      100% { transform: translateY(0) scale(1) rotate(0deg); }
    }
    ```
  - On arrival (`760ms`), fire a small `starBurstAt` on the new node and briefly show Omar in `"cheer"` mood.

---

## 3. New Drag-and-Drop to the Correct Spot Mode (`viewDragDrop`)

### 3.1 Theme & Layout Structure
- `document.body.dataset.view = "dragdrop"`, `document.body.dataset.theme = "dragdrop"` (uses the bright sky-blue + rolling green hills backdrop so colorful items and drop zones pop cleanly with high contrast).
- **Top HUD (`.dd-hud`):** `max-width: 680px; width: 100%; margin: 0 auto clamp(8px, 1.8vh, 16px); display: flex; align-items: center; justify-content: space-between; gap: 10px;`
  - Left: Back-to-Road button (`#ddRoadBtn`, `.icon-btn.icon-btn-road`, `min-width: 50px; min-height: 50px`).
  - Center: `.progress-dots` with 3 star pips (`starPipSVG`) + compact level badge (`#1`..`#36`).
  - Right: Replay/Shuffle button (`#ddReplayBtn`, `.icon-btn.icon-btn-refresh`, `min-width: 50px; min-height: 50px`).

### 3.2 Play Stage (`.dd-board`)
- Flex column centered in `.main-stage`, `max-width: 700px; width: 100%; margin: auto; gap: clamp(20px, 4vh, 38px);`.
- **Top Row — 3 Illustrated Target Spots (`.dd-targets-row`):**
  - `display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: clamp(10px, 2.6vw, 22px); width: 100%;`
  - Each `.dd-target`:
    - `min-height: clamp(122px, 23vh, 178px); padding: clamp(8px, 2vw, 14px); border-radius: 28px;`
    - `background: rgba(255, 253, 247, 0.88);`
    - `border: 4px dashed rgba(127, 82, 224, 0.48);`
    - `box-shadow: 0 7px 0 rgba(59, 35, 20, 0.12), inset 0 0 18px rgba(167, 123, 255, 0.14);`
    - Displays the destination SVG (`width: clamp(78px, 18vw, 118px); height: auto;`) centered cleanly with a subtle glowing drop-pad ring behind it.
- **Bottom Row — 3 Draggable Items (`.dd-items-row`):**
  - `display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: clamp(10px, 2.6vw, 22px); width: 100%;`
  - Each `.dd-item`:
    - `min-height: clamp(104px, 19vh, 150px); padding: clamp(8px, 2vw, 14px); border-radius: 28px;`
    - `background: #FFFDF7; border: 4px solid rgba(255, 255, 255, 0.95);`
    - `box-shadow: 0 8px 0 rgba(59, 35, 20, 0.15), 0 14px 22px rgba(24, 78, 120, 0.18);`
    - `cursor: grab; touch-action: none;`
    - Displays the draggable item SVG (`width: clamp(72px, 17vw, 108px); height: auto;`).
- **Strict Randomization:** Shuffle both `targets` and `items` every round using `window.LittleOmarDrag.shuffleAvoidRepeat`, guaranteeing strict derangement (`items[i].id !== targets[i].id` for all `i ∈ {0,1,2}`) so no item starts directly below its matching spot.

### 3.3 Interaction States & Forgiving Toddler Physics
Use `window.LittleOmarDrag.attachDrag` with `hitPadding: 36` AND full **tap-to-select + tap-target-to-place** support.

1. **`idle`:**
   - Unplaced `.dd-item` gently breathes (`@keyframes ddIdleFloat`, `3.2s ease-in-out infinite`, staggered `0s`, `0.35s`, `0.7s`).
   - After **3.5s** without interaction: add `.idle-nudge` (`idleNudge 1.15s infinite`) to the first unplaced `.dd-item` AND `.hint-glow` (soft golden pulsing glow) to its matching `.dd-target`.
2. **`selected` (tap-to-place):**
   - `.dd-item.selected`: `transform: scale(1.1) rotate(-3deg); border-color: #FFD43B; box-shadow: 0 0 0 5px rgba(255, 212, 59, 0.6), 0 12px 22px rgba(196, 128, 0, 0.24);`
3. **`dragging`:**
   - Floating ghost uses `.drag-ghost` (`transform: translate(-50%, -50%) scale(1.12); filter: drop-shadow(0 14px 20px rgba(0, 0, 0, 0.22));`).
   - Source `.dd-item.dragging-source`: `opacity: 0.25; transform: scale(0.92);`.
   - Hovered target `.dd-target.over`: `transform: scale(1.08); border-style: solid; border-color: #FFD43B; background: #FFFBEA; box-shadow: 0 0 0 6px rgba(255, 212, 59, 0.55), 0 0 26px rgba(255, 212, 59, 0.75);`.
4. **`success` (correct spot):**
   - Magnetic snap: `.dd-item.placed` transitions to a soft green completed token (`opacity: 0.35; pointer-events: none; transform: scale(0.82);` with green check badge).
   - Target `.dd-target.filled`: solid meadow-green border (`4px solid #51CF66`), sunlit cream-green fill (`#F2FCEB`), displays the placed item nestled cleanly over the target illustration with `@keyframes matchPop 0.44s cubic-bezier(0.34, 1.56, 0.64, 1)`.
   - Fire `starBurstAt(cx, cy)` + `LittleOmarSFX.success()` + fill next HUD star pip.
5. **`retry` (wrong spot):**
   - Wrong `.dd-target` gets `.wrong-wobble` (`0.48s`) + `LittleOmarSFX.wrong()` (gentle encouraging sound).
   - Matching **correct** `.dd-target` gets `.hint-wiggle` (`0.72s` soft golden wiggle) to guide the child without frustration.
6. **Level Complete Overlay (`.win-overlay`):**
   - When all 3 items are placed: mark level completed in `localStorage`, add stars, fire `LittleOmarSFX.levelUp()` + `launchConfetti()`.
   - Show `.win-overlay-card` containing:
     - Cheering Omar (`window.renderOmarMascot("cheer", 136)`).
     - Row of 2 chunky action buttons (`.win-actions`):
       - **Road Button (`.win-road-btn`, `.icon-btn.icon-btn-lg`):** map/road icon — returns to `viewRoad` and triggers Omar's hop animation to the newly unlocked level!
       - **Next Level Button (`.big-next-btn`):** huge bouncy golden `▶` CTA — jumps straight to `levelIdx + 1`.
   - *(Apply the same `.win-actions` with Road + Next buttons to Shadow and Puzzle completion overlays for unified navigation!)*

---

## 4. Subtle Ramadan Background Touches (`.ramadan-decor`)

Place a single `.ramadan-decor` wrapper inside `.scene-bg` (`position: absolute; inset: 0; pointer-events: none; overflow: hidden;`) so it sits behind all UI (`z-index: 0`) and never competes with foreground cards or silhouettes.

### 4.1 Elements & Exact Placement
1. **Faint Crescent Moon (`.ramadan-crescent`):**
   - Position: `top: clamp(10px, 2.4vh, 26px); left: clamp(12px, 4vw, 44px); width: clamp(38px, 6vw, 54px);`
   - Palette: soft warm cream-gold `#FFF7CC` with subtle halo `#FFE885`.
   - Opacity: `0.36` on Home/Road/Puzzles/DragDrop; `0.22` in Shadow meadow (`body[data-theme="shadow"]`).
   - Motion: gentle breathing sway (`ramadanFloat 8s ease-in-out infinite`, `±3px` Y, `±2deg`).
2. **Delicate Hanging Lanterns / Fanous (`.ramadan-lantern`):**
   - 2 small delicate golden-cream SVG lanterns hanging by a thin `1.5px` cord from the top edge (`top: 0`):
     - `.ramadan-lantern--left`: `left: clamp(58px, 11vw, 128px); width: clamp(22px, 3.6vw, 32px);` (cord height ~28px)
     - `.ramadan-lantern--right`: `right: clamp(96px, 17vw, 196px); width: clamp(20px, 3.2vw, 28px);` (cord height ~20px, clear of `.sky-sun` on the far right)
   - Opacity: `0.28` on desktop, `0.20` on mobile (`< 640px`), `0.18` in Shadow meadow.
   - Motion: `transform-origin: top center; animation: lanternSway 7s ease-in-out infinite;` (`-2.5deg` to `+2.5deg`, staggered delay `1.4s`).
3. **Faint Twinkling Stars (`.ramadan-star`):**
   - 5 tiny 4-point sparkle stars (`10px–16px`, fill `#FFF9DB`) scattered across the upper 30% of the sky (`left: 20%, 38%, 56%, 72%, 86%`; `top: 6%–24%`).
   - Opacity animates gently between `0.14` and `0.42` (`@keyframes starTwinkle 4.2s ease-in-out infinite`, staggered delays).

### 4.2 Reduced Motion Compliance
Add `.road-omar--moving .omar-mascot`, `.road-node--current::after`, `.dd-item`, `.ramadan-crescent`, `.ramadan-lantern`, and `.ramadan-star` to the existing `@media (prefers-reduced-motion: reduce)` block in `styles.css`.
