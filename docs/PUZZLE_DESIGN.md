# Little Omar — Islamic Picture-Tile Jigsaw Puzzles (`docs/PUZZLE_DESIGN.md`)

> **Inspired by Reference Image 3 (The Meadow Cow Polyomino Puzzle):** 4 chunky, rounded wooden-edge polyomino pieces snap onto a soft 4×4 recessed board to reveal one warm, complete illustration.
> **Audience:** Ages 2–5 (bilingual EN + AR RTL) · **Cost:** 100% Free Sadaqah Jariyah · **Art:** 100% original inline SVG (no external bitmaps, no emojis in game art).

---

## 1. Visual & Tactile Language

- **Board:** A centered rounded square (`border-radius: 24px`) filled with a **4×4 grid** of 16 soft recessed rounded cells (`gap: 4px`, subtle inner cream/taupe tone `#E3D7C3` on cream backdrop, fading away smoothly on completion).
- **Pieces (4 chunky tetrominoes):**
  - Rendered using a **single cohesive SVG scene (`viewBox="0 0 400 400"`)** masked by an exact **SVG `<clipPath>`** per piece (`4 × 4` cell coordinates mapped to `100×100` units each, rounded outer corners `rx=18`).
  - **Wooden-block side edge:** Each piece renders a subtle offset darker base layer (`+6px` Y bevel, `#4E3422` / `#5D3E28`) and a crisp hairline highlight edge along its top, echoing the tactile chunky wooden pieces in Reference Image 3.
  - **Strict Islamic Art Rule:** **ZERO faces** on any inanimate object, building, mosque, dome, minaret, lantern, moon, sun, cloud, date, bowl, tree, or prayer mat. Gentle friendly eyes & smiles appear **only** on animals (**cow, bird, camel**).
  - **No countdown timer:** Unlike the reference screenshot's `5:00`, Little Omar puzzles are calm and pressure-free — show a gentle **`0/4` star-pip pill** + **Reset / Shuffle** icon button + **Back/Home** nav.

---

## 2. The 6 Islamic-Themed Puzzle Scenes

Every puzzle uses a **4×4 grid** (rows `0..3`, cols `0..3`) partitioned into **4 connected 4-cell tetrominoes (`A, B, C, D`)** — mathematically verified for **16/16 cells, zero gaps, zero overlaps**.

### P1 — Kind Meadow Cow (*Alhamdulillah*)
- **Arabic Title:** بقرة المرج الطيبة
- **Islamic Value:** Gratitude (*Alhamdulillah*) for Allah's creation & wholesome milk. Honors Reference Image 3 directly!
- **Completion Line (EN / AR):** *"Alhamdulillah for Allah's gifts!"* / *«الحمد لله على نعم الله!»*
- **SVG Composition (`400×400`):** Sunlit sky & soft clouds, rolling sage-green meadow hills, warm wooden barn corner, 2–3 friendly spotted cows (gentle warm eyes, pink muzzle, tiny grass blades, udder), orange/yellow/white wildflowers. Zero faces on sun/clouds/flowers.
- **Palette:** Sky `#BDE6F2`, Meadow `#7BB35E`, Deep Grass `#588D44`, Barn `#C8643C`, Cow `#FFFDF7` / `#3B2314`, Flowers `#F2C14E` / `#F07156`.
- **4×4 Polyomino Layout (`Z + T + T + L`):**
  ```text
  A B B B
  A A B C
  D A C C
  D D D C
  ```
  - `A`: `(0,0),(1,0),(1,1),(2,1)`
  - `B`: `(0,1),(0,2),(0,3),(1,2)` *(classic Image 3 T-shape!)*
  - `C`: `(1,3),(2,2),(2,3),(3,3)`
  - `D`: `(2,0),(3,0),(3,1),(3,2)`

### P2 — Masjid & Crescent Dawn
- **Arabic Title:** المسجد والهلال عند الفجر
- **Islamic Value:** Peace, dawn prayer (*Fajr*), and love for the masjid.
- **Completion Line (EN / AR):** *"Peaceful dawn at the masjid!"* / *«فجرٌ هادئ في المسجد!»*
- **SVG Composition (`400×400`):** Soft dawn peach-to-teal sky gradient, golden crescent moon & tiny 4-point stars, warm cream masjid walls, rounded teal dome with golden finial, slender minaret, welcoming arched doorway, palm fronds framing the courtyard. **Zero faces** on moon, sky, or masjid.
- **Palette:** Dawn Sky `#FDE3C2 → #9BD6DC`, Dome `#2FA8A0`, Gold Finial/Crescent `#F2C14E`, Walls `#FFF6E3`, Door `#8B5A3C`, Courtyard `#E5CFAF`.
- **4×4 Polyomino Layout (`O + L + J + O`):**
  ```text
  A A B B
  A A B C
  D D B C
  D D C C
  ```
  - `A`: `(0,0),(0,1),(1,0),(1,1)`
  - `B`: `(0,2),(0,3),(1,2),(2,2)`
  - `C`: `(1,3),(2,3),(3,2),(3,3)`
  - `D`: `(2,0),(2,1),(3,0),(3,1)`

### P3 — Sharing Dates Basket
- **Arabic Title:** سلّة التمر والمشاركة
- **Islamic Value:** Generosity & sharing (*Sadaqah*), directly echoing **Little Lights Book 1**!
- **Completion Line (EN / AR):** *"Sharing dates makes hearts happy!"* / *«مشاركة التمر تُسعد القلوب!»*
- **SVG Composition (`400×400`):** Warm woven ceramic/straw bowl on a sunlit terracotta table mat, **3 glossy sweet dates** (amber-brown with subtle sheen highlights, NO faces!), crisp arching green palm leaf beside the bowl, soft cream tea glass, delicate geometric border accents.
- **Palette:** Backdrop `#FFF0D1`, Table `#E7C8A0`, Bowl `#C8643C`, Dates `#6B3418` / `#9A5228`, Palm `#5F995B`, Accent `#F2C14E`.
- **4×4 Polyomino Layout (`T + L + Z + T`):**
  ```text
  A B B B
  A A C B
  A D C C
  D D D C
  ```
  - `A`: `(0,0),(1,0),(1,1),(2,0)`
  - `B`: `(0,1),(0,2),(0,3),(1,3)`
  - `C`: `(1,2),(2,2),(2,3),(3,3)`
  - `D`: `(2,1),(3,0),(3,1),(3,2)`

### P4 — Olive Tree & Helpful Bird (*Amanah*)
- **Arabic Title:** شجرة الزيتون والطائر اللطيف
- **Islamic Value:** Caring for nature & living things (*Amanah*).
- **Completion Line (EN / AR):** *"We care for Allah's green earth!"* / *«نحافظ على أرض الله الخضراء!»*
- **SVG Composition (`400×400`):** Pale sunlit morning sky, rounded sage-green olive tree with textured trunk, clusters of dark-olive & purple-green olives, grassy hill, and a cheerful little songbird (warm eye, tiny wing & beak) perched on a branch carrying a small green leaf. **Zero faces** on sun, tree, or olives.
- **Palette:** Sky `#D6F0F5`, Trunk `#7C5338`, Olive Canopy `#6F9E65` / `#88B87E`, Olives `#4A5D2E`, Bird `#F07156` / `#F2C14E`, Hill `#A8D197`.
- **4×4 Polyomino Layout (`L + Z + S + J`):**
  ```text
  A A A B
  A C B B
  C C B D
  C D D D
  ```
  - `A`: `(0,0),(0,1),(0,2),(1,0)`
  - `B`: `(0,3),(1,2),(1,3),(2,2)`
  - `C`: `(1,1),(2,0),(2,1),(3,0)`
  - `D`: `(2,3),(3,1),(3,2),(3,3)`

### P5 — Desert Oasis & Friendly Camel
- **Arabic Title:** الواحة والجمل الصبور
- **Islamic Value:** Wonder at Allah's creation, patience (*Sabr*), and kindness to animals.
- **Completion Line (EN / AR):** *"SubhanAllah, what a wondrous world!"* / *«سبحان الله، ما أجمل خلق الله!»*
- **SVG Composition (`400×400`):** Warm golden desert dunes, cool teal oasis pool with subtle water ripples, two swaying date palm trees, and a cute chunky friendly camel (soft warm eyes, gentle smile, single hump, sturdy legs) resting beside the water under a soft sunlit sky. **Zero faces** on sun or palms.
- **Palette:** Sky `#FFEBC2`, Dunes `#E6B97A` / `#D49E5A`, Oasis `#2FA8A0`, Palms `#5F995B`, Camel `#C98A4E` / `#9E6530`.
- **4×4 Polyomino Layout (`4-T Interlocking Pinwheel`):**
  ```text
  A A A B
  C A B B
  C C D B
  C D D D
  ```
  - `A`: `(0,0),(0,1),(0,2),(1,1)`
  - `B`: `(0,3),(1,2),(1,3),(2,3)`
  - `C`: `(1,0),(2,0),(2,1),(3,0)`
  - `D`: `(2,2),(3,1),(3,2),(3,3)`

### P6 — Ramadan Lanterns & Starry Sky
- **Arabic Title:** فوانيس رمضان والسماء المرصّعة
- **Islamic Value:** Joy of Ramadan, gratitude, and warmth of family nights.
- **Completion Line (EN / AR):** *"Ramadan joy shines bright!"* / *«فرحة رمضان تضيء الليل!»*
- **SVG Composition (`400×400`):** Deep cozy twilight indigo sky, glowing golden crescent moon, twinkling 4-point & 8-point stars, festive hanging garlands, **3 ornate warm-glowing fanoos lanterns** (amber glass, arched dome tops, zero faces!) suspended at playful heights above a gentle silhouetted roof line.
- **Palette:** Night Sky `#2E3E68 → #4B5F8F`, Glow `#FFE8A3`, Lantern Gold `#F2C14E` / `#C89322`, Teal Accent `#2FA8A0`, Coral Accent `#F07156`.
- **4×4 Polyomino Layout (`J + L + L + J`):**
  ```text
  A A B B
  C A B D
  C A B D
  C C D D
  ```
  - `A`: `(0,0),(0,1),(1,1),(2,1)`
  - `B`: `(0,2),(0,3),(1,2),(2,2)`
  - `C`: `(1,0),(2,0),(3,0),(3,1)`
  - `D`: `(1,3),(2,3),(3,2),(3,3)`

---

## 3. Interaction & Game Feel (Ages 2–5)

1. **Zero-rotation simplicity:** Pieces are pre-oriented correctly — **no rotating required** for toddlers!
2. **Dual input (Drag + Tap-to-Place):**
   - **Drag:** Pointer-down lifts the piece (`scale(1.06)`, elevated shadow), dragging smoothly over the 4×4 grid.
   - **Tap-to-Place:** Tapping a piece selects it with a soft saffron halo; tapping its matching spot (or anywhere inside its footprint on the grid) smoothly flies and snaps it in!
3. **Soft magnetic snap:**
   - When the piece's center comes within **~0.6 cell width** of its true home slot, show a subtle **dashed warm cream ghost outline** of the piece shape on the grid.
   - On release inside the snap threshold: **snap cleanly** into exact `(row, col)` coordinates, play `sfx.correct()` (gentle wooden click + bright chime), trigger a mini star burst, and fill 1 star pip (`1/4`…`4/4`).
4. **Warm encouraging wrong drop:**
   - On wrong drop (released outside its home slot): **no harsh buzzer, no red flash!**
   - Play `sfx.wrong()` (gentle soft bop), Omar shows `encourage` expression, piece gently **slides back to tray**, toast says **`"Let's try this one!"`** / **`«لنجرّب هذا المكان!»`**.
   - After **2 misses** on the same piece (or idle for **4s**), pulse a soft `hint-halo` over that piece's home cells on the grid so a 2-year-old always succeeds happily.
5. **Celebratory reveal on completion (4/4):**
   - Seam lines & recessed cell borders fade out smoothly (`0.35s`), revealing the **seamless full `400×400` illustration** with a gentle shimmer/pop (`scale(1 → 1.03 → 1)`).
   - Omar cheers (`cheer` pose), clipped confetti falls, `+2` stars awarded **once per puzzle ID** (stored under `little_omar_starred_puzzles_v1` so replays celebrate warmly without star farming!).
   - Display bilingual completion message + big **Next Puzzle** button (`>=64px` touch target) + **Replay** icon button.

---

## 4. Layout & Navigation Integration

- **Tray layout:** On `390×844` mobile, keep the **4×4 board ~300×300px** centered, with the 4 draggable polyomino pieces arranged cleanly in a **2×2 compact tray** right below the board (or 2 left / 2 right flanks on `1440×900` desktop) so the entire puzzle + header + floating bottom pill nav + Arabic footer fits comfortably on **one screen (`overflow-x: hidden`)**.
- **Puzzle selector bar:** Compact 6-pill scene switcher (`P1`–`P6` mini-icons with checkmark badges when solved) directly above the board.
- **Staging:** Add `puzzle_art.js` and `puzzle_game.js` to `index.html` and stage both in `.github/workflows/build-and-publish-android.yml` (`www/` copy step).

---

## 5. Review of Existing Sorting & Level Titles (`tasks_100.js`)

Checked all 10 levels (100 tasks). Key preservation rules **verified intact**:
- **Level 5 (`Kitchen Helpers`)**: Food scraps fix is clean & exact — `Dry Leaf`, `Apple Core`, `Eggshell`, `Orange Peel`, `Banana Peel` all map to `Compost Bin` / `سلة السماد`. **Keep as-is.**
- **Level 1 (`Tidy Bookshelf`)**: **NO Quran in the toy tray** — only `Story Book`, `Nature Book`, `Color Book`, `ABC Book`, `Notebook` vs `Toy Car`, `Block`, `Teddy`, `Ball`, `Yo-Yo`. **Keep as-is.**
- **Level 9 (`Mosque & Prayer Ready`)**: `"Read Quran"` / `"قراءة القرآن"` is placed respectfully in `"Ready for Salah"`. **Keep zero faces** on prayer mat, Quran, and mosque.

**Optional lightweight wording tweaks (safe, no ID or target changes):**
| Level | Current EN / AR | Proposed EN / AR | Rationale |
|---|---|---|---|
| L1 | `Tidy Bookshelf` / `رف الكتب` | `Tidy Our Books` / `نرتّب كتبنا` | Warmer, inclusive "we" tone for toddlers |
| L2 | `Clean After Play` / `الترتيب بعد اللعب` | `Tidy After Play` / `نرتّب بعد اللعب` | Matches L1 parallel phrasing |
| L3 zone `laundry` | `Wait & Fix` / `انتظر وأصلح` | `Wait & Fix` / `نهدأ ونصلح` | Softer Arabic phrasing ("calm down & fix") |
| L8 | `Bedroom Night Routine` / `روتين النوم` | `Cozy Bedtime Du'a` / `روتين النوم والدعاء` | Highlights existing Du'a task warmly |
| L9 | `Mosque & Prayer Ready` / `الاستعداد للصلاة` | `Mosque & Prayer Ready` / `الاستعداد للمسجد والصلاة` | Aligns AR label with EN |
| L10 | `Little Omar Champion` / `بطل عمر الصغير` | *(keep)* | Great finale; `Share Dates` echoes P3 & Book 1 |
