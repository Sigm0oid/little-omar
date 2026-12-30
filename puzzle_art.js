// Islamic Picture-Tile Jigsaw Puzzle Art & 4x4 Polyomino Definitions for Little Omar.
// 6 original flat/soft-cut SVG scenes (400x400 viewBox).
// Zero faces on inanimate objects (mosque, dates, trees, lanterns); faces ONLY on animals.
(function () {
  function starPath(cx, cy, r, ir) {
    const pts = [];
    for (let i = 0; i < 10; i++) {
      const ang = -Math.PI / 2 + (i * Math.PI) / 5;
      const rad = i % 2 === 0 ? r : ir;
      pts.push(`${(cx + Math.cos(ang) * rad).toFixed(1)},${(cy + Math.sin(ang) * rad).toFixed(1)}`);
    }
    return `M${pts.join("L")}Z`;
  }

  function daisy(cx, cy, r = 9, petal = "#FFFDF7", center = "#F2C14E") {
    let petals = "";
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      petals += `<circle cx="${(cx + Math.cos(a) * r * 0.65).toFixed(1)}" cy="${(cy + Math.sin(a) * r * 0.65).toFixed(1)}" r="${(r * 0.45).toFixed(1)}" fill="${petal}"/>`;
    }
    return `<g>${petals}<circle cx="${cx}" cy="${cy}" r="${(r * 0.42).toFixed(1)}" fill="${center}"/></g>`;
  }

  function cloud(cx, cy, s = 1, fill = "#FFFFFF") {
    return `<g transform="translate(${cx},${cy}) scale(${s})" fill="${fill}" opacity="0.92">
      <circle cx="-22" cy="4" r="16"/>
      <circle cx="0" cy="-6" r="22"/>
      <circle cx="24" cy="4" r="17"/>
      <rect x="-24" y="2" width="48" height="18" rx="9"/>
    </g>`;
  }

  function palmTree(x, baseY, scale = 1, flip = 1) {
    const f = flip < 0 ? `scale(-1,1)` : "";
    return `<g transform="translate(${x},${baseY}) scale(${scale}) ${f}">
      <path d="M-9,0 Q-2,-48 10,-94 L22,-92 Q12,-44 9,0 Z" fill="#9A6842"/>
      <path d="M-6,-18 Q4,-22 10,-16 M-3,-38 Q7,-42 13,-36 M1,-58 Q11,-62 17,-56 M5,-76 Q14,-79 19,-74" stroke="#7B5030" stroke-width="3" stroke-linecap="round" fill="none"/>
      <g transform="translate(16,-94)">
        <path d="M0,0 Q-28,-22 -52,-2 Q-28,-4 0,6 Z" fill="#4D9152"/>
        <path d="M0,0 Q-16,-34 10,-46 Q4,-18 4,4 Z" fill="#63A962"/>
        <path d="M0,0 Q28,-32 54,-12 Q26,-6 4,6 Z" fill="#529A56"/>
        <path d="M0,0 Q34,-6 52,18 Q24,10 2,8 Z" fill="#3E7C44"/>
        <path d="M0,0 Q-32,-2 -44,24 Q-18,12 0,6 Z" fill="#3E7C44"/>
        <circle cx="-4" cy="10" r="6" fill="#6B3A1E"/>
        <circle cx="5" cy="13" r="5.5" fill="#7B4524"/>
      </g>
    </g>`;
  }

  // 6 verified 4x4 polyomino partitions from docs/PUZZLE_DESIGN.md
  // Each partition: 4 connected 4-cell tetrominoes, 16/16 cells, 0 gaps, 0 overlaps.
  // Coordinates are [col, row] (x, y) in 0..3.
  const PARTITIONS = {
    P1: [
      [[0, 0], [0, 1], [1, 1], [1, 2]],
      [[1, 0], [2, 0], [3, 0], [2, 1]],
      [[3, 1], [2, 2], [3, 2], [3, 3]],
      [[0, 2], [0, 3], [1, 3], [2, 3]]
    ],
    P2: [
      [[0, 0], [1, 0], [0, 1], [1, 1]],
      [[2, 0], [3, 0], [2, 1], [2, 2]],
      [[3, 1], [3, 2], [2, 3], [3, 3]],
      [[0, 2], [1, 2], [0, 3], [1, 3]]
    ],
    P3: [
      [[0, 0], [0, 1], [1, 1], [0, 2]],
      [[1, 0], [2, 0], [3, 0], [3, 1]],
      [[2, 1], [2, 2], [3, 2], [3, 3]],
      [[1, 2], [0, 3], [1, 3], [2, 3]]
    ],
    P4: [
      [[0, 0], [1, 0], [2, 0], [0, 1]],
      [[3, 0], [2, 1], [3, 1], [2, 2]],
      [[1, 1], [0, 2], [1, 2], [0, 3]],
      [[3, 2], [1, 3], [2, 3], [3, 3]]
    ],
    P5: [
      [[0, 0], [1, 0], [2, 0], [1, 1]],
      [[3, 0], [2, 1], [3, 1], [3, 2]],
      [[0, 1], [0, 2], [1, 2], [0, 3]],
      [[2, 2], [1, 3], [2, 3], [3, 3]]
    ],
    P6: [
      [[0, 0], [1, 0], [1, 1], [1, 2]],
      [[2, 0], [3, 0], [2, 1], [2, 2]],
      [[0, 1], [0, 2], [0, 3], [1, 3]],
      [[3, 1], [3, 2], [2, 3], [3, 3]]
    ]
  };

  function pieceRectsSVG(cells, cellSize = 100, pad = 2, rx = 18) {
    return cells.map(([cx, cy]) => {
      const x = cx * cellSize + pad;
      const y = cy * cellSize + pad;
      const w = cellSize - pad * 2;
      const h = cellSize - pad * 2;
      return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}"/>`;
    }).join("");
  }

  // Generates a single crisp merged outline path for a polyomino (no internal seams)
  function pieceClipSVG(cells, cellSize = 100) {
    const rects = cells.map(([cx, cy]) =>
      `<rect x="${cx * cellSize}" y="${cy * cellSize}" width="${cellSize}" height="${cellSize}" rx="10"/>`
    ).join("");
    const fills = [];
    const set = new Set(cells.map(([x, y]) => `${x},${y}`));
    cells.forEach(([cx, cy]) => {
      if (set.has(`${cx + 1},${cy}`)) {
        fills.push(`<rect x="${(cx + 1) * cellSize - 14}" y="${cy * cellSize}" width="28" height="${cellSize}"/>`);
      }
      if (set.has(`${cx},${cy + 1}`)) {
        fills.push(`<rect x="${cx * cellSize}" y="${(cy + 1) * cellSize - 14}" width="${cellSize}" height="28"/>`);
      }
    });
    return rects + fills.join("");
  }

  function pieceBounds(cells, cellSize = 100) {
    let minX = 4, maxX = -1, minY = 4, maxY = -1;
    cells.forEach(([x, y]) => {
      if (x < minX) minX = x;
      if (x > maxX) maxX = x;
      if (y < minY) minY = y;
      if (y > maxY) maxY = y;
    });
    return {
      minX, maxX, minY, maxY,
      x: minX * cellSize,
      y: minY * cellSize,
      w: (maxX - minX + 1) * cellSize,
      h: (maxY - minY + 1) * cellSize
    };
  }

  function sceneCow() {
    return `
      <!-- Sky -->
      <rect width="400" height="400" fill="#A9DEF9"/>
      <rect y="0" width="400" height="220" fill="#C4ECFC"/>
      <circle cx="332" cy="68" r="36" fill="#FFE08A"/>
      <circle cx="332" cy="68" r="28" fill="#F2C14E"/>
      ${cloud(92, 66, 0.9)}
      ${cloud(236, 92, 0.72)}
      <!-- Rolling meadow hills -->
      <path d="M-20,248 Q100,192 220,236 T420,224 L420,420 L-20,420 Z" fill="#8CC97E"/>
      <path d="M-20,282 Q130,244 270,278 T420,264 L420,420 L-20,420 Z" fill="#6FB365"/>
      <path d="M-20,328 Q160,304 420,330 L420,420 L-20,420 Z" fill="#5A9D54"/>
      <!-- Wooden fence -->
      <g fill="#D7A876">
        <rect x="0" y="218" width="400" height="10" rx="4"/>
        <rect x="0" y="242" width="400" height="10" rx="4"/>
        <rect x="18" y="204" width="14" height="58" rx="4"/>
        <rect x="86" y="204" width="14" height="58" rx="4"/>
        <rect x="300" y="204" width="14" height="58" rx="4"/>
        <rect x="366" y="204" width="14" height="58" rx="4"/>
      </g>
      <!-- Friendly Cow shadow -->
      <ellipse cx="204" cy="336" rx="108" ry="18" fill="rgba(35,65,30,0.22)"/>
      <!-- Milk pail -->
      <g transform="translate(306,276)">
        <ellipse cx="26" cy="54" rx="22" ry="7" fill="rgba(35,65,30,0.2)"/>
        <path d="M6,16 L46,16 L40,54 L12,54 Z" fill="#7FB8CC"/>
        <ellipse cx="26" cy="16" rx="20" ry="6" fill="#FFFFFF"/>
        <path d="M6,16 Q26,-8 46,16" fill="none" stroke="#538EA3" stroke-width="4" stroke-linecap="round"/>
      </g>
      <!-- Cow legs -->
      <g fill="#FFF8EE">
        <rect x="128" y="268" width="24" height="62" rx="10"/>
        <rect x="166" y="272" width="22" height="58" rx="10"/>
        <rect x="228" y="272" width="22" height="58" rx="10"/>
        <rect x="260" y="268" width="24" height="62" rx="10"/>
      </g>
      <g fill="#5C4033">
        <rect x="128" y="318" width="24" height="14" rx="6"/>
        <rect x="166" y="318" width="22" height="14" rx="6"/>
        <rect x="228" y="318" width="22" height="14" rx="6"/>
        <rect x="260" y="318" width="24" height="14" rx="6"/>
      </g>
      <!-- Cow body -->
      <ellipse cx="206" cy="236" rx="92" ry="58" fill="#FFF8EE"/>
      <!-- Brown spots -->
      <path d="M180,188 Q216,178 232,208 Q224,234 196,226 Q172,216 180,188 Z" fill="#7B5038"/>
      <ellipse cx="256" cy="242" rx="28" ry="20" fill="#7B5038"/>
      <circle cx="144" cy="252" r="16" fill="#7B5038"/>
      <!-- Tail -->
      <path d="M294,218 Q322,232 316,274" fill="none" stroke="#FFF8EE" stroke-width="10" stroke-linecap="round"/>
      <ellipse cx="316" cy="278" rx="10" ry="13" fill="#7B5038"/>
      <!-- Cow head -->
      <g transform="translate(124,186)">
        <!-- Ears -->
        <ellipse cx="-44" cy="-24" rx="20" ry="11" transform="rotate(-24 -44 -24)" fill="#FFF8EE"/>
        <ellipse cx="-44" cy="-24" rx="12" ry="6" transform="rotate(-24 -44 -24)" fill="#F7B7B0"/>
        <ellipse cx="44" cy="-24" rx="20" ry="11" transform="rotate(24 44 -24)" fill="#FFF8EE"/>
        <ellipse cx="44" cy="-24" rx="12" ry="6" transform="rotate(24 44 -24)" fill="#F7B7B0"/>
        <!-- Little horns -->
        <path d="M-26,-38 Q-32,-56 -16,-50" fill="#E8C99B"/>
        <path d="M26,-38 Q32,-56 16,-50" fill="#E8C99B"/>
        <!-- Head shape -->
        <ellipse cx="0" cy="0" rx="48" ry="44" fill="#FFF8EE"/>
        <!-- Spot on forehead -->
        <ellipse cx="-18" cy="-22" rx="20" ry="15" fill="#7B5038"/>
        <!-- Bell collar -->
        <path d="M-28,42 Q0,54 28,42" fill="none" stroke="#F07156" stroke-width="9" stroke-linecap="round"/>
        <circle cx="0" cy="52" r="10" fill="#F2C14E"/>
        <circle cx="0" cy="54" r="3" fill="#B57E1A"/>
        <!-- Big expressive eyes -->
        <circle cx="-17" cy="-6" r="10.5" fill="#FFFFFF"/>
        <circle cx="17" cy="-6" r="10.5" fill="#FFFFFF"/>
        <circle cx="-16" cy="-5" r="7" fill="#3B2314"/>
        <circle cx="16" cy="-5" r="7" fill="#3B2314"/>
        <circle cx="-18.5" cy="-8" r="2.6" fill="#FFFFFF"/>
        <circle cx="13.5" cy="-8" r="2.6" fill="#FFFFFF"/>
        <!-- Rosy cheeks -->
        <ellipse cx="-30" cy="8" rx="8" ry="5" fill="#F4978E" opacity="0.6"/>
        <ellipse cx="30" cy="8" rx="8" ry="5" fill="#F4978E" opacity="0.6"/>
        <!-- Warm snout -->
        <ellipse cx="0" cy="18" rx="30" ry="19" fill="#FAD2C8"/>
        <ellipse cx="-10" cy="16" rx="4" ry="5.5" fill="#A66B60"/>
        <ellipse cx="10" cy="16" rx="4" ry="5.5" fill="#A66B60"/>
        <path d="M-12,26 Q0,34 12,26" fill="none" stroke="#9A5B50" stroke-width="3.2" stroke-linecap="round"/>
      </g>
      <!-- Flowers -->
      ${daisy(56, 326, 11)}
      ${daisy(96, 356, 9, "#FFE8A3", "#F07156")}
      ${daisy(234, 362, 10)}
      ${daisy(354, 344, 12)}
    `;
  }

  function sceneMasjid() {
    return `
      <!-- Dawn sky -->
      <rect width="400" height="400" fill="#FDE4B8"/>
      <rect y="0" width="400" height="190" fill="#BFE6F2" opacity="0.82"/>
      <ellipse cx="200" cy="216" rx="180" ry="90" fill="#FFE8A3" opacity="0.72"/>
      <!-- Crescent moon & stars -->
      <g transform="translate(88,68)">
        <circle cx="0" cy="0" r="28" fill="#F2C14E"/>
        <circle cx="11" cy="-8" r="24" fill="#CBEAF2"/>
      </g>
      <path d="${starPath(146, 46, 8, 3.5)}" fill="#FFFDF7"/>
      <path d="${starPath(318, 62, 9, 4)}" fill="#FFFDF7"/>
      <path d="${starPath(286, 106, 6, 2.8)}" fill="#F2C14E"/>
      ${cloud(310, 128, 0.72, "#FFF8EE")}
      <!-- Courtyard hills -->
      <path d="M-20,300 Q120,276 260,296 T420,288 L420,420 L-20,420 Z" fill="#88B87E"/>
      <rect y="330" width="400" height="70" fill="#EED9B7"/>
      <path d="M168,330 L232,330 L264,400 L136,400 Z" fill="#F6E9D2"/>
      <!-- Twin Minarets -->
      <g>
        <rect x="64" y="128" width="38" height="206" rx="6" fill="#FAF2E4"/>
        <rect x="58" y="196" width="50" height="12" rx="4" fill="#2FA8A0"/>
        <path d="M64,128 Q83,84 102,128 Z" fill="#2FA8A0"/>
        <rect x="81" y="74" width="4" height="14" rx="2" fill="#C89322"/>
        <circle cx="83" cy="70" r="5" fill="#F2C14E"/>
        <rect x="76" y="148" width="14" height="22" rx="7" fill="#3B6E6B"/>
      </g>
      <g>
        <rect x="298" y="128" width="38" height="206" rx="6" fill="#FAF2E4"/>
        <rect x="292" y="196" width="50" height="12" rx="4" fill="#2FA8A0"/>
        <path d="M298,128 Q317,84 336,128 Z" fill="#2FA8A0"/>
        <rect x="315" y="74" width="4" height="14" rx="2" fill="#C89322"/>
        <circle cx="317" cy="70" r="5" fill="#F2C14E"/>
        <rect x="310" y="148" width="14" height="22" rx="7" fill="#3B6E6B"/>
      </g>
      <!-- Central Dome -->
      <path d="M126,216 Q126,118 200,118 Q274,118 274,216 Z" fill="#2FA8A0"/>
      <path d="M148,216 Q152,138 192,128 Q166,158 164,216 Z" fill="#52C5BD" opacity="0.5"/>
      <rect x="197" y="84" width="6" height="36" rx="3" fill="#C89322"/>
      <circle cx="200" cy="80" r="10" fill="#F2C14E"/>
      <circle cx="204" cy="76" r="8" fill="#CBEAF2"/>
      <!-- Main Masjid Hall -->
      <rect x="102" y="212" width="196" height="122" rx="10" fill="#FFF8EE"/>
      <rect x="102" y="206" width="196" height="14" rx="6" fill="#F2C14E"/>
      <!-- Arched Doorway -->
      <path d="M168,334 L168,268 Q200,234 232,268 L232,334 Z" fill="#1F7F78"/>
      <path d="M178,334 L178,274 Q200,248 222,274 L222,334 Z" fill="#F2C14E" opacity="0.35"/>
      <!-- Side Arched Windows -->
      <path d="M120,294 L120,264 Q134,248 148,264 L148,294 Z" fill="#5FA8D3"/>
      <path d="M252,294 L252,264 Q266,248 280,264 L280,294 Z" fill="#5FA8D3"/>
      <!-- Soft Bushes -->
      <g fill="#5F995B">
        <circle cx="48" cy="336" r="24"/><circle cx="76" cy="340" r="20"/>
        <circle cx="326" cy="340" r="20"/><circle cx="354" cy="336" r="24"/>
      </g>
      <circle cx="42" cy="326" r="5" fill="#F07156"/>
      <circle cx="348" cy="324" r="5" fill="#F2C14E"/>
    `;
  }

  function sceneDates() {
    return `
      <!-- Warm sunlit kitchen backdrop -->
      <rect width="400" height="400" fill="#FCD8BA"/>
      <circle cx="200" cy="180" r="146" fill="#FFF3DC" opacity="0.65"/>
      <!-- Decorative table mat -->
      <rect y="280" width="400" height="120" fill="#E8C29B"/>
      <rect x="34" y="294" width="332" height="72" rx="22" fill="#2FA8A0"/>
      <rect x="48" y="304" width="304" height="52" rx="16" fill="#46BBB3"/>
      <!-- Diamond pattern on mat (no faces) -->
      <g fill="#F2C14E" opacity="0.85">
        <polygon points="100,318 112,330 100,342 88,330"/>
        <polygon points="200,318 212,330 200,342 188,330"/>
        <polygon points="300,318 312,330 300,342 288,330"/>
      </g>
      <!-- Palm leaf sprigs behind bowl -->
      <g transform="translate(86,196) rotate(-26)">
        <path d="M0,0 Q-26,-56 12,-106 Q34,-48 16,4 Z" fill="#5F995B"/>
        <path d="M8,0 Q6,-50 12,-100" stroke="#8CC97E" stroke-width="4" fill="none"/>
      </g>
      <g transform="translate(312,196) rotate(26)">
        <path d="M0,0 Q-16,-48 -12,-106 Q26,-56 16,4 Z" fill="#5F995B"/>
        <path d="M6,0 Q4,-50 -8,-100" stroke="#8CC97E" stroke-width="4" fill="none"/>
      </g>
      <!-- Glass of fresh water -->
      <g transform="translate(302,162)">
        <path d="M6,10 L58,10 L50,126 L14,126 Z" fill="#FFFFFF" opacity="0.72"/>
        <path d="M10,46 L54,46 L48,122 L16,122 Z" fill="#7CC8E8"/>
        <ellipse cx="32" cy="46" rx="22" ry="6" fill="#A9E2F6"/>
        <rect x="18" y="54" width="6" height="58" rx="3" fill="#FFFFFF" opacity="0.45"/>
      </g>
      <!-- Plump sweet dates in the bowl -->
      <g>
        <ellipse cx="144" cy="186" rx="30" ry="20" transform="rotate(-18 144 186)" fill="#6D3618"/>
        <ellipse cx="136" cy="179" rx="11" ry="5" transform="rotate(-18 136 179)" fill="#A86035" opacity="0.65"/>
        <ellipse cx="196" cy="172" rx="32" ry="21" transform="rotate(8 196 172)" fill="#7D3E1C"/>
        <ellipse cx="190" cy="165" rx="12" ry="5" transform="rotate(8 190 165)" fill="#BA7246" opacity="0.65"/>
        <ellipse cx="242" cy="190" rx="29" ry="19" transform="rotate(24 242 190)" fill="#5C2D14"/>
        <ellipse cx="236" cy="183" rx="10" ry="4.5" transform="rotate(24 236 183)" fill="#9C5630" opacity="0.65"/>
        <ellipse cx="168" cy="204" rx="30" ry="20" transform="rotate(-6 168 204)" fill="#8B4520"/>
        <ellipse cx="162" cy="197" rx="11" ry="5" fill="#C47C52" opacity="0.65"/>
        <ellipse cx="222" cy="208" rx="28" ry="19" transform="rotate(14 222 208)" fill="#6D3618"/>
      </g>
      <!-- Woven ceramic bowl -->
      <path d="M84,208 L296,208 Q284,306 190,308 Q96,306 84,208 Z" fill="#F2C14E"/>
      <rect x="78" y="198" width="224" height="18" rx="9" fill="#E0A52A"/>
      <path d="M98,246 L282,246" stroke="#C89322" stroke-width="8" stroke-linecap="round" stroke-dasharray="14 14"/>
      <rect x="148" y="302" width="84" height="16" rx="8" fill="#C89322"/>
      <!-- Warm sparkles -->
      <path d="${starPath(112, 88, 12, 5)}" fill="#F2C14E"/>
      <path d="${starPath(276, 84, 9, 4)}" fill="#FFFFFF"/>
    `;
  }

  function sceneOlive() {
    return `
      <!-- Clear sky -->
      <rect width="400" height="400" fill="#BCEEEB"/>
      <circle cx="82" cy="74" r="34" fill="#FFE08A"/>
      <circle cx="82" cy="74" r="24" fill="#F2C14E"/>
      ${cloud(308, 72, 0.85)}
      <!-- Sunlit hills -->
      <path d="M-20,290 Q120,248 260,282 T420,270 L420,420 L-20,420 Z" fill="#8CC97E"/>
      <path d="M-20,334 Q180,308 420,338 L420,420 L-20,420 Z" fill="#68AC5E"/>
      <!-- Olive tree trunk -->
      <path d="M168,340 Q176,268 164,206 Q192,196 226,204 Q212,268 232,340 Z" fill="#8A613E"/>
      <path d="M180,224 Q146,198 112,188" stroke="#8A613E" stroke-width="18" stroke-linecap="round" fill="none"/>
      <path d="M210,222 Q256,200 296,192" stroke="#8A613E" stroke-width="18" stroke-linecap="round" fill="none"/>
      <!-- Lush olive canopy -->
      <g fill="#5F995B">
        <circle cx="118" cy="146" r="56"/>
        <circle cx="272" cy="148" r="58"/>
        <circle cx="198" cy="108" r="68"/>
      </g>
      <g fill="#7BB26E">
        <circle cx="144" cy="134" r="46"/>
        <circle cx="250" cy="136" r="48"/>
        <circle cx="196" cy="96" r="52"/>
      </g>
      <!-- Olives -->
      <g fill="#3E5C2C">
        <ellipse cx="114" cy="158" rx="9" ry="12" transform="rotate(-15 114 158)"/>
        <ellipse cx="164" cy="118" rx="9" ry="12" transform="rotate(15 164 118)"/>
        <ellipse cx="238" cy="112" rx="9" ry="12" transform="rotate(-10 238 112)"/>
        <ellipse cx="284" cy="162" rx="9" ry="12" transform="rotate(18 284 162)"/>
        <ellipse cx="196" cy="152" rx="8" ry="11"/>
      </g>
      <!-- Helpful Bird perched on right branch -->
      <g transform="translate(278,194)">
        <ellipse cx="0" cy="0" rx="28" ry="22" fill="#2FA8A0"/>
        <ellipse cx="6" cy="6" rx="18" ry="14" fill="#F6E9D2"/>
        <path d="M-24,4 L-44,-4 L-38,14 Z" fill="#1F7F78"/>
        <ellipse cx="2" cy="-2" rx="14" ry="10" transform="rotate(-18 2 -2)" fill="#46BBB3"/>
        <circle cx="18" cy="-16" r="18" fill="#2FA8A0"/>
        <circle cx="22" cy="-18" r="6.5" fill="#FFFFFF"/>
        <circle cx="23" cy="-18" r="4" fill="#3B2314"/>
        <circle cx="21.5" cy="-19.5" r="1.5" fill="#FFFFFF"/>
        <polygon points="34,-18 48,-13 34,-8" fill="#F2C14E"/>
        <path d="M-4,20 L-6,32 M8,20 L10,32" stroke="#C8643C" stroke-width="3.5" stroke-linecap="round"/>
      </g>
      <!-- Grass tufts & flowers -->
      ${daisy(88, 344, 11)}
      ${daisy(312, 350, 10, "#FFE8A3", "#F07156")}
    `;
  }

  function sceneCamel() {
    return `
      <!-- Warm desert sky -->
      <rect width="400" height="400" fill="#FFE0B5"/>
      <circle cx="316" cy="82" r="42" fill="#FFF1C2"/>
      <circle cx="316" cy="82" r="32" fill="#F2C14E"/>
      ${cloud(106, 74, 0.85, "#FFF9EE")}
      <!-- Rolling golden dunes -->
      <path d="M-20,236 Q110,180 240,230 T420,218 L420,420 L-20,420 Z" fill="#F0C684"/>
      <path d="M-20,286 Q150,248 290,292 T420,276 L420,420 L-20,420 Z" fill="#E3B065"/>
      <!-- Oasis pool -->
      <ellipse cx="98" cy="342" rx="92" ry="26" fill="#46BBB3"/>
      <ellipse cx="98" cy="340" rx="68" ry="15" fill="#8EE0D9" opacity="0.72"/>
      ${palmTree(64, 304, 0.92, 1)}
      <!-- Friendly Camel -->
      <g transform="translate(230,244)">
        <ellipse cx="0" cy="84" rx="76" ry="13" fill="rgba(120,75,30,0.22)"/>
        <!-- Legs -->
        <rect x="-46" y="24" width="16" height="60" rx="7" fill="#C98A52"/>
        <rect x="-18" y="26" width="16" height="58" rx="7" fill="#BA7B45"/>
        <rect x="20" y="26" width="16" height="58" rx="7" fill="#BA7B45"/>
        <rect x="44" y="24" width="16" height="60" rx="7" fill="#C98A52"/>
        <!-- Hump & body -->
        <ellipse cx="6" cy="8" rx="62" ry="38" fill="#D4955C"/>
        <path d="M-26,-16 Q6,-72 38,-16 Z" fill="#C98A52"/>
        <!-- Colorful saddle blanket -->
        <path d="M-32,-2 Q6,-44 44,-2 L42,20 Q6,32 -30,20 Z" fill="#2FA8A0"/>
        <path d="M-30,10 Q6,20 42,10" fill="none" stroke="#F2C14E" stroke-width="6" stroke-dasharray="10 8"/>
        <!-- Neck & smiling head -->
        <path d="M-50,4 Q-82,-16 -76,-64 L-52,-64 Q-52,-26 -30,-8 Z" fill="#D4955C"/>
        <ellipse cx="-78" cy="-68" rx="28" ry="22" fill="#D4955C"/>
        <ellipse cx="-98" cy="-62" rx="14" ry="11" fill="#E3AD78"/>
        <ellipse cx="-58" cy="-84" rx="8" ry="11" transform="rotate(20 -58 -84)" fill="#C98A52"/>
        <!-- Eyes & happy smile -->
        <circle cx="-74" cy="-73" r="6.5" fill="#FFFFFF"/>
        <circle cx="-75" cy="-73" r="4" fill="#3B2314"/>
        <circle cx="-76.5" cy="-74.5" r="1.4" fill="#FFFFFF"/>
        <circle cx="-86" cy="-60" r="5" fill="#F4978E" opacity="0.5"/>
        <path d="M-104,-58 Q-96,-52 -88,-58" fill="none" stroke="#6B3F26" stroke-width="2.6" stroke-linecap="round"/>
      </g>
    `;
  }

  function sceneLanterns() {
    function lantern(x, y, ropeH, bodyCol, glowCol) {
      return `
        <line x1="${x}" y1="0" x2="${x}" y2="${y - 42}" stroke="#F2C14E" stroke-width="4"/>
        <circle cx="${x}" cy="${y + 10}" r="58" fill="${glowCol}" opacity="0.22"/>
        <circle cx="${x}" cy="${y + 10}" r="40" fill="${glowCol}" opacity="0.28"/>
        <!-- Top dome -->
        <circle cx="${x}" cy="${y - 42}" r="7" fill="none" stroke="#F2C14E" stroke-width="3.5"/>
        <path d="M${x - 24},${y - 16} Q${x},${y - 44} ${x + 24},${y - 16} Z" fill="${bodyCol}"/>
        <!-- Lantern glass body -->
        <rect x="${x - 22}" y="${y - 16}" width="44" height="52" rx="10" fill="#FFE8A3"/>
        <rect x="${x - 22}" y="${y - 16}" width="44" height="52" rx="10" fill="none" stroke="${bodyCol}" stroke-width="5"/>
        <path d="M${x - 10},${y - 12} L${x - 10},${y + 32} M${x + 10},${y - 12} L${x + 10},${y + 32}" stroke="${bodyCol}" stroke-width="3" opacity="0.7"/>
        <ellipse cx="${x}" cy="${y + 10}" rx="8" ry="12" fill="#FFFDF7"/>
        <!-- Base -->
        <path d="M${x - 28},${y + 36} L${x + 28},${y + 36} L${x + 18},${y + 52} L${x - 18},${y + 52} Z" fill="${bodyCol}"/>
      `;
    }
    return `
      <!-- Starry Ramadan sky -->
      <rect width="400" height="400" fill="#2A3960"/>
      <rect y="0" width="400" height="240" fill="#3B4D7C" opacity="0.75"/>
      <!-- Glowing crescent moon -->
      <g transform="translate(204,96)">
        <circle cx="0" cy="0" r="56" fill="#FFE8A3" opacity="0.18"/>
        <circle cx="0" cy="0" r="38" fill="#F2C14E"/>
        <circle cx="15" cy="-10" r="32" fill="#364774"/>
      </g>
      <!-- Stars -->
      <path d="${starPath(62, 54, 9, 4)}" fill="#FFE8A3"/>
      <path d="${starPath(136, 134, 7, 3)}" fill="#FFFDF7"/>
      <path d="${starPath(276, 60, 8, 3.5)}" fill="#FFFDF7"/>
      <path d="${starPath(338, 128, 7, 3)}" fill="#FFE8A3"/>
      <path d="${starPath(170, 52, 6, 2.5)}" fill="#F2C14E"/>
      <circle cx="102" cy="108" r="3" fill="#FFFDF7"/>
      <circle cx="298" cy="176" r="3" fill="#FFE8A3"/>
      <!-- 3 hanging ornate lanterns -->
      ${lantern(94, 210, 168, "#2FA8A0", "#FFE8A3")}
      ${lantern(200, 232, 190, "#C8643C", "#F2C14E")}
      ${lantern(306, 200, 158, "#E0A52A", "#FFE8A3")}
      <!-- Peaceful evening hills & small dome silhouette -->
      <path d="M-20,338 Q100,310 210,336 T420,326 L420,420 L-20,420 Z" fill="#1E2B4A"/>
      <path d="M-20,364 Q160,340 420,366 L420,420 L-20,420 Z" fill="#162038"/>
    `;
  }

  window.LITTLE_OMAR_PUZZLES = [
    {
      id: "p1_cow",
      title_en: "Kind Meadow Cow",
      title_ar: "بقرة المرج الطيبة",
      complete_en: "Alhamdulillah for Allah's gifts!",
      complete_ar: "الحمد لله على نعم الله!",
      bg: "#BCEEEB",
      accent: "#6FB365",
      partition: PARTITIONS.P1,
      renderScene: sceneCow
    },
    {
      id: "p2_masjid",
      title_en: "Masjid at Dawn",
      title_ar: "المسجد والهلال عند الفجر",
      complete_en: "Peaceful dawn at the masjid!",
      complete_ar: "فجرٌ هادئ في المسجد!",
      bg: "#FDE4B8",
      accent: "#2FA8A0",
      partition: PARTITIONS.P2,
      renderScene: sceneMasjid
    },
    {
      id: "p3_dates",
      title_en: "Sharing Dates",
      title_ar: "سلّة التمر والمشاركة",
      complete_en: "Sharing dates makes hearts happy!",
      complete_ar: "مشاركة التمر تُسعد القلوب!",
      bg: "#FCD8BA",
      accent: "#C8643C",
      partition: PARTITIONS.P3,
      renderScene: sceneDates
    },
    {
      id: "p4_olive",
      title_en: "Olive Tree & Bird",
      title_ar: "شجرة الزيتون والطائر اللطيف",
      complete_en: "We care for Allah's green earth!",
      complete_ar: "نحافظ على أرض الله الخضراء!",
      bg: "#C9EBB8",
      accent: "#5F995B",
      partition: PARTITIONS.P4,
      renderScene: sceneOlive
    },
    {
      id: "p5_camel",
      title_en: "Friendly Camel",
      title_ar: "الواحة والجمل الصبور",
      complete_en: "SubhanAllah, what a wondrous world!",
      complete_ar: "سبحان الله، ما أجمل خلق الله!",
      bg: "#FFE08A",
      accent: "#D4955C",
      partition: PARTITIONS.P5,
      renderScene: sceneCamel
    },
    {
      id: "p6_lanterns",
      title_en: "Starry Lanterns",
      title_ar: "فوانيس رمضان والسماء المرصّعة",
      complete_en: "Ramadan joy shines bright!",
      complete_ar: "فرحة رمضان تضيء الليل!",
      bg: "#D5EFFB",
      accent: "#F2C14E",
      partition: PARTITIONS.P6,
      renderScene: sceneLanterns
    }
  ];

  window.LittleOmarPuzzleArt = {
    pieceRectsSVG,
    pieceClipSVG,
    pieceBounds
  };
})();
