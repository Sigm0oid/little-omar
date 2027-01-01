// Islamic & Nature Picture-Tile Jigsaw Puzzle Art & 4x4 Polyomino Definitions for Little Omar.
// 32 original flat/soft-cut SVG scenes (400x400 viewBox), 18 Islamic (>56%) + 14 joyful nature/animal scenes.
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

  function lanternWidget(x, y, bodyCol, glowCol) {
    return `
      <line x1="${x}" y1="0" x2="${x}" y2="${y - 42}" stroke="#F2C14E" stroke-width="4"/>
      <circle cx="${x}" cy="${y + 10}" r="58" fill="${glowCol}" opacity="0.22"/>
      <circle cx="${x}" cy="${y + 10}" r="40" fill="${glowCol}" opacity="0.28"/>
      <circle cx="${x}" cy="${y - 42}" r="7" fill="none" stroke="#F2C14E" stroke-width="3.5"/>
      <path d="M${x - 24},${y - 16} Q${x},${y - 44} ${x + 24},${y - 16} Z" fill="${bodyCol}"/>
      <rect x="${x - 22}" y="${y - 16}" width="44" height="52" rx="10" fill="#FFE8A3"/>
      <rect x="${x - 22}" y="${y - 16}" width="44" height="52" rx="10" fill="none" stroke="${bodyCol}" stroke-width="5"/>
      <path d="M${x - 10},${y - 12} L${x - 10},${y + 32} M${x + 10},${y - 12} L${x + 10},${y + 32}" stroke="${bodyCol}" stroke-width="3" opacity="0.7"/>
      <ellipse cx="${x}" cy="${y + 10}" rx="8" ry="12" fill="#FFFDF7"/>
      <path d="M${x - 28},${y + 36} L${x + 28},${y + 36} L${x + 18},${y + 52} L${x - 18},${y + 52} Z" fill="${bodyCol}"/>
    `;
  }

  // Verified 4x4 polyomino partitions (each: 4 connected 4-cell tetrominoes, 16/16 cells, 0 gaps, 0 overlaps).
  function flipX(part) { return part.map(cells => cells.map(([x, y]) => [3 - x, y])); }
  function rot90(part) { return part.map(cells => cells.map(([x, y]) => [3 - y, x])); }

  const BASE_P = {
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

  const PARTITIONS = {
    ...BASE_P,
    P7: rot90(BASE_P.P1),
    P8: flipX(BASE_P.P2),
    P9: rot90(BASE_P.P3),
    P10: flipX(BASE_P.P4),
    P11: rot90(BASE_P.P5),
    P12: rot90(BASE_P.P6)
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

  // =========================================================================
  // 18 ISLAMIC SCENES
  // =========================================================================
  function sceneMasjid() {
    return `
      <rect width="400" height="400" fill="#FDE4B8"/>
      <rect y="0" width="400" height="190" fill="#BFE6F2" opacity="0.82"/>
      <ellipse cx="200" cy="216" rx="180" ry="90" fill="#FFE8A3" opacity="0.72"/>
      <g transform="translate(88,68)">
        <circle cx="0" cy="0" r="28" fill="#F2C14E"/>
        <circle cx="11" cy="-8" r="24" fill="#CBEAF2"/>
      </g>
      <path d="${starPath(146, 46, 8, 3.5)}" fill="#FFFDF7"/>
      <path d="${starPath(318, 62, 9, 4)}" fill="#FFFDF7"/>
      <path d="${starPath(286, 106, 6, 2.8)}" fill="#F2C14E"/>
      ${cloud(310, 128, 0.72, "#FFF8EE")}
      <path d="M-20,300 Q120,276 260,296 T420,288 L420,420 L-20,420 Z" fill="#88B87E"/>
      <rect y="330" width="400" height="70" fill="#EED9B7"/>
      <path d="M168,330 L232,330 L264,400 L136,400 Z" fill="#F6E9D2"/>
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
      <path d="M126,216 Q126,118 200,118 Q274,118 274,216 Z" fill="#2FA8A0"/>
      <path d="M148,216 Q152,138 192,128 Q166,158 164,216 Z" fill="#52C5BD" opacity="0.5"/>
      <rect x="197" y="84" width="6" height="36" rx="3" fill="#C89322"/>
      <circle cx="200" cy="80" r="10" fill="#F2C14E"/>
      <circle cx="204" cy="76" r="8" fill="#CBEAF2"/>
      <rect x="102" y="212" width="196" height="122" rx="10" fill="#FFF8EE"/>
      <rect x="102" y="206" width="196" height="14" rx="6" fill="#F2C14E"/>
      <path d="M168,334 L168,268 Q200,234 232,268 L232,334 Z" fill="#1F7F78"/>
      <path d="M178,334 L178,274 Q200,248 222,274 L222,334 Z" fill="#F2C14E" opacity="0.35"/>
      <path d="M120,294 L120,264 Q134,248 148,264 L148,294 Z" fill="#5FA8D3"/>
      <path d="M252,294 L252,264 Q266,248 280,264 L280,294 Z" fill="#5FA8D3"/>
      <g fill="#5F995B">
        <circle cx="48" cy="336" r="24"/><circle cx="76" cy="340" r="20"/>
        <circle cx="326" cy="340" r="20"/><circle cx="354" cy="336" r="24"/>
      </g>
      <circle cx="42" cy="326" r="5" fill="#F07156"/>
      <circle cx="348" cy="324" r="5" fill="#F2C14E"/>
    `;
  }

  function sceneKaaba() {
    return `
      <rect width="400" height="400" fill="#BCE8F7"/>
      <rect y="0" width="400" height="180" fill="#8FD3F4" opacity="0.6"/>
      <circle cx="200" cy="170" r="120" fill="#FFF2BE" opacity="0.55"/>
      ${cloud(82, 64, 0.8)}
      ${cloud(316, 74, 0.78)}
      <!-- Marble Courtyard -->
      <rect y="264" width="400" height="136" fill="#F5EFE2"/>
      <ellipse cx="200" cy="316" rx="158" ry="42" fill="#E9DEC8"/>
      <ellipse cx="200" cy="316" rx="124" ry="30" fill="#FAF6EC"/>
      <!-- Background Arches -->
      <g fill="#EAD9B8">
        <rect x="0" y="210" width="400" height="60"/>
      </g>
      <g fill="#D7C096">
        <path d="M16,270 V236 Q38,216 60,236 V270 Z"/>
        <path d="M84,270 V236 Q106,216 128,236 V270 Z"/>
        <path d="M272,270 V236 Q294,216 316,236 V270 Z"/>
        <path d="M340,270 V236 Q362,216 384,236 V270 Z"/>
      </g>
      <!-- Holy Kaaba -->
      <polygon points="104,132 200,162 200,318 104,288" fill="#2A2C34"/>
      <polygon points="200,162 296,132 296,288 200,318" fill="#1D1F26"/>
      <polygon points="104,132 200,98 296,132 200,162" fill="#3B3E4A"/>
      <!-- Golden Kiswah Band -->
      <polygon points="104,168 200,198 200,220 104,190" fill="#F2C14E"/>
      <polygon points="200,198 296,168 296,190 200,220" fill="#D9A026"/>
      <!-- Golden Door -->
      <polygon points="228,218 264,206 264,276 228,288" fill="#F2C14E"/>
      <line x1="246" y1="212" x2="246" y2="282" stroke="#A67010" stroke-width="3"/>
      <!-- Peaceful White Doves -->
      <g fill="#FFFFFF">
        <path d="M68,128 Q80,114 92,126 Q82,126 76,134 Z"/>
        <path d="M312,118 Q324,104 336,116 Q326,116 320,124 Z"/>
      </g>
      <path d="${starPath(200, 52, 12, 5)}" fill="#FFD23F"/>
    `;
  }

  function sceneLanterns() {
    return `
      <rect width="400" height="400" fill="#2A3960"/>
      <rect y="0" width="400" height="240" fill="#3B4D7C" opacity="0.75"/>
      <g transform="translate(204,96)">
        <circle cx="0" cy="0" r="56" fill="#FFE8A3" opacity="0.18"/>
        <circle cx="0" cy="0" r="38" fill="#F2C14E"/>
        <circle cx="15" cy="-10" r="32" fill="#364774"/>
      </g>
      <path d="${starPath(62, 54, 9, 4)}" fill="#FFE8A3"/>
      <path d="${starPath(136, 134, 7, 3)}" fill="#FFFDF7"/>
      <path d="${starPath(276, 60, 8, 3.5)}" fill="#FFFDF7"/>
      <path d="${starPath(338, 128, 7, 3)}" fill="#FFE8A3"/>
      <path d="${starPath(170, 52, 6, 2.5)}" fill="#F2C14E"/>
      ${lanternWidget(94, 210, "#2FA8A0", "#FFE8A3")}
      ${lanternWidget(200, 232, "#C8643C", "#F2C14E")}
      ${lanternWidget(306, 200, "#E0A52A", "#FFE8A3")}
      <path d="M-20,338 Q100,310 210,336 T420,326 L420,420 L-20,420 Z" fill="#1E2B4A"/>
      <path d="M-20,364 Q160,340 420,366 L420,420 L-20,420 Z" fill="#162038"/>
    `;
  }

  function scenePrayerMat() {
    return `
      <rect width="400" height="400" fill="#FBEAD0"/>
      <rect y="0" width="400" height="220" fill="#F4D8AE"/>
      <!-- Sunlit Arch Window -->
      <path d="M126,210 V96 Q200,26 274,96 V210 Z" fill="#A9DEF9"/>
      <path d="M126,210 V96 Q200,26 274,96 V210 Z" fill="none" stroke="#D9A86C" stroke-width="10"/>
      <circle cx="230" cy="96" r="24" fill="#FFD23F"/>
      <!-- Floor -->
      <rect y="206" width="400" height="194" fill="#E8C699"/>
      <!-- Ornate Prayer Mat -->
      <g stroke="#E6B84C" stroke-width="5" stroke-linecap="round">
        <line x1="120" y1="210" x2="120" y2="226"/><line x1="152" y1="210" x2="152" y2="226"/>
        <line x1="184" y1="210" x2="184" y2="226"/><line x1="216" y1="210" x2="216" y2="226"/>
        <line x1="248" y1="210" x2="248" y2="226"/><line x1="280" y1="210" x2="280" y2="226"/>
        <line x1="100" y1="368" x2="100" y2="386"/><line x1="140" y1="368" x2="140" y2="386"/>
        <line x1="180" y1="368" x2="180" y2="386"/><line x1="220" y1="368" x2="220" y2="386"/>
        <line x1="260" y1="368" x2="260" y2="386"/><line x1="300" y1="368" x2="300" y2="386"/>
      </g>
      <polygon points="108,220 292,220 318,370 82,370" fill="#2FA8A0"/>
      <polygon points="122,232 278,232 298,358 102,358" fill="#1F827B" stroke="#F2C14E" stroke-width="5"/>
      <path d="M138,348 L148,274 Q200,236 252,274 L262,348 Z" fill="#FFF7E2" stroke="#F2C14E" stroke-width="4"/>
      <circle cx="200" cy="292" r="14" fill="#F2C14E"/>
      <polygon points="200,316 218,332 200,348 182,332" fill="#E06A4E"/>
    `;
  }

  function sceneDates() {
    return `
      <rect width="400" height="400" fill="#FCD8BA"/>
      <circle cx="200" cy="180" r="146" fill="#FFF3DC" opacity="0.65"/>
      <rect y="280" width="400" height="120" fill="#E8C29B"/>
      <rect x="34" y="294" width="332" height="72" rx="22" fill="#2FA8A0"/>
      <rect x="48" y="304" width="304" height="52" rx="16" fill="#46BBB3"/>
      <g fill="#F2C14E" opacity="0.85">
        <polygon points="100,318 112,330 100,342 88,330"/>
        <polygon points="200,318 212,330 200,342 188,330"/>
        <polygon points="300,318 312,330 300,342 288,330"/>
      </g>
      <g transform="translate(86,196) rotate(-26)">
        <path d="M0,0 Q-26,-56 12,-106 Q34,-48 16,4 Z" fill="#5F995B"/>
        <path d="M8,0 Q6,-50 12,-100" stroke="#8CC97E" stroke-width="4" fill="none"/>
      </g>
      <g transform="translate(312,196) rotate(26)">
        <path d="M0,0 Q-16,-48 -12,-106 Q26,-56 16,4 Z" fill="#5F995B"/>
        <path d="M6,0 Q4,-50 -8,-100" stroke="#8CC97E" stroke-width="4" fill="none"/>
      </g>
      <g transform="translate(302,162)">
        <path d="M6,10 L58,10 L50,126 L14,126 Z" fill="#FFFFFF" opacity="0.72"/>
        <path d="M10,46 L54,46 L48,122 L16,122 Z" fill="#7CC8E8"/>
        <ellipse cx="32" cy="46" rx="22" ry="6" fill="#A9E2F6"/>
        <rect x="18" y="54" width="6" height="58" rx="3" fill="#FFFFFF" opacity="0.45"/>
      </g>
      <g>
        <ellipse cx="144" cy="186" rx="30" ry="20" transform="rotate(-18 144 186)" fill="#6D3618"/>
        <ellipse cx="196" cy="172" rx="32" ry="21" transform="rotate(8 196 172)" fill="#7D3E1C"/>
        <ellipse cx="242" cy="190" rx="29" ry="19" transform="rotate(24 242 190)" fill="#5C2D14"/>
        <ellipse cx="168" cy="204" rx="30" ry="20" transform="rotate(-6 168 204)" fill="#8B4520"/>
        <ellipse cx="222" cy="208" rx="28" ry="19" transform="rotate(14 222 208)" fill="#6D3618"/>
      </g>
      <path d="M84,208 L296,208 Q284,306 190,308 Q96,306 84,208 Z" fill="#F2C14E"/>
      <rect x="78" y="198" width="224" height="18" rx="9" fill="#E0A52A"/>
      <path d="M98,246 L282,246" stroke="#C89322" stroke-width="8" stroke-linecap="round" stroke-dasharray="14 14"/>
      <rect x="148" y="302" width="84" height="16" rx="8" fill="#C89322"/>
      <path d="${starPath(112, 88, 12, 5)}" fill="#F2C14E"/>
      <path d="${starPath(276, 84, 9, 4)}" fill="#FFFFFF"/>
    `;
  }

  function sceneQuranRehal() {
    return `
      <rect width="400" height="400" fill="#DDF3F0"/>
      <circle cx="200" cy="150" r="140" fill="#FFF7DA" opacity="0.8"/>
      <circle cx="200" cy="150" r="95" fill="#FFE8A3" opacity="0.55"/>
      <rect y="306" width="400" height="94" fill="#C9E3D8"/>
      <!-- Carved Wooden Rehal Stand -->
      <path d="M94,174 L286,348 L254,358 L72,194 Z" fill="#9E5B2B"/>
      <path d="M306,174 L114,348 L146,358 L328,194 Z" fill="#BA723A"/>
      <!-- Open Illuminated Quran -->
      <path d="M62,148 Q134,104 200,162 Q266,104 338,148 L306,238 Q250,200 200,242 Q150,200 94,238 Z" fill="#FFFDF5" stroke="#2FA8A0" stroke-width="8" stroke-linejoin="round"/>
      <line x1="200" y1="162" x2="200" y2="242" stroke="#2FA8A0" stroke-width="6"/>
      <path d="M102,164 Q146,144 176,174 M106,188 Q148,168 176,198 M298,164 Q254,144 224,174 M294,188 Q252,168 224,198" stroke="#D9A026" stroke-width="6" fill="none" stroke-linecap="round"/>
      <path d="${starPath(200, 62, 18, 8)}" fill="#F2C14E"/>
      <path d="${starPath(96, 82, 10, 4.5)}" fill="#2FA8A0"/>
      <path d="${starPath(306, 82, 10, 4.5)}" fill="#2FA8A0"/>
    `;
  }

  function sceneCamel() {
    return `
      <rect width="400" height="400" fill="#FFE0B5"/>
      <circle cx="316" cy="82" r="42" fill="#FFF1C2"/>
      <circle cx="316" cy="82" r="32" fill="#F2C14E"/>
      ${cloud(106, 74, 0.85, "#FFF9EE")}
      <path d="M-20,236 Q110,180 240,230 T420,218 L420,420 L-20,420 Z" fill="#F0C684"/>
      <path d="M-20,286 Q150,248 290,292 T420,276 L420,420 L-20,420 Z" fill="#E3B065"/>
      <ellipse cx="98" cy="342" rx="92" ry="26" fill="#46BBB3"/>
      <ellipse cx="98" cy="340" rx="68" ry="15" fill="#8EE0D9" opacity="0.72"/>
      ${palmTree(64, 304, 0.92, 1)}
      <g transform="translate(230,244)">
        <ellipse cx="0" cy="84" rx="76" ry="13" fill="rgba(120,75,30,0.22)"/>
        <rect x="-46" y="24" width="16" height="60" rx="7" fill="#C98A52"/>
        <rect x="-18" y="26" width="16" height="58" rx="7" fill="#BA7B45"/>
        <rect x="20" y="26" width="16" height="58" rx="7" fill="#BA7B45"/>
        <rect x="44" y="24" width="16" height="60" rx="7" fill="#C98A52"/>
        <ellipse cx="6" cy="8" rx="62" ry="38" fill="#D4955C"/>
        <path d="M-26,-16 Q6,-72 38,-16 Z" fill="#C98A52"/>
        <path d="M-32,-2 Q6,-44 44,-2 L42,20 Q6,32 -30,20 Z" fill="#2FA8A0"/>
        <path d="M-30,10 Q6,20 42,10" fill="none" stroke="#F2C14E" stroke-width="6" stroke-dasharray="10 8"/>
        <path d="M-50,4 Q-82,-16 -76,-64 L-52,-64 Q-52,-26 -30,-8 Z" fill="#D4955C"/>
        <ellipse cx="-78" cy="-68" rx="28" ry="22" fill="#D4955C"/>
        <ellipse cx="-98" cy="-62" rx="14" ry="11" fill="#E3AD78"/>
        <ellipse cx="-58" cy="-84" rx="8" ry="11" transform="rotate(20 -58 -84)" fill="#C98A52"/>
        <circle cx="-74" cy="-73" r="6.5" fill="#FFFFFF"/>
        <circle cx="-75" cy="-73" r="4" fill="#3B2314"/>
        <circle cx="-76.5" cy="-74.5" r="1.4" fill="#FFFFFF"/>
        <circle cx="-86" cy="-60" r="5" fill="#F4978E" opacity="0.5"/>
        <path d="M-104,-58 Q-96,-52 -88,-58" fill="none" stroke="#6B3F26" stroke-width="2.6" stroke-linecap="round"/>
      </g>
    `;
  }

  function sceneOlive() {
    return `
      <rect width="400" height="400" fill="#BCEEEB"/>
      <circle cx="82" cy="74" r="34" fill="#FFE08A"/>
      <circle cx="82" cy="74" r="24" fill="#F2C14E"/>
      ${cloud(308, 72, 0.85)}
      <path d="M-20,290 Q120,248 260,282 T420,270 L420,420 L-20,420 Z" fill="#8CC97E"/>
      <path d="M-20,334 Q180,308 420,338 L420,420 L-20,420 Z" fill="#68AC5E"/>
      <path d="M168,340 Q176,268 164,206 Q192,196 226,204 Q212,268 232,340 Z" fill="#8A613E"/>
      <path d="M180,224 Q146,198 112,188" stroke="#8A613E" stroke-width="18" stroke-linecap="round" fill="none"/>
      <path d="M210,222 Q256,200 296,192" stroke="#8A613E" stroke-width="18" stroke-linecap="round" fill="none"/>
      <g fill="#5F995B">
        <circle cx="118" cy="146" r="56"/><circle cx="272" cy="148" r="58"/><circle cx="198" cy="108" r="68"/>
      </g>
      <g fill="#7BB26E">
        <circle cx="144" cy="134" r="46"/><circle cx="250" cy="136" r="48"/><circle cx="196" cy="96" r="52"/>
      </g>
      <g fill="#3E5C2C">
        <ellipse cx="114" cy="158" rx="9" ry="12" transform="rotate(-15 114 158)"/>
        <ellipse cx="164" cy="118" rx="9" ry="12" transform="rotate(15 164 118)"/>
        <ellipse cx="238" cy="112" rx="9" ry="12" transform="rotate(-10 238 112)"/>
        <ellipse cx="284" cy="162" rx="9" ry="12" transform="rotate(18 284 162)"/>
        <ellipse cx="196" cy="152" rx="8" ry="11"/>
      </g>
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
      ${daisy(88, 344, 11)}
      ${daisy(312, 350, 10, "#FFE8A3", "#F07156")}
    `;
  }

  function sceneTasbih() {
    const beads = [];
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2 - Math.PI / 2;
      const bx = 200 + Math.cos(a) * 86;
      const by = 166 + Math.sin(a) * 86;
      beads.push(`<circle cx="${bx.toFixed(1)}" cy="${by.toFixed(1)}" r="20" fill="${i % 2 === 0 ? "#2FA8A0" : "#46C4BC"}" stroke="#1B6E68" stroke-width="4"/>`);
      beads.push(`<circle cx="${(bx - 5).toFixed(1)}" cy="${(by - 6).toFixed(1)}" r="5" fill="#FFFFFF" opacity="0.5"/>`);
    }
    return `
      <rect width="400" height="400" fill="#FCECD2"/>
      <!-- Soft Velvet Cushion -->
      <rect x="44" y="44" width="312" height="312" rx="48" fill="#E89268" stroke="#C8643C" stroke-width="8"/>
      <rect x="64" y="64" width="272" height="272" rx="36" fill="#F2AC84"/>
      <circle cx="200" cy="166" r="86" fill="none" stroke="#F2C14E" stroke-width="8"/>
      ${beads.join("")}
      <!-- Imam Bead & Tassel -->
      <ellipse cx="200" cy="268" rx="18" ry="24" fill="#F2C14E" stroke="#B57B10" stroke-width="4"/>
      <polygon points="184,290 216,290 232,346 168,346" fill="#F2C14E" stroke="#B57B10" stroke-width="4" stroke-linejoin="round"/>
      <path d="${starPath(78, 78, 12, 5)}" fill="#FFF6D6"/>
      <path d="${starPath(322, 322, 12, 5)}" fill="#FFF6D6"/>
    `;
  }

  function sceneMinaretCourtyard() {
    return `
      <rect width="400" height="400" fill="#A9DEF9"/>
      <circle cx="328" cy="70" r="32" fill="#FFD23F"/>
      ${cloud(92, 68, 0.85)}
      <!-- Tall Minaret -->
      <rect x="166" y="114" width="68" height="196" fill="#FFF7E6"/>
      <rect x="150" y="170" width="100" height="18" rx="6" fill="#F2C14E"/>
      <path d="M166,114 Q200,48 234,114 Z" fill="#2FA8A0"/>
      <line x1="200" y1="54" x2="200" y2="30" stroke="#C88B14" stroke-width="6" stroke-linecap="round"/>
      <circle cx="200" cy="28" r="7" fill="#FFD23F"/>
      <path d="M188,246 V210 Q200,196 212,210 V246 Z" fill="#5FA8D3"/>
      <!-- Courtyard Tiles -->
      <rect y="294" width="400" height="106" fill="#F0DAB5"/>
      <!-- Bubbling Fountain -->
      <ellipse cx="200" cy="346" rx="92" ry="26" fill="#2FA8A0"/>
      <ellipse cx="200" cy="342" rx="74" ry="18" fill="#82DCF0"/>
      <path d="M200,340 Q180,296 156,320 M200,340 Q220,296 244,320 M200,340 Q200,282 200,310" stroke="#FFFFFF" stroke-width="6" fill="none" stroke-linecap="round"/>
      ${palmTree(56, 316, 0.72, 1)}
      ${palmTree(344, 316, 0.72, -1)}
    `;
  }

  function sceneEidHilal() {
    return `
      <rect width="400" height="400" fill="#23325B"/>
      <circle cx="200" cy="148" r="108" fill="#3B4F8A" opacity="0.5"/>
      <!-- Golden Eid Crescent -->
      <path d="M226,64 A74,74 0 1,0 264,196 A58,58 0 1,1 226,64 Z" fill="#FFD23F"/>
      <!-- Joyful Starbursts -->
      <path d="${starPath(94, 96, 20, 8)}" fill="#F48A6A"/>
      <path d="${starPath(312, 86, 22, 9)}" fill="#46BBB3"/>
      <path d="${starPath(318, 198, 16, 7)}" fill="#FFD23F"/>
      <path d="${starPath(80, 212, 14, 6)}" fill="#FFE8A3"/>
      <circle cx="144" cy="60" r="5" fill="#FFFFFF"/>
      <circle cx="272" cy="136" r="5" fill="#FFFFFF"/>
      <!-- Mosque Skyline Silhouette -->
      <path d="M0,330 H400 V400 H0 Z" fill="#162242"/>
      <path d="M126,330 Q200,240 274,330 Z" fill="#162242"/>
      <rect x="66" y="246" width="26" height="90" fill="#162242"/>
      <path d="M66,246 Q79,218 92,246 Z" fill="#162242"/>
      <rect x="308" y="246" width="26" height="90" fill="#162242"/>
      <path d="M308,246 Q321,218 334,246 Z" fill="#162242"/>
      <!-- Warm Glowing Windows -->
      <path d="M188,366 V336 Q200,322 212,336 V366 Z" fill="#FFD23F"/>
      <circle cx="156" cy="350" r="7" fill="#FFE8A3"/>
      <circle cx="244" cy="350" r="7" fill="#FFE8A3"/>
    `;
  }

  function sceneZamzamWell() {
    return `
      <rect width="400" height="400" fill="#D5EFFB"/>
      <circle cx="200" cy="184" r="144" fill="#FFF7E2" opacity="0.72"/>
      <!-- Serving Tray -->
      <ellipse cx="200" cy="326" rx="156" ry="36" fill="#2FA8A0"/>
      <ellipse cx="200" cy="320" rx="136" ry="26" fill="#46BBB3"/>
      <!-- Golden Zamzam Pitcher -->
      <path d="M214,148 Q284,148 278,214 Q274,254 222,254" fill="none" stroke="#C88B14" stroke-width="16" stroke-linecap="round"/>
      <path d="M134,208 Q74,196 68,128 Q94,136 108,174 L144,192 Z" fill="#F2C14E"/>
      <circle cx="176" cy="68" r="12" fill="#FFD23F"/>
      <path d="M148,112 Q176,72 204,112 Z" fill="#F2C14E"/>
      <rect x="156" y="110" width="40" height="46" fill="#E0A52A"/>
      <ellipse cx="176" cy="216" rx="60" ry="58" fill="#FFD23F"/>
      <ellipse cx="154" cy="200" rx="14" ry="26" fill="#FFF7C8" opacity="0.7" transform="rotate(-14 154 200)"/>
      <polygon points="140,268 212,268 228,316 124,316" fill="#E0A52A"/>
      <!-- Sparkling Water Cup -->
      <path d="M276,246 L332,246 L322,314 L286,314 Z" fill="#FFFFFF" opacity="0.88"/>
      <path d="M280,268 L328,268 L320,310 L288,310 Z" fill="#5FC4E8"/>
      <path d="${starPath(94, 86, 12, 5)}" fill="#FFD23F"/>
      <path d="${starPath(318, 122, 10, 4.5)}" fill="#46BBB3"/>
    `;
  }

  function sceneRamadanDrum() {
    return `
      <rect width="400" height="400" fill="#324372"/>
      <circle cx="200" cy="210" r="136" fill="#465C94" opacity="0.55"/>
      <path d="${starPath(78, 72, 14, 6)}" fill="#FFD23F"/>
      <path d="${starPath(322, 82, 12, 5)}" fill="#FFE8A3"/>
      <path d="M214,44 A36,36 0 1,0 234,108 A28,28 0 1,1 214,44 Z" fill="#FFD23F"/>
      <!-- Crossed Drumsticks -->
      <line x1="88" y1="138" x2="236" y2="206" stroke="#C47C42" stroke-width="14" stroke-linecap="round"/>
      <circle cx="82" cy="134" r="16" fill="#F2C14E"/>
      <line x1="312" y1="138" x2="164" y2="206" stroke="#C47C42" stroke-width="14" stroke-linecap="round"/>
      <circle cx="318" cy="134" r="16" fill="#F2C14E"/>
      <!-- Drum Body -->
      <path d="M92,208 L308,208 L308,324 Q200,364 92,324 Z" fill="#E05242"/>
      <polyline points="104,224 138,328 170,228 200,334 230,228 262,328 296,224" fill="none" stroke="#FFF4D4" stroke-width="9" stroke-linejoin="round"/>
      <ellipse cx="200" cy="208" rx="108" ry="34" fill="#FFF4D4"/>
      <ellipse cx="200" cy="208" rx="82" ry="22" fill="#F5DFB0"/>
    `;
  }

  function sceneMasjidArch() {
    return `
      <rect width="400" height="400" fill="#2FA8A0"/>
      <!-- Decorative Mosaic Border -->
      <rect x="24" y="24" width="352" height="352" rx="22" fill="#1F827B" stroke="#F2C14E" stroke-width="8"/>
      <!-- Grand Pointed Arch Opening -->
      <path d="M78,376 V186 Q200,48 322,186 V376 Z" fill="#A9DEF9"/>
      <circle cx="200" cy="144" r="32" fill="#FFD23F"/>
      ${cloud(146, 174, 0.58)}
      <!-- Sunny Garden Beyond Arch -->
      <path d="M78,284 Q200,254 322,284 V376 H78 Z" fill="#6FB365"/>
      <path d="M168,284 L232,284 L258,376 L142,376 Z" fill="#F2DEC0"/>
      ${daisy(120, 326, 12)}
      ${daisy(280, 326, 12, "#FFE8A3", "#F07156")}
      <!-- Arch Gold Trim -->
      <path d="M78,376 V186 Q200,48 322,186 V376" fill="none" stroke="#F2C14E" stroke-width="10"/>
      <!-- Hanging Arch Lantern -->
      <line x1="200" y1="88" x2="200" y2="128" stroke="#F2C14E" stroke-width="4"/>
      <circle cx="200" cy="144" r="18" fill="#FFF2A8" stroke="#E07A38" stroke-width="5"/>
    `;
  }

  function sceneIftarFeast() {
    return `
      <rect width="400" height="400" fill="#FFE8C2"/>
      ${lanternWidget(328, 120, "#2FA8A0", "#FFE8A3")}
      <path d="M88,48 A26,26 0 1,0 104,92 A20,20 0 1,1 88,48 Z" fill="#F2C14E"/>
      <!-- Table -->
      <rect y="246" width="400" height="154" fill="#D99B58"/>
      <rect x="24" y="264" width="352" height="112" rx="22" fill="#2FA8A0"/>
      <!-- Soup Bowl -->
      <path d="M62,256 L194,256 Q186,326 128,326 Q70,326 62,256 Z" fill="#E06A4E"/>
      <ellipse cx="128" cy="256" rx="66" ry="14" fill="#FFD23F"/>
      <path d="M108,224 Q116,204 108,188 M136,220 Q144,200 136,184" stroke="#FFFFFF" stroke-width="5" fill="none" stroke-linecap="round" opacity="0.75"/>
      <!-- Dates Plate -->
      <ellipse cx="280" cy="300" rx="68" ry="22" fill="#FFF7E2"/>
      <ellipse cx="256" cy="292" rx="18" ry="12" fill="#7D3E1C"/>
      <ellipse cx="286" cy="288" rx="18" ry="12" fill="#6D3618"/>
      <ellipse cx="308" cy="298" rx="16" ry="11" fill="#8B4520"/>
    `;
  }

  function sceneStarDome() {
    return `
      <rect width="400" height="400" fill="#A9DEF9"/>
      ${cloud(80, 74, 0.78)}
      ${cloud(324, 86, 0.72)}
      <!-- Golden Finial -->
      <line x1="200" y1="110" x2="200" y2="54" stroke="#C88B14" stroke-width="8" stroke-linecap="round"/>
      <path d="M210,32 A22,22 0 1,0 222,68 A17,17 0 1,1 210,32 Z" fill="#FFD23F"/>
      <!-- Big Geometric Star Dome -->
      <path d="M56,282 Q56,102 200,102 Q344,102 344,282 Z" fill="#2FA8A0"/>
      <path d="M104,282 Q112,132 200,114 Q146,164 140,282 Z" fill="#52C5BD" opacity="0.45"/>
      <!-- 8-point Star Medallion -->
      <rect x="164" y="168" width="72" height="72" rx="6" fill="#F2C14E"/>
      <rect x="164" y="168" width="72" height="72" rx="6" fill="#F2C14E" transform="rotate(45 200 204)"/>
      <circle cx="200" cy="204" r="22" fill="#FFFDF5"/>
      <!-- Base Drum -->
      <rect x="44" y="278" width="312" height="122" fill="#FFF5DF"/>
      <rect x="44" y="274" width="312" height="18" fill="#F2C14E"/>
      <path d="M102,400 V336 Q130,308 158,336 V400 Z" fill="#5FA8D3"/>
      <path d="M242,400 V336 Q270,308 298,336 V400 Z" fill="#5FA8D3"/>
    `;
  }

  function sceneMasjidGarden() {
    return `
      <rect width="400" height="400" fill="#BCE8F7"/>
      <circle cx="84" cy="72" r="32" fill="#FFD23F"/>
      ${cloud(296, 68, 0.85)}
      <!-- Distant White Masjid -->
      <path d="M138,224 Q138,144 200,144 Q262,144 262,224 Z" fill="#2FA8A0"/>
      <rect x="116" y="220" width="168" height="76" fill="#FFFDF7"/>
      <path d="M178,296 V252 Q200,232 222,252 V296 Z" fill="#F2C14E"/>
      <!-- Lush Garden & Cypress Trees -->
      <ellipse cx="66" cy="216" rx="26" ry="74" fill="#3E8248"/>
      <ellipse cx="334" cy="216" rx="26" ry="74" fill="#3E8248"/>
      <path d="M-20,286 Q200,256 420,286 V420 H-20 Z" fill="#73B866"/>
      <path d="M172,294 L228,294 L268,400 L132,400 Z" fill="#F6E9D2"/>
      ${daisy(76, 336, 16, "#F48A9E", "#FFD23F")}
      ${daisy(118, 366, 14, "#FFFDF7", "#F2C14E")}
      ${daisy(322, 338, 16, "#F48A9E", "#FFD23F")}
      ${daisy(282, 368, 14, "#FFE8A3", "#E06A4E")}
    `;
  }

  function sceneOmarKufi() {
    return `
      <rect width="400" height="400" fill="#D5F2EC"/>
      <circle cx="200" cy="186" r="144" fill="#FFF8E6" opacity="0.72"/>
      <!-- Sunlit Desk -->
      <rect y="286" width="400" height="114" fill="#E3B583"/>
      <!-- Giant Embroidered Omani Kumma / Kufi Cap -->
      <path d="M84,280 Q84,104 200,104 Q316,104 316,280 Q200,312 84,280 Z" fill="#FFFDF5" stroke="#5A4230" stroke-width="8"/>
      <path d="M90,152 Q200,126 310,152" stroke="#3A6FA5" stroke-width="10" fill="none"/>
      <polygon points="122,204 146,174 170,204 146,234" fill="#2FA8A0"/>
      <polygon points="176,198 200,166 224,198 200,230" fill="#F2C14E"/>
      <polygon points="230,204 254,174 278,204 254,234" fill="#3A6FA5"/>
      <path d="M84,258 Q200,288 316,258" stroke="#2FA8A0" stroke-width="12" fill="none"/>
      <path d="M84,274 Q200,304 316,274" stroke="#D9A441" stroke-width="8" fill="none"/>
      <path d="${starPath(78, 86, 14, 6)}" fill="#F2C14E"/>
      <path d="${starPath(322, 86, 14, 6)}" fill="#2FA8A0"/>
    `;
  }

  // =========================================================================
  // 14 JOYFUL NATURE & ANIMAL SCENES
  // =========================================================================
  function sceneCow() {
    return `
      <rect width="400" height="400" fill="#A9DEF9"/>
      <rect y="0" width="400" height="220" fill="#C4ECFC"/>
      <circle cx="332" cy="68" r="36" fill="#FFE08A"/>
      <circle cx="332" cy="68" r="28" fill="#F2C14E"/>
      ${cloud(92, 66, 0.9)}
      ${cloud(236, 92, 0.72)}
      <path d="M-20,248 Q100,192 220,236 T420,224 L420,420 L-20,420 Z" fill="#8CC97E"/>
      <path d="M-20,282 Q130,244 270,278 T420,264 L420,420 L-20,420 Z" fill="#6FB365"/>
      <path d="M-20,328 Q160,304 420,330 L420,420 L-20,420 Z" fill="#5A9D54"/>
      <g fill="#D7A876">
        <rect x="0" y="218" width="400" height="10" rx="4"/>
        <rect x="0" y="242" width="400" height="10" rx="4"/>
        <rect x="18" y="204" width="14" height="58" rx="4"/>
        <rect x="86" y="204" width="14" height="58" rx="4"/>
        <rect x="300" y="204" width="14" height="58" rx="4"/>
        <rect x="366" y="204" width="14" height="58" rx="4"/>
      </g>
      <ellipse cx="204" cy="336" rx="108" ry="18" fill="rgba(35,65,30,0.22)"/>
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
      <ellipse cx="206" cy="236" rx="92" ry="58" fill="#FFF8EE"/>
      <path d="M180,188 Q216,178 232,208 Q224,234 196,226 Q172,216 180,188 Z" fill="#7B5038"/>
      <ellipse cx="256" cy="242" rx="28" ry="20" fill="#7B5038"/>
      <circle cx="144" cy="252" r="16" fill="#7B5038"/>
      <g transform="translate(124,186)">
        <ellipse cx="-44" cy="-24" rx="20" ry="11" transform="rotate(-24 -44 -24)" fill="#FFF8EE"/>
        <ellipse cx="44" cy="-24" rx="20" ry="11" transform="rotate(24 44 -24)" fill="#FFF8EE"/>
        <ellipse cx="0" cy="0" rx="48" ry="44" fill="#FFF8EE"/>
        <ellipse cx="-18" cy="-22" rx="20" ry="15" fill="#7B5038"/>
        <circle cx="-17" cy="-6" r="10.5" fill="#FFFFFF"/><circle cx="17" cy="-6" r="10.5" fill="#FFFFFF"/>
        <circle cx="-16" cy="-5" r="7" fill="#3B2314"/><circle cx="16" cy="-5" r="7" fill="#3B2314"/>
        <ellipse cx="0" cy="18" rx="30" ry="19" fill="#FAD2C8"/>
        <path d="M-12,26 Q0,34 12,26" fill="none" stroke="#9A5B50" stroke-width="3.2" stroke-linecap="round"/>
      </g>
      ${daisy(56, 326, 11)}
      ${daisy(354, 344, 12)}
    `;
  }

  function sceneHoneybee() {
    return `
      <rect width="400" height="400" fill="#BCE8F7"/>
      <circle cx="72" cy="68" r="34" fill="#FFD23F"/>
      ${cloud(300, 74, 0.85)}
      <path d="M-20,300 Q200,264 420,300 V420 H-20 Z" fill="#73B866"/>
      ${daisy(96, 304, 34, "#FFFDF7", "#F2C14E")}
      ${daisy(304, 316, 30, "#FFE0F0", "#FFD23F")}
      <!-- Cheerful Honeybee -->
      <ellipse cx="176" cy="136" rx="30" ry="44" transform="rotate(-24 176 136)" fill="#FFFFFF" opacity="0.85"/>
      <ellipse cx="228" cy="136" rx="30" ry="44" transform="rotate(24 228 136)" fill="#FFFFFF" opacity="0.85"/>
      <ellipse cx="204" cy="196" rx="74" ry="52" fill="#FFD23F"/>
      <rect x="172" y="148" width="22" height="96" rx="8" fill="#3B2414"/>
      <rect x="214" y="148" width="22" height="96" rx="8" fill="#3B2414"/>
      <circle cx="136" cy="186" r="34" fill="#FFD23F"/>
      <circle cx="126" cy="180" r="8" fill="#1E1B18"/>
      <circle cx="124" cy="177" r="2.8" fill="#FFFFFF"/>
      <path d="M118,198 Q128,208 140,198" fill="none" stroke="#3B2414" stroke-width="4" stroke-linecap="round"/>
    `;
  }

  function sceneFishPond() {
    return `
      <rect width="400" height="400" fill="#7BD6EC"/>
      <ellipse cx="200" cy="210" rx="176" ry="152" fill="#46B8D6"/>
      <!-- Lily Pads -->
      <circle cx="92" cy="112" r="46" fill="#5DB854"/>
      <polygon points="92,112 138,94 138,130" fill="#46B8D6"/>
      <circle cx="316" cy="300" r="48" fill="#5DB854"/>
      <polygon points="316,300 270,282 270,318" fill="#46B8D6"/>
      ${daisy(92, 102, 18, "#FFB6C8", "#FFD23F")}
      <!-- Happy Orange Fish -->
      <path d="M264,194 L326,154 L326,234 Z" fill="#FF7B3B"/>
      <ellipse cx="204" cy="194" rx="74" ry="48" fill="#FF8F40"/>
      <path d="M196,148 Q224,194 196,240" fill="none" stroke="#FFF4D4" stroke-width="14"/>
      <circle cx="160" cy="184" r="10" fill="#FFFFFF"/>
      <circle cx="158" cy="184" r="6" fill="#1E1B18"/>
      <path d="M140,204 Q152,214 166,204" fill="none" stroke="#7A2E0E" stroke-width="4" stroke-linecap="round"/>
      <!-- Bubbles -->
      <circle cx="110" cy="170" r="10" fill="#FFFFFF" opacity="0.7"/>
      <circle cx="94" cy="144" r="7" fill="#FFFFFF" opacity="0.65"/>
    `;
  }

  function sceneButterflyGarden() {
    return `
      <rect width="400" height="400" fill="#C2ECFC"/>
      <path d="M-20,308 Q200,268 420,308 V420 H-20 Z" fill="#78C268"/>
      ${daisy(82, 342, 18)}
      ${daisy(318, 346, 18, "#FFE8A3", "#F07156")}
      <!-- Symmetrical Colorful Butterfly -->
      <circle cx="128" cy="146" r="64" fill="#FF7B54"/>
      <circle cx="272" cy="146" r="64" fill="#FF7B54"/>
      <circle cx="136" cy="226" r="46" fill="#FFD23F"/>
      <circle cx="264" cy="226" r="46" fill="#FFD23F"/>
      <circle cx="122" cy="142" r="24" fill="#2FA8A0"/>
      <circle cx="278" cy="142" r="24" fill="#2FA8A0"/>
      <rect x="184" y="122" width="32" height="140" rx="16" fill="#5A3826"/>
      <circle cx="200" cy="112" r="22" fill="#5A3826"/>
      <circle cx="192" cy="108" r="5" fill="#FFFFFF"/>
      <circle cx="208" cy="108" r="5" fill="#FFFFFF"/>
      <path d="M190,94 Q170,64 156,72 M210,94 Q230,64 244,72" stroke="#5A3826" stroke-width="5" fill="none" stroke-linecap="round"/>
    `;
  }

  function sceneElephantSplash() {
    return `
      <rect width="400" height="400" fill="#B5E6FA"/>
      <circle cx="332" cy="70" r="34" fill="#FFD23F"/>
      <path d="M-20,288 Q200,260 420,288 V420 H-20 Z" fill="#75BC6B"/>
      <!-- Water Splash -->
      <path d="M108,166 Q94,102 62,126 M108,166 Q126,96 154,122" stroke="#46B8E8" stroke-width="10" fill="none" stroke-linecap="round"/>
      <circle cx="76" cy="96" r="8" fill="#FFFFFF"/>
      <circle cx="140" cy="92" r="8" fill="#FFFFFF"/>
      <!-- Baby Elephant -->
      <rect x="152" y="256" width="36" height="68" rx="14" fill="#8B9EC2"/>
      <rect x="234" y="256" width="36" height="68" rx="14" fill="#8B9EC2"/>
      <ellipse cx="216" cy="236" rx="76" ry="56" fill="#9BB0D4"/>
      <circle cx="152" cy="178" r="54" fill="#9BB0D4"/>
      <ellipse cx="214" cy="186" rx="48" ry="58" fill="#9BB0D4"/>
      <ellipse cx="216" cy="190" rx="28" ry="38" fill="#F2B8C6"/>
      <path d="M112,180 Q68,186 72,226 Q76,246 98,238 Q106,214 126,204 Z" fill="#9BB0D4"/>
      <circle cx="136" cy="168" r="10" fill="#FFFFFF"/>
      <circle cx="134" cy="168" r="6" fill="#1E1B18"/>
    `;
  }

  function sceneGiraffeTree() {
    return `
      <rect width="400" height="400" fill="#FFE6B8"/>
      <circle cx="80" cy="74" r="34" fill="#F2C14E"/>
      <path d="M-20,296 Q200,264 420,296 V420 H-20 Z" fill="#8CC97E"/>
      <!-- Acacia Tree -->
      <rect x="284" y="156" width="28" height="164" fill="#8C5824"/>
      <ellipse cx="298" cy="144" rx="88" ry="44" fill="#59A84E"/>
      <!-- Smiling Giraffe -->
      <rect x="122" y="264" width="22" height="72" rx="8" fill="#F9C73D"/>
      <rect x="192" y="264" width="22" height="72" rx="8" fill="#F9C73D"/>
      <ellipse cx="168" cy="246" rx="58" ry="38" fill="#F9C73D"/>
      <path d="M134,110 L172,110 L184,232 L134,232 Z" fill="#F9C73D"/>
      <circle cx="154" cy="162" r="10" fill="#B8621B"/>
      <circle cx="168" cy="204" r="12" fill="#B8621B"/>
      <circle cx="196" cy="246" r="14" fill="#B8621B"/>
      <ellipse cx="156" cy="100" rx="44" ry="32" fill="#F9C73D"/>
      <circle cx="166" cy="92" r="9" fill="#FFFFFF"/>
      <circle cx="166" cy="92" r="5.5" fill="#1E1B18"/>
      <path d="M134,112 Q146,122 158,112" fill="none" stroke="#6E3B10" stroke-width="4" stroke-linecap="round"/>
    `;
  }

  function scenePenguinIce() {
    return `
      <rect width="400" height="400" fill="#C6ECFC"/>
      <circle cx="72" cy="70" r="10" fill="#FFFFFF" opacity="0.8"/>
      <circle cx="320" cy="84" r="12" fill="#FFFFFF" opacity="0.8"/>
      <circle cx="240" cy="54" r="8" fill="#FFFFFF" opacity="0.8"/>
      <!-- Snowy Hill & Igloo -->
      <path d="M-20,288 Q200,256 420,288 V420 H-20 Z" fill="#F2FAFF"/>
      <path d="M224,292 Q224,184 316,184 Q408,184 408,292 Z" fill="#DCEFF9"/>
      <path d="M274,292 V246 Q304,224 334,246 V292 Z" fill="#6AA8C8"/>
      <!-- Cute Penguin -->
      <ellipse cx="122" cy="322" rx="28" ry="14" fill="#FF981A"/>
      <ellipse cx="186" cy="322" rx="28" ry="14" fill="#FF981A"/>
      <ellipse cx="154" cy="224" rx="68" ry="92" fill="#2D3846"/>
      <ellipse cx="154" cy="248" rx="48" ry="62" fill="#FFFFFF"/>
      <circle cx="132" cy="182" r="10" fill="#FFFFFF"/><circle cx="132" cy="182" r="6" fill="#1E1B18"/>
      <circle cx="176" cy="182" r="10" fill="#FFFFFF"/><circle cx="176" cy="182" r="6" fill="#1E1B18"/>
      <polygon points="136,198 172,198 154,222" fill="#FF981A"/>
    `;
  }

  function sceneFrogLily() {
    return `
      <rect width="400" height="400" fill="#A9DEF9"/>
      <rect y="220" width="400" height="180" fill="#46B8D6"/>
      <ellipse cx="200" cy="316" rx="144" ry="44" fill="#4DB346"/>
      ${daisy(312, 294, 24, "#FFA6C4", "#FFD23F")}
      <!-- Smiling Green Frog -->
      <circle cx="152" cy="154" r="36" fill="#59CC4E"/>
      <circle cx="248" cy="154" r="36" fill="#59CC4E"/>
      <ellipse cx="200" cy="236" rx="88" ry="72" fill="#59CC4E"/>
      <ellipse cx="200" cy="264" rx="60" ry="40" fill="#DDF7B5"/>
      <circle cx="152" cy="154" r="22" fill="#FFFFFF"/><circle cx="152" cy="154" r="12" fill="#1E1B18"/>
      <circle cx="248" cy="154" r="22" fill="#FFFFFF"/><circle cx="248" cy="154" r="12" fill="#1E1B18"/>
      <path d="M150,214 Q200,248 250,214" fill="none" stroke="#1E5C17" stroke-width="8" stroke-linecap="round"/>
    `;
  }

  function sceneBunnyCarrots() {
    return `
      <rect width="400" height="400" fill="#C4ECFC"/>
      <circle cx="326" cy="70" r="34" fill="#FFD23F"/>
      <path d="M-20,280 Q200,248 420,280 V420 H-20 Z" fill="#73B866"/>
      <!-- Carrots -->
      <polygon points="74,264 114,264 94,350" fill="#FF7B2E"/>
      <path d="M94,264 L78,234 M94,264 L110,234" stroke="#3E8E38" stroke-width="8" stroke-linecap="round"/>
      <polygon points="292,264 332,264 312,350" fill="#FF7B2E"/>
      <path d="M312,264 L296,234 M312,264 L328,234" stroke="#3E8E38" stroke-width="8" stroke-linecap="round"/>
      <!-- Fluffy White Bunny -->
      <ellipse cx="172" cy="108" rx="22" ry="54" transform="rotate(-10 172 108)" fill="#FFFDF9"/>
      <ellipse cx="228" cy="108" rx="22" ry="54" transform="rotate(10 228 108)" fill="#FFFDF9"/>
      <ellipse cx="172" cy="110" rx="11" ry="34" transform="rotate(-10 172 110)" fill="#F9B5C4"/>
      <ellipse cx="228" cy="110" rx="11" ry="34" transform="rotate(10 228 110)" fill="#F9B5C4"/>
      <ellipse cx="200" cy="264" rx="64" ry="58" fill="#FFFDF9"/>
      <circle cx="200" cy="186" r="54" fill="#FFFDF9"/>
      <circle cx="178" cy="180" r="10" fill="#1E1B18"/><circle cx="222" cy="180" r="10" fill="#1E1B18"/>
      <ellipse cx="200" cy="196" rx="10" ry="7" fill="#F27B9B"/>
    `;
  }

  function sceneSailboat() {
    return `
      <rect width="400" height="400" fill="#A9DEF9"/>
      <circle cx="84" cy="74" r="34" fill="#FFD23F"/>
      ${cloud(300, 74, 0.85)}
      <!-- Mast & Colorful Sails -->
      <rect x="194" y="84" width="12" height="176" fill="#8A5A2B"/>
      <polygon points="206,92 312,236 206,236" fill="#FF7B54"/>
      <polygon points="194,112 108,236 194,236" fill="#FFD23F"/>
      <!-- Boat Hull -->
      <path d="M88,248 L312,248 L280,308 L120,308 Z" fill="#2FA8A0"/>
      <rect x="104" y="258" width="192" height="14" fill="#FFFDF5"/>
      <!-- Gentle Ocean Waves -->
      <path d="M-20,294 Q80,270 180,294 T420,294 V420 H-20 Z" fill="#46A8E0"/>
      <path d="M-20,334 Q100,312 220,334 T420,334 V420 H-20 Z" fill="#2E8BC4"/>
    `;
  }

  function sceneHotAirBalloon() {
    return `
      <rect width="400" height="400" fill="#A9DEF9"/>
      ${cloud(82, 100, 0.88)}
      ${cloud(322, 140, 0.82)}
      ${cloud(110, 326, 0.9)}
      <!-- Basket & Ropes -->
      <line x1="168" y1="246" x2="176" y2="292" stroke="#8A5A2B" stroke-width="5"/>
      <line x1="232" y1="246" x2="224" y2="292" stroke="#8A5A2B" stroke-width="5"/>
      <rect x="166" y="290" width="68" height="48" rx="10" fill="#C47C42"/>
      <!-- Colorful Striped Balloon -->
      <circle cx="200" cy="154" r="96" fill="#FF6B54"/>
      <ellipse cx="200" cy="154" rx="60" ry="96" fill="#FFD23F"/>
      <ellipse cx="200" cy="154" rx="28" ry="96" fill="#2FA8A0"/>
    `;
  }

  function sceneRainbowHills() {
    return `
      <rect width="400" height="400" fill="#BCE8F7"/>
      <circle cx="326" cy="70" r="32" fill="#FFD23F"/>
      <!-- 6-Band Rainbow -->
      <path d="M36,280 A164,164 0 0,1 364,280" fill="none" stroke="#F25444" stroke-width="18"/>
      <path d="M54,280 A146,146 0 0,1 346,280" fill="none" stroke="#FF9B38" stroke-width="18"/>
      <path d="M72,280 A128,128 0 0,1 328,280" fill="none" stroke="#FFD23F" stroke-width="18"/>
      <path d="M90,280 A110,110 0 0,1 310,280" fill="none" stroke="#59C454" stroke-width="18"/>
      <path d="M108,280 A92,92 0 0,1 292,280" fill="none" stroke="#46A8E0" stroke-width="18"/>
      ${cloud(62, 266, 0.78)}
      ${cloud(338, 266, 0.78)}
      <!-- Rolling Green Meadow Hills -->
      <path d="M-20,284 Q120,234 260,284 T420,274 V420 H-20 Z" fill="#7AC26B"/>
      <path d="M-20,334 Q180,300 420,334 V420 H-20 Z" fill="#5CA654"/>
      ${daisy(116, 344, 14)}
      ${daisy(284, 348, 14, "#FFE8A3", "#F07156")}
    `;
  }

  function sceneAppleOrchard() {
    return `
      <rect width="400" height="400" fill="#BCE8F7"/>
      <circle cx="84" cy="70" r="32" fill="#FFD23F"/>
      <path d="M-20,296 Q200,264 420,296 V420 H-20 Z" fill="#75BC6B"/>
      <!-- Tree Trunk & Lush Canopy -->
      <rect x="172" y="196" width="56" height="136" rx="14" fill="#8C5824"/>
      <circle cx="136" cy="148" r="64" fill="#4EB348"/>
      <circle cx="264" cy="148" r="64" fill="#4EB348"/>
      <circle cx="200" cy="110" r="74" fill="#5EC958"/>
      <!-- Glossy Red Apples -->
      <circle cx="132" cy="146" r="18" fill="#F2483E"/>
      <circle cx="204" cy="108" r="18" fill="#F2483E"/>
      <circle cx="262" cy="152" r="18" fill="#F2483E"/>
      <circle cx="182" cy="176" r="18" fill="#F2483E"/>
      <!-- Harvest Basket -->
      <path d="M264,296 L352,296 L340,350 L276,350 Z" fill="#D99B58"/>
      <circle cx="294" cy="292" r="14" fill="#F2483E"/>
      <circle cx="322" cy="292" r="14" fill="#F2483E"/>
    `;
  }

  function sceneFriendlyWhale() {
    return `
      <rect width="400" height="400" fill="#B5E6FA"/>
      ${cloud(88, 72, 0.8)}
      <circle cx="326" cy="72" r="32" fill="#FFD23F"/>
      <!-- Water Spout -->
      <path d="M188,164 Q188,98 144,116 M188,164 Q188,98 232,116" stroke="#46B8E8" stroke-width="12" fill="none" stroke-linecap="round"/>
      <!-- Gentle Blue Whale -->
      <path d="M276,220 Q346,164 358,216 Q326,232 352,262 Q302,258 276,236 Z" fill="#3B82C4"/>
      <ellipse cx="192" cy="236" rx="108" ry="70" fill="#4692D6"/>
      <path d="M100,262 Q184,306 278,266 Q220,276 100,262 Z" fill="#D6F0FC"/>
      <circle cx="136" cy="224" r="11" fill="#FFFFFF"/>
      <circle cx="134" cy="224" r="6.5" fill="#1E1B18"/>
      <path d="M108,248 Q128,262 150,248" fill="none" stroke="#1E3F66" stroke-width="5" stroke-linecap="round"/>
      <!-- Ocean Waves -->
      <path d="M-20,294 Q100,266 220,294 T420,294 V420 H-20 Z" fill="#2E8BC4"/>
      <path d="M-20,338 Q120,316 260,338 T420,338 V420 H-20 Z" fill="#2270A6"/>
    `;
  }

  // 32 valid, distinct 4x4 picture puzzles (18 Islamic >56%, 14 nature/animal)
  window.LITTLE_OMAR_PUZZLES = [
    // Interleaved so toddlers enjoy a rich mix of Islamic & joyful nature puzzles right from level 1
    { id: "p01_masjid", islamic: true, title_en: "Masjid at Dawn", title_ar: "المسجد والهلال عند الفجر", complete_en: "Peaceful dawn at the masjid!", complete_ar: "فجرٌ هادئ في المسجد!", bg: "#FDE4B8", accent: "#2FA8A0", partition: PARTITIONS.P1, renderScene: sceneMasjid },
    { id: "p02_cow", islamic: false, title_en: "Kind Meadow Cow", title_ar: "بقرة المرج الطيبة", complete_en: "Alhamdulillah for Allah's gifts!", complete_ar: "الحمد لله على نعم الله!", bg: "#BCEEEB", accent: "#6FB365", partition: PARTITIONS.P2, renderScene: sceneCow },
    { id: "p03_kaaba", islamic: true, title_en: "Blessed Kaaba", title_ar: "الكعبة المشرفة", complete_en: "MashaAllah, the House of Allah!", complete_ar: "ما شاء الله، بيت الله الحرام!", bg: "#BCE8F7", accent: "#F2C14E", partition: PARTITIONS.P3, renderScene: sceneKaaba },
    { id: "p04_lanterns", islamic: true, title_en: "Starry Lanterns", title_ar: "فوانيس رمضان", complete_en: "Ramadan joy shines bright!", complete_ar: "فرحة رمضان تضيء الليل!", bg: "#D5EFFB", accent: "#F2C14E", partition: PARTITIONS.P4, renderScene: sceneLanterns },
    { id: "p05_honeybee", islamic: false, title_en: "Busy Honeybee", title_ar: "النحلة النشيطة", complete_en: "SubhanAllah for sweet honey!", complete_ar: "سبحان الله على العسل اللذيذ!", bg: "#BCE8F7", accent: "#FFD23F", partition: PARTITIONS.P5, renderScene: sceneHoneybee },
    { id: "p06_dates", islamic: true, title_en: "Sharing Dates", title_ar: "سلّة التمر والمشاركة", complete_en: "Sharing dates makes hearts happy!", complete_ar: "مشاركة التمر تُسعد القلوب!", bg: "#FCD8BA", accent: "#C8643C", partition: PARTITIONS.P6, renderScene: sceneDates },
    { id: "p07_prayer_mat", islamic: true, title_en: "Prayer Mat Corner", title_ar: "سجادة الصلاة", complete_en: "Ready for peaceful prayer!", complete_ar: "مستعدون للصلاة الجميلة!", bg: "#FBEAD0", accent: "#2FA8A0", partition: PARTITIONS.P7, renderScene: scenePrayerMat },
    { id: "p08_fish_pond", islamic: false, title_en: "Happy Fish Pond", title_ar: "بركة السمك", complete_en: "Splish splash in the pond!", complete_ar: "سبحان خالق الأسماك الجميلة!", bg: "#C4F0FA", accent: "#FF8F40", partition: PARTITIONS.P8, renderScene: sceneFishPond },
    { id: "p09_quran_rehal", islamic: true, title_en: "Quran on Rehal", title_ar: "القرآن الكريم", complete_en: "We love reading the Quran!", complete_ar: "نحب قراءة القرآن الكريم!", bg: "#DDF3F0", accent: "#2FA8A0", partition: PARTITIONS.P9, renderScene: sceneQuranRehal },
    { id: "p10_camel", islamic: true, title_en: "Friendly Camel", title_ar: "الواحة والجمل الصبور", complete_en: "SubhanAllah, what a wondrous world!", complete_ar: "سبحان الله، ما أجمل خلق الله!", bg: "#FFE08A", accent: "#D4955C", partition: PARTITIONS.P10, renderScene: sceneCamel },
    { id: "p11_butterfly", islamic: false, title_en: "Rainbow Butterfly", title_ar: "الفراشة الملونة", complete_en: "Look at those colorful wings!", complete_ar: "انظر إلى الأجنحة الملونة!", bg: "#C2ECFC", accent: "#FF7B54", partition: PARTITIONS.P11, renderScene: sceneButterflyGarden },
    { id: "p12_olive", islamic: true, title_en: "Olive Tree & Bird", title_ar: "شجرة الزيتون والطائر", complete_en: "We care for Allah's green earth!", complete_ar: "نحافظ على أرض الله الخضراء!", bg: "#C9EBB8", accent: "#5F995B", partition: PARTITIONS.P12, renderScene: sceneOlive },
    { id: "p13_tasbih", islamic: true, title_en: "Shining Tasbih", title_ar: "المسبحة الجميلة", complete_en: "SubhanAllah, Alhamdulillah!", complete_ar: "سبحان الله والحمد لله!", bg: "#FCECD2", accent: "#2FA8A0", partition: PARTITIONS.P1, renderScene: sceneTasbih },
    { id: "p14_elephant", islamic: false, title_en: "Playful Elephant", title_ar: "الفيل اللطيف", complete_en: "Splashy fun in the sun!", complete_ar: "مرح جميل تحت الشمس!", bg: "#B5E6FA", accent: "#8B9EC2", partition: PARTITIONS.P2, renderScene: sceneElephantSplash },
    { id: "p15_minaret", islamic: true, title_en: "Minaret Courtyard", title_ar: "ساحة المئذنة", complete_en: "Peaceful courtyard fountain!", complete_ar: "نافورة الساحة الهادئة!", bg: "#A9DEF9", accent: "#2FA8A0", partition: PARTITIONS.P3, renderScene: sceneMinaretCourtyard },
    { id: "p16_eid_hilal", islamic: true, title_en: "Eid Crescent Night", title_ar: "هلال العيد", complete_en: "Eid Mubarak! So joyful!", complete_ar: "عيد مبارك وسعيد!", bg: "#D5E2FA", accent: "#FFD23F", partition: PARTITIONS.P4, renderScene: sceneEidHilal },
    { id: "p17_giraffe", islamic: false, title_en: "Tall Giraffe", title_ar: "الزرافة الطويلة", complete_en: "Reaching high to the treetops!", complete_ar: "تصل عالياً إلى أوراق الشجر!", bg: "#FFE6B8", accent: "#F9C73D", partition: PARTITIONS.P5, renderScene: sceneGiraffeTree },
    { id: "p18_zamzam", islamic: true, title_en: "Zamzam Pitcher", title_ar: "إبريق زمزم", complete_en: "Refreshing blessed Zamzam water!", complete_ar: "ماء زمزم المبارك المنعش!", bg: "#D5EFFB", accent: "#F2C14E", partition: PARTITIONS.P6, renderScene: sceneZamzamWell },
    { id: "p19_penguin", islamic: false, title_en: "Cozy Penguin", title_ar: "البطريق اللطيف", complete_en: "Waddle waddle in the snow!", complete_ar: "يمرح البطريق في الثلج!", bg: "#C6ECFC", accent: "#FF981A", partition: PARTITIONS.P7, renderScene: scenePenguinIce },
    { id: "p20_drum", islamic: true, title_en: "Ramadan Drum", title_ar: "طبلة المسحراتي", complete_en: "Boom boom! Time for suhoor!", complete_ar: "وقت السحور المبارك!", bg: "#D5E0F7", accent: "#E05242", partition: PARTITIONS.P8, renderScene: sceneRamadanDrum },
    { id: "p21_frog", islamic: false, title_en: "Smiling Frog", title_ar: "الضفدع السعيد", complete_en: "Ribbit! Happy on the lily pad!", complete_ar: "ضفدع سعيد على ورقة الماء!", bg: "#A9DEF9", accent: "#59CC4E", partition: PARTITIONS.P9, renderScene: sceneFrogLily },
    { id: "p22_arch", islamic: true, title_en: "Mosaic Masjid Arch", title_ar: "قوس المسجد", complete_en: "What a lovely sunny arch!", complete_ar: "ما أجمل هذا القوس المشرق!", bg: "#D5F2EC", accent: "#2FA8A0", partition: PARTITIONS.P10, renderScene: sceneMasjidArch },
    { id: "p23_bunny", islamic: false, title_en: "Bunny's Carrots", title_ar: "الأرنب والجزر", complete_en: "Hop hop in the garden!", complete_ar: "يقفز الأرنب في الحديقة!", bg: "#C4ECFC", accent: "#FF7B2E", partition: PARTITIONS.P11, renderScene: sceneBunnyCarrots },
    { id: "p24_iftar", islamic: true, title_en: "Iftar Table Joy", title_ar: "مائدة الإفطار", complete_en: "Bismillah! Time to share iftar!", complete_ar: "بسم الله! وقت الإفطار!", bg: "#FFE8C2", accent: "#E06A4E", partition: PARTITIONS.P12, renderScene: sceneIftarFeast },
    { id: "p25_sailboat", islamic: false, title_en: "Sunny Sailboat", title_ar: "القارب الشراعي", complete_en: "Sailing across the blue sea!", complete_ar: "يبحر القارب في البحر الأزرق!", bg: "#A9DEF9", accent: "#FF7B54", partition: PARTITIONS.P1, renderScene: sceneSailboat },
    { id: "p26_star_dome", islamic: true, title_en: "Golden Star Dome", title_ar: "القبة الذهبية", complete_en: "Shining dome under the sky!", complete_ar: "قبة مشرقة تحت السماء!", bg: "#A9DEF9", accent: "#F2C14E", partition: PARTITIONS.P2, renderScene: sceneStarDome },
    { id: "p27_balloon", islamic: false, title_en: "Hot Air Balloon", title_ar: "المنطاد الملون", complete_en: "Floating high in the clouds!", complete_ar: "يحلق عالياً بين الغيوم!", bg: "#A9DEF9", accent: "#FF6B54", partition: PARTITIONS.P3, renderScene: sceneHotAirBalloon },
    { id: "p28_masjid_garden", islamic: true, title_en: "Masjid Rose Garden", title_ar: "حديقة المسجد", complete_en: "Flowers bloom by the masjid!", complete_ar: "تتفتح الورود حول المسجد!", bg: "#BCE8F7", accent: "#73B866", partition: PARTITIONS.P4, renderScene: sceneMasjidGarden },
    { id: "p29_rainbow", islamic: false, title_en: "Rainbow Over Hills", title_ar: "قوس قزح فوق التلال", complete_en: "Look at the bright rainbow!", complete_ar: "ما أجمل ألوان قوس قزح!", bg: "#BCE8F7", accent: "#59C454", partition: PARTITIONS.P5, renderScene: sceneRainbowHills },
    { id: "p30_omar_kufi", islamic: true, title_en: "Omar's Kufi Cap", title_ar: "كمة عمر الصغير", complete_en: "MashaAllah, Little Omar's cap!", complete_ar: "ما شاء الله، كمة عمر الجميلة!", bg: "#D5F2EC", accent: "#2FA8A0", partition: PARTITIONS.P6, renderScene: sceneOmarKufi },
    { id: "p31_apple_tree", islamic: false, title_en: "Red Apple Tree", title_ar: "شجرة التفاح", complete_en: "Sweet red apples to share!", complete_ar: "تفاح أحمر لذيذ للمشاركة!", bg: "#BCE8F7", accent: "#F2483E", partition: PARTITIONS.P7, renderScene: sceneAppleOrchard },
    { id: "p32_whale", islamic: false, title_en: "Friendly Whale", title_ar: "الحوت اللطيف", complete_en: "SubhanAllah for the big ocean!", complete_ar: "سبحان خالق البحار الواسعة!", bg: "#B5E6FA", accent: "#4692D6", partition: PARTITIONS.P8, renderScene: sceneFriendlyWhale }
  ];

  window.LittleOmarPuzzleArt = {
    pieceRectsSVG,
    pieceClipSVG,
    pieceBounds,
    totalPuzzles: window.LITTLE_OMAR_PUZZLES.length,
    islamicPuzzles: window.LITTLE_OMAR_PUZZLES.filter(p => p.islamic).length
  };
})();
