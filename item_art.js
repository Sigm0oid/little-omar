// Complete 100-item sunlit-pastel flat/soft-lit SVG library for Little Omar (Ages 2–5).
// Strictly ZERO emojis as game art. NO faces on objects, books, furniture, food, sky, or plants.
// Friendly faces appear ONLY on human characters and animals.
(function () {
  function personHead(cx, cy, skin = "#E5B28A", hair = "#5A3520", mood = "happy", r = 18) {
    const mouth = mood === "happy"
      ? `<path d="M${cx - 6},${cy + 6} Q${cx},${cy + 12} ${cx + 6},${cy + 6}" stroke="#8C4332" stroke-width="2.6" fill="none" stroke-linecap="round"/>`
      : mood === "shout"
      ? `<ellipse cx="${cx}" cy="${cy + 7}" rx="5" ry="6" fill="#A23E3E"/>`
      : mood === "sad"
      ? `<path d="M${cx - 6},${cy + 10} Q${cx},${cy + 4} ${cx + 6},${cy + 10}" stroke="#8C4332" stroke-width="2.4" fill="none" stroke-linecap="round"/>`
      : mood === "calm"
      ? `<path d="M${cx - 5},${cy + 7} Q${cx},${cy + 9} ${cx + 5},${cy + 7}" stroke="#8C4332" stroke-width="2.4" fill="none" stroke-linecap="round"/>`
      : `<path d="M${cx - 6},${cy + 8} Q${cx},${cy + 7} ${cx + 6},${cy + 8}" stroke="#8C4332" stroke-width="2.4" fill="none" stroke-linecap="round"/>`;
    const eyes = mood === "calm"
      ? `<path d="M${cx - 9},${cy - 1} Q${cx - 6},${cy + 2} ${cx - 3},${cy - 1}" stroke="#3B2314" stroke-width="2.2" fill="none" stroke-linecap="round"/>
         <path d="M${cx + 3},${cy - 1} Q${cx + 6},${cy + 2} ${cx + 9},${cy - 1}" stroke="#3B2314" stroke-width="2.2" fill="none" stroke-linecap="round"/>`
      : `<circle cx="${cx - 6}" cy="${cy - 1}" r="2.7" fill="#3B2314"/>
         <circle cx="${cx + 6}" cy="${cy - 1}" r="2.7" fill="#3B2314"/>
         <circle cx="${cx - 7}" cy="${cy - 2}" r="1" fill="#FFF"/>
         <circle cx="${cx + 5}" cy="${cy - 2}" r="1" fill="#FFF"/>`;
    return `<circle cx="${cx}" cy="${cy - 5}" r="${r}" fill="${hair}"/>
      <circle cx="${cx}" cy="${cy}" r="${r - 1}" fill="${skin}"/>
      <path d="M${cx - r + 2},${cy - 6} Q${cx},${cy - r - 3} ${cx + r - 2},${cy - 6} Q${cx},${cy - 12} ${cx - r + 2},${cy - 6} Z" fill="${hair}"/>
      <ellipse cx="${cx - 10}" cy="${cy + 4}" rx="4" ry="2.5" fill="#F4978E" opacity="0.5"/>
      <ellipse cx="${cx + 10}" cy="${cy + 4}" rx="4" ry="2.5" fill="#F4978E" opacity="0.5"/>
      ${eyes}${mouth}`;
  }

  function animalFace(cx, cy, s = 0.7) {
    return `<g transform="translate(${cx},${cy}) scale(${s})">
      <circle cx="-11" cy="-3" r="4.5" fill="#3B2314"/>
      <circle cx="11" cy="-3" r="4.5" fill="#3B2314"/>
      <circle cx="-12.5" cy="-4.5" r="1.6" fill="#FFF"/>
      <circle cx="9.5" cy="-4.5" r="1.6" fill="#FFF"/>
      <ellipse cx="0" cy="3" rx="4.5" ry="3" fill="#5A3520"/>
      <path d="M-5,7 Q0,12 5,7" stroke="#5A3520" stroke-width="2.6" fill="none" stroke-linecap="round"/>
    </g>`;
  }

  function book(color, spine, stripe = "#FFF6E3") {
    return `<rect x="20" y="14" width="60" height="72" rx="10" fill="${color}"/>
      <rect x="20" y="14" width="14" height="72" rx="6" fill="${spine}"/>
      <rect x="40" y="26" width="30" height="9" rx="4.5" fill="${stripe}" opacity="0.9"/>
      <rect x="40" y="42" width="22" height="6" rx="3" fill="${stripe}" opacity="0.65"/>
      <rect x="40" y="64" width="28" height="8" rx="4" fill="#FFFFFF" opacity="0.28"/>`;
  }

  function waterDrop(color = "#5FA8D3") {
    return `<path d="M50,12 Q84,48 80,68 A30,30 0 0,1 20,68 Q16,48 50,12 Z" fill="${color}"/>
      <ellipse cx="38" cy="62" rx="5" ry="11" fill="#FFFFFF" opacity="0.5" transform="rotate(14 38 62)"/>`;
  }

  function stopSlash() {
    return `<circle cx="76" cy="76" r="15" fill="#FFFDF7"/>
      <circle cx="76" cy="76" r="12" fill="none" stroke="#C8643C" stroke-width="4"/>
      <line x1="68" y1="68" x2="84" y2="84" stroke="#C8643C" stroke-width="4" stroke-linecap="round"/>`;
  }

  const ICONS = {
    // ===== LEVEL 1: Tidy Bookshelf (NO Quran in toy tray) =====
    "Story Book": book("#5FA8D3", "#3D7EA6"),
    "Nature Book": `${book("#88B87E", "#5F995B")}<path d="M55,54 C64,58 66,68 55,74 C44,68 46,58 55,54 Z" fill="#FFF6E3"/>`,
    "Color Book": `${book("#F2C14E", "#D69E2E")}<circle cx="48" cy="64" r="6" fill="#F07156"/><circle cx="62" cy="64" r="6" fill="#2FA8A0"/>`,
    "ABC Book": `${book("#F07156", "#C84B32")}<text x="54" y="69" font-family="Nunito,sans-serif" font-weight="900" font-size="22" text-anchor="middle" fill="#FFF6E3">A</text>`,
    "Notebook": `${book("#9B86C4", "#735CA1")}<line x1="40" y1="54" x2="70" y2="54" stroke="#FFF" stroke-width="3" opacity="0.6" stroke-linecap="round"/><line x1="40" y1="64" x2="64" y2="64" stroke="#FFF" stroke-width="3" opacity="0.6" stroke-linecap="round"/>`,
    "Toy Car": `<path d="M22,58 L30,36 Q34,28 46,28 L64,28 Q74,28 78,40 L86,58 Z" fill="#F07156"/>
      <rect x="10" y="52" width="80" height="22" rx="10" fill="#C8643C"/>
      <path d="M35,34 L63,34 L69,50 L30,50 Z" fill="#DDF3FA"/>
      <circle cx="30" cy="74" r="11" fill="#3B2314"/><circle cx="30" cy="74" r="4.8" fill="#FFF6E3"/>
      <circle cx="70" cy="74" r="11" fill="#3B2314"/><circle cx="70" cy="74" r="4.8" fill="#FFF6E3"/>
      <circle cx="84" cy="61" r="4" fill="#F2C14E"/>`,
    "Block": `<polygon points="50,18 82,34 50,50 18,34" fill="#FFE8A3"/>
      <polygon points="18,34 50,50 50,84 18,68" fill="#F2C14E"/>
      <polygon points="82,34 50,50 50,84 82,68" fill="#D69E2E"/>
      <circle cx="34" cy="54" r="5" fill="#FFF6E3" opacity="0.5"/>`,
    "Teddy": `<circle cx="30" cy="28" r="12" fill="#C89364"/><circle cx="70" cy="28" r="12" fill="#C89364"/>
      <circle cx="30" cy="28" r="6" fill="#E8C39E"/><circle cx="70" cy="28" r="6" fill="#E8C39E"/>
      <circle cx="50" cy="54" r="30" fill="#C89364"/>
      <ellipse cx="50" cy="64" rx="14" ry="11" fill="#F2DFC6"/>
      ${animalFace(50, 56, 0.72)}`,
    "Ball": `<circle cx="50" cy="50" r="35" fill="#FFFDF7" stroke="#E5DEC9" stroke-width="2"/>
      <path d="M50,15 A35,35 0 0,1 85,50 L50,50 Z" fill="#2FA8A0"/>
      <path d="M15,50 A35,35 0 0,1 50,15 L50,50 Z" fill="#F2C14E"/>
      <path d="M50,85 A35,35 0 0,1 15,50 L50,50 Z" fill="#F07156"/>
      <circle cx="50" cy="50" r="9" fill="#FFFDF7"/>`,
    "Yo-Yo": `<circle cx="50" cy="56" r="29" fill="#2FA8A0"/>
      <circle cx="50" cy="56" r="17" fill="#5CC7C0"/>
      <circle cx="50" cy="56" r="6" fill="#F2C14E"/>
      <path d="M50,27 Q58,10 74,14" stroke="#C8643C" stroke-width="4" fill="none" stroke-linecap="round"/>`,

    // ===== LEVEL 2: Clean After Play =====
    "Socks": `<path d="M36,16 L58,16 L58,56 L78,66 Q86,74 74,84 Q64,90 50,82 L36,70 Z" fill="#F4978E"/>
      <rect x="34" y="16" width="26" height="12" rx="4" fill="#FFFDF7"/>
      <rect x="36" y="34" width="22" height="6" fill="#F2C14E"/>`,
    "T-Shirt": `<path d="M30,22 L12,38 L24,52 L32,46 L32,84 L68,84 L68,46 L76,52 L88,38 L70,22 Q50,34 30,22 Z" fill="#2FA8A0"/>
      <path d="M40,26 Q50,36 60,26" stroke="#1F7F78" stroke-width="4" fill="none" stroke-linecap="round"/>
      <polygon points="50,46 53,54 61,55 55,60 57,68 50,64 43,68 45,60 39,55 47,54" fill="#F2C14E"/>`,
    "Shorts": `<path d="M24,26 L76,26 L82,76 L56,76 L50,52 L44,76 L18,76 Z" fill="#5FA8D3"/>
      <rect x="24" y="24" width="52" height="10" rx="4" fill="#3D7EA6"/>
      <circle cx="50" cy="30" r="3" fill="#FFF6E3"/>`,
    "Gloves": `<path d="M30,82 L30,44 A8,8 0 0,1 46,44 L46,30 A7,7 0 0,1 60,30 L60,38 A7,7 0 0,1 74,38 L74,62 Q74,84 52,84 Z" fill="#88B87E"/>
      <rect x="28" y="72" width="46" height="12" rx="6" fill="#5F995B"/>`,
    "Cap": `<path d="M22,58 A28,28 0 0,1 78,58 Z" fill="#F07156"/>
      <ellipse cx="64" cy="60" rx="26" ry="8" fill="#C84B32"/>
      <circle cx="50" cy="28" r="5" fill="#F2C14E"/>`,
    "Train": `<rect x="18" y="34" width="64" height="36" rx="10" fill="#5FA8D3"/>
      <rect x="52" y="18" width="28" height="22" rx="6" fill="#F2C14E"/>
      <rect x="26" y="20" width="12" height="16" rx="4" fill="#C8643C"/>
      <circle cx="34" cy="74" r="10" fill="#3B2314"/><circle cx="34" cy="74" r="4" fill="#FFF"/>
      <circle cx="66" cy="74" r="10" fill="#3B2314"/><circle cx="66" cy="74" r="4" fill="#FFF"/>`,
    "Dino Toy": `<path d="M24,78 Q22,44 46,36 Q52,18 68,20 Q80,22 80,36 Q80,46 66,46 L66,78 Z" fill="#88B87E"/>
      <circle cx="66" cy="30" r="3" fill="#3B2314"/><circle cx="65" cy="29" r="1" fill="#FFF"/>
      <path d="M32,48 L24,42 M38,40 L32,32 M48,34 L46,24" stroke="#5F995B" stroke-width="5" stroke-linecap="round"/>
      <rect x="34" y="72" width="10" height="14" rx="4" fill="#88B87E"/>
      <rect x="54" y="72" width="10" height="14" rx="4" fill="#88B87E"/>`,
    "Puzzle": `<path d="M22,26 H44 A8,8 0 0,1 60,26 H78 V46 A8,8 0 0,1 78,62 V80 H22 V62 A8,8 0 0,0 22,46 Z" fill="#F2C14E"/>
      <circle cx="52" cy="52" r="10" fill="#FFE8A3" opacity="0.6"/>`,
    "Drum": `<rect x="22" y="34" width="56" height="44" rx="8" fill="#F07156"/>
      <ellipse cx="50" cy="34" rx="28" ry="10" fill="#FFF6E3"/>
      <path d="M24,48 L50,68 L76,48" stroke="#F2C14E" stroke-width="5" fill="none" stroke-linejoin="round"/>`,
    "Kite": `<polygon points="50,12 82,46 50,82 18,46" fill="#F2C14E"/>
      <polygon points="50,12 82,46 50,46" fill="#F07156"/>
      <polygon points="50,46 50,82 18,46" fill="#2FA8A0"/>
      <path d="M50,82 Q42,90 54,94" stroke="#6B4E3B" stroke-width="3.5" fill="none" stroke-linecap="round"/>`,

    // ===== LEVEL 3: Kind Heart Choices =====
    "Smile": `${personHead(50, 50, "#E5B28A", "#5A3520", "happy", 26)}`,
    "Shout": `${personHead(44, 52, "#E5B28A", "#5A3520", "shout", 22)}
      <path d="M74,36 L86,28 M76,50 L90,50 M74,64 L86,72" stroke="#C8643C" stroke-width="4" stroke-linecap="round"/>`,
    "Share": `<circle cx="34" cy="48" r="14" fill="#F07156"/>
      <circle cx="66" cy="48" r="14" fill="#2FA8A0"/>
      <path d="M24,68 Q50,86 76,68" stroke="#E5B28A" stroke-width="10" fill="none" stroke-linecap="round"/>
      <path d="M50,36 C38,24 38,14 46,12 C49,11 50,15 50,15 C50,15 51,11 54,12 C62,14 62,24 50,36 Z" fill="#F2C14E"/>`,
    "Litter": `<path d="M36,44 L64,44 L60,82 L40,82 Z" fill="#7EA3B8"/>
      <rect x="30" y="34" width="40" height="10" rx="5" fill="#A5C3D4"/>
      <circle cx="70" cy="24" r="9" fill="#E8DEC8"/>
      ${stopSlash()}`,
    "Hug Mom": `${personHead(36, 48, "#E5B28A", "#4D2C19", "happy", 16)}
      ${personHead(64, 54, "#E5B28A", "#5A3520", "happy", 14)}
      <path d="M26,76 Q50,62 74,76" stroke="#2FA8A0" stroke-width="12" fill="none" stroke-linecap="round"/>`,
    "Grab Toy": `<rect x="34" y="36" width="32" height="32" rx="8" fill="#F2C14E"/>
      <path d="M16,52 L34,52 M84,52 L66,52" stroke="#E5B28A" stroke-width="10" stroke-linecap="round"/>
      ${stopSlash()}`,
    "Be Gentle": `<g fill="#F4978E"><circle cx="50" cy="28" r="14"/><circle cx="70" cy="44" r="14"/>
      <circle cx="63" cy="68" r="14"/><circle cx="37" cy="68" r="14"/><circle cx="30" cy="44" r="14"/></g>
      <circle cx="50" cy="49" r="15" fill="#F2C14E"/>`,
    "Tease": `${personHead(44, 50, "#E5B28A", "#5A3520", "sad", 22)}${stopSlash()}`,
    "Help Friend": `${personHead(34, 42, "#E5B28A", "#5A3520", "happy", 14)}
      ${personHead(66, 42, "#D69E74", "#3B2314", "happy", 14)}
      <path d="M28,68 L72,68" stroke="#2FA8A0" stroke-width="12" stroke-linecap="round"/>
      <circle cx="50" cy="68" r="7" fill="#F2C14E"/>`,
    "Push": `<rect x="18" y="34" width="24" height="44" rx="10" fill="#C8643C" opacity="0.8"/>
      <path d="M44,54 H78 M68,42 L80,54 L68,66" stroke="#C8643C" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      ${stopSlash()}`,

    // ===== LEVEL 4: Bismillah & Alhamdulillah =====
    "First bite": `<path d="M50,26 C32,16 14,32 18,58 C22,82 38,92 50,86 C62,92 78,82 82,58 C86,32 68,16 50,26 Z" fill="#E35D52"/>
      <path d="M50,22 Q54,10 58,8" stroke="#6B3E26" stroke-width="5" fill="none" stroke-linecap="round"/>
      <ellipse cx="64" cy="22" rx="10" ry="5" fill="#88B87E" transform="rotate(-24 64 22)"/>`,
    "Cup finished": `<path d="M28,24 L72,24 L66,82 Q50,88 34,82 Z" fill="#DDF3FA" stroke="#A5C3D4" stroke-width="3"/>
      <ellipse cx="50" cy="24" rx="22" ry="6" fill="#FFFFFF"/>
      <path d="M36,70 Q50,76 64,70" stroke="#FFFDF7" stroke-width="8" fill="none" stroke-linecap="round"/>`,
    "Start soup": `<path d="M18,50 H82 Q78,84 50,84 Q22,84 18,50 Z" fill="#C8643C"/>
      <ellipse cx="50" cy="50" rx="32" ry="9" fill="#F2C14E"/>
      <path d="M38,34 Q34,24 40,18 M50,32 Q46,22 52,16 M62,34 Q58,24 64,18" stroke="#E8DEC8" stroke-width="4" fill="none" stroke-linecap="round"/>`,
    "Sunny day": `<g stroke="#E6A92E" stroke-width="6" stroke-linecap="round">
        <path d="M50,10 V20 M50,80 V90 M10,50 H20 M80,50 H90 M22,22 L29,29 M71,71 L78,78 M78,22 L71,29 M29,71 L22,78"/>
      </g><circle cx="50" cy="50" r="24" fill="#F2C14E"/>`,
    "Open book": `<path d="M50,30 Q30,20 14,28 V76 Q30,68 50,78 Z" fill="#FFFDF7" stroke="#2FA8A0" stroke-width="4"/>
      <path d="M50,30 Q70,20 86,28 V76 Q70,68 50,78 Z" fill="#FFFDF7" stroke="#2FA8A0" stroke-width="4"/>
      <line x1="24" y1="42" x2="40" y2="42" stroke="#D8CCB4" stroke-width="4" stroke-linecap="round"/>
      <line x1="60" y1="42" x2="76" y2="42" stroke="#D8CCB4" stroke-width="4" stroke-linecap="round"/>`,
    "Finished game": `<polygon points="50,14 60,38 86,40 66,56 72,82 50,68 28,82 34,56 14,40 40,38" fill="#F2C14E"/>
      <circle cx="24" cy="22" r="5" fill="#F07156"/><circle cx="78" cy="24" r="5" fill="#2FA8A0"/>`,
    "Start trip": `<path d="M22,58 L30,38 Q34,30 46,30 L64,30 Q74,30 78,42 L86,58 Z" fill="#2FA8A0"/>
      <rect x="10" y="52" width="80" height="22" rx="10" fill="#1F7F78"/>
      <path d="M35,36 L63,36 L69,50 L30,50 Z" fill="#DDF3FA"/>
      <circle cx="30" cy="74" r="10" fill="#3B2314"/><circle cx="70" cy="74" r="10" fill="#3B2314"/>`,
    "Good sleep": `<path d="M62,18 A30,30 0 1,0 80,68 A24,24 0 1,1 62,18 Z" fill="#F2C14E"/>
      <polygon points="72,26 75,34 83,35 77,40 79,48 72,44 65,48 67,40 61,35 69,34" fill="#FFE8A3"/>`,
    "Drink water": `<path d="M28,24 L72,24 L66,82 Q50,88 34,82 Z" fill="#5FA8D3"/>
      <ellipse cx="50" cy="24" rx="22" ry="6" fill="#A5D8E8"/>
      <path d="M40,36 L38,70" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round" opacity="0.45"/>`,
    "New gift": `<rect x="20" y="40" width="60" height="44" rx="10" fill="#F2C14E"/>
      <rect x="14" y="26" width="72" height="16" rx="6" fill="#FFE8A3"/>
      <rect x="44" y="26" width="12" height="58" fill="#F07156"/>
      <circle cx="42" cy="20" r="8" fill="#F07156"/><circle cx="58" cy="20" r="8" fill="#F07156"/>`,

    // ===== LEVEL 5: Kitchen Helpers (Compost food scraps!) =====
    "Banana": `<path d="M74,18 C88,52 60,92 18,76 C14,74 14,68 18,66 C44,68 62,48 68,18 Z" fill="#F2C14E"/>
      <path d="M72,22 L78,24 L74,30 Z" fill="#6B4E3B"/>`,
    "Orange": `<ellipse cx="42" cy="20" rx="12" ry="6" fill="#88B87E" transform="rotate(-24 42 20)"/>
      <circle cx="50" cy="54" r="32" fill="#F49A3F"/>
      <ellipse cx="38" cy="42" rx="6" ry="11" fill="#FFF" opacity="0.35" transform="rotate(-22 38 42)"/>`,
    "Grapes": `<g fill="#8E6BBF"><circle cx="38" cy="38" r="14"/><circle cx="62" cy="38" r="14"/>
      <circle cx="32" cy="58" r="14"/><circle cx="50" cy="58" r="14"/><circle cx="68" cy="58" r="14"/>
      <circle cx="50" cy="76" r="13"/></g>
      <path d="M50,24 Q58,10 68,14" stroke="#5F995B" stroke-width="5" fill="none" stroke-linecap="round"/>`,
    "Berry": `<path d="M50,26 C78,22 86,58 50,88 C14,58 22,22 50,26 Z" fill="#E35D52"/>
      <path d="M34,24 L50,14 L66,24 L50,32 Z" fill="#88B87E"/>
      <circle cx="42" cy="48" r="2.5" fill="#FFE8A3"/><circle cx="58" cy="48" r="2.5" fill="#FFE8A3"/><circle cx="50" cy="64" r="2.5" fill="#FFE8A3"/>`,
    "Peach": `<circle cx="50" cy="56" r="31" fill="#F4978E"/>
      <ellipse cx="50" cy="24" rx="14" ry="7" fill="#88B87E" transform="rotate(-18 50 24)"/>
      <ellipse cx="38" cy="46" rx="7" ry="12" fill="#FFE8A3" opacity="0.4" transform="rotate(-20 38 46)"/>`,
    "Dry Leaf": `<path d="M50,86 L50,74" stroke="#6B4E3B" stroke-width="5" stroke-linecap="round"/>
      <path d="M50,16 C82,28 84,64 50,78 C16,64 18,28 50,16 Z" fill="#C88B56"/>
      <path d="M50,24 V72 M50,44 L64,34 M50,58 L36,48" stroke="#8C5A32" stroke-width="3.5" stroke-linecap="round"/>`,
    "Apple Core": `<path d="M34,22 Q50,14 66,22 Q64,30 56,32 L56,68 Q64,70 66,78 Q50,86 34,78 Q36,70 44,68 L44,32 Q36,30 34,22 Z" fill="#FFF3DC" stroke="#D9A46E" stroke-width="2"/>
      <path d="M34,22 Q50,12 66,22" stroke="#E35D52" stroke-width="7" fill="none" stroke-linecap="round"/>
      <path d="M34,78 Q50,88 66,78" stroke="#E35D52" stroke-width="7" fill="none" stroke-linecap="round"/>
      <ellipse cx="47" cy="48" rx="3" ry="5" fill="#5A3520"/><ellipse cx="53" cy="54" rx="3" ry="5" fill="#5A3520"/>`,
    "Eggshell": `<path d="M22,58 A28,28 0 0,1 78,58 L68,50 L58,60 L48,48 L38,60 L28,50 Z" fill="#FFFDF7" stroke="#E5DEC9" stroke-width="3"/>
      <path d="M22,64 L32,72 L44,64 L54,74 L66,64 L78,72 A26,22 0 0,1 22,64 Z" fill="#F6EFE2" stroke="#E5DEC9" stroke-width="3"/>`,
    "Orange Peel": `<path d="M22,42 Q30,78 72,72 Q84,54 70,40 Q56,56 44,44 Q32,58 22,42 Z" fill="#F49A3F"/>
      <path d="M26,44 Q34,68 68,64" stroke="#FFF6E3" stroke-width="4" fill="none" stroke-linecap="round" opacity="0.75"/>`,
    "Banana Peel": `<path d="M50,24 Q34,42 18,74 Q32,76 42,60 L50,80 L58,60 Q68,76 82,74 Q66,42 50,24 Z" fill="#F2C14E"/>
      <rect x="46" y="14" width="8" height="12" rx="3" fill="#6B4E3B"/>`,

    // ===== LEVEL 6: Nature Care (Amanah) =====
    "Water Tree": `<rect x="44" y="54" width="12" height="32" rx="5" fill="#B07A4B"/>
      <circle cx="50" cy="36" r="24" fill="#88B87E"/>
      <circle cx="38" cy="40" r="14" fill="#5F995B" opacity="0.35"/>`,
    "Plastic Bag": `<path d="M32,38 L68,38 L76,82 Q50,86 24,82 Z" fill="#E3F2F8" stroke="#A5C3D4" stroke-width="3"/>
      <path d="M36,38 V26 A8,8 0 0,1 48,26 V38 M52,38 V26 A8,8 0 0,1 64,26 V38" fill="none" stroke="#A5C3D4" stroke-width="4"/>`,
    "Feed Bird": `<ellipse cx="48" cy="56" rx="22" ry="18" fill="#5FA8D3"/>
      <circle cx="64" cy="44" r="13" fill="#5FA8D3"/>
      <polygon points="75,42 88,46 75,50" fill="#F2C14E"/>
      <circle cx="66" cy="42" r="2.8" fill="#3B2314"/><circle cx="65" cy="41" r="1" fill="#FFF"/>
      <path d="M28,54 L14,48 L24,64 Z" fill="#3D7EA6"/>`,
    "Tin Can": `<rect x="30" y="24" width="40" height="58" rx="6" fill="#BFC7CC"/>
      <ellipse cx="50" cy="24" rx="20" ry="7" fill="#DCE2E6"/>
      <rect x="30" y="42" width="40" height="22" fill="#F07156"/>`,
    "Plant Seed": `<ellipse cx="50" cy="64" rx="22" ry="20" fill="#B07A4B"/>
      <path d="M50,48 V26" stroke="#5F995B" stroke-width="6" stroke-linecap="round"/>
      <path d="M50,36 Q34,18 24,26 Q34,40 50,36 Z" fill="#88B87E"/>
      <path d="M50,36 Q66,18 76,26 Q66,40 50,36 Z" fill="#88B87E"/>`,
    "Old Bottle": `<rect x="42" y="14" width="16" height="14" rx="3" fill="#5FA8D3"/>
      <rect x="32" y="28" width="36" height="56" rx="12" fill="#CDEEF7" stroke="#7EA3B8" stroke-width="3"/>
      <rect x="34" y="48" width="32" height="18" fill="#88B87E" opacity="0.65"/>`,
    "Save Water": waterDrop("#5FA8D3"),
    "Wrapper": `<polygon points="14,50 32,36 32,64" fill="#F4978E"/>
      <polygon points="86,50 68,36 68,64" fill="#F4978E"/>
      <rect x="30" y="34" width="40" height="32" rx="8" fill="#F2C14E"/>`,
    "Pet Cat Gently": `<polygon points="28,42 36,18 46,38" fill="#E4A878"/>
      <polygon points="72,42 64,18 54,38" fill="#E4A878"/>
      <circle cx="50" cy="54" r="26" fill="#E4A878"/>
      ${animalFace(50, 56, 0.7)}`,
    "Loose Paper": `<path d="M26,18 H64 L76,30 V82 H26 Z" fill="#FFFDF7" stroke="#D8CCB4" stroke-width="3"/>
      <line x1="36" y1="42" x2="64" y2="42" stroke="#D8CCB4" stroke-width="4" stroke-linecap="round"/>
      <line x1="36" y1="56" x2="60" y2="56" stroke="#D8CCB4" stroke-width="4" stroke-linecap="round"/>`,

    // ===== LEVEL 7: Greeting & Manners =====
    "Enter Home": `<path d="M18,50 L50,20 L82,50 Z" fill="#C8643C"/>
      <rect x="26" y="48" width="48" height="36" rx="4" fill="#FFFDF7"/>
      <path d="M40,84 V62 A10,10 0 0,1 60,62 V84 Z" fill="#2FA8A0"/>`,
    "Get a Gift": `<rect x="20" y="40" width="60" height="44" rx="10" fill="#F07156"/>
      <rect x="14" y="26" width="72" height="16" rx="6" fill="#F4978E"/>
      <rect x="44" y="26" width="12" height="58" fill="#F2C14E"/>`,
    "Meet Teacher": `${personHead(50, 46, "#E5B28A", "#4D2C19", "happy", 20)}
      <path d="M26,84 Q50,68 74,84" stroke="#2FA8A0" stroke-width="14" fill="none" stroke-linecap="round"/>`,
    "Snack Shared": `<circle cx="50" cy="52" r="30" fill="#C88B56"/>
      <circle cx="38" cy="44" r="4.5" fill="#5A3520"/><circle cx="62" cy="46" r="4.5" fill="#5A3520"/>
      <circle cx="50" cy="64" r="5" fill="#5A3520"/><circle cx="38" cy="62" r="3.5" fill="#5A3520"/>`,
    "See Grandpa": `${personHead(50, 48, "#E5B28A", "#D0CCC4", "happy", 22)}
      <path d="M28,84 Q50,70 72,84" stroke="#88B87E" stroke-width="14" fill="none" stroke-linecap="round"/>`,
    "Friend Helped": `<circle cx="34" cy="44" r="14" fill="#E5B28A"/>
      <circle cx="66" cy="44" r="14" fill="#D69E74"/>
      <path d="M22,74 Q50,58 78,74" stroke="#F2C14E" stroke-width="12" fill="none" stroke-linecap="round"/>`,
    "New Friend": `${personHead(50, 48, "#D69E74", "#3B2314", "happy", 22)}
      <path d="M26,84 Q50,70 74,84" stroke="#F07156" stroke-width="14" fill="none" stroke-linecap="round"/>`,
    "Mom Gave Water": waterDrop("#5FA8D3"),
    "Answer Phone": `<path d="M28,22 Q18,32 28,54 Q38,76 60,82 Q78,84 82,70 L68,58 L58,66 Q44,58 38,44 L48,34 Z" fill="#2FA8A0"/>`,
    "Read Me Story": book("#F2C14E", "#C89322"),

    // ===== LEVEL 8: Bedroom Night Routine =====
    "Brush Teeth": `<g transform="rotate(-28 50 50)">
        <rect x="10" y="48" width="66" height="12" rx="6" fill="#2FA8A0"/>
        <rect x="10" y="51" width="44" height="5" rx="2.5" fill="#5CC7C0" opacity="0.6"/>
        <rect x="64" y="46" width="24" height="14" rx="5" fill="#1F7F78"/>
        <rect x="66" y="32" width="20" height="16" rx="3" fill="#FFFDF7" stroke="#D7E7F0" stroke-width="1.5"/>
        <line x1="71" y1="33" x2="71" y2="46" stroke="#D7E7F0" stroke-width="1.5"/>
        <line x1="76" y1="33" x2="76" y2="46" stroke="#D7E7F0" stroke-width="1.5"/>
        <line x1="81" y1="33" x2="81" y2="46" stroke="#D7E7F0" stroke-width="1.5"/>
        <path d="M65,30 Q76,20 88,28 Q84,34 65,32 Z" fill="#A5D8E8"/>
        <circle cx="72" cy="24" r="3" fill="#FFFFFF" opacity="0.9"/>
      </g>`,
    "Scooter": `<line x1="68" y1="22" x2="72" y2="70" stroke="#C8643C" stroke-width="6" stroke-linecap="round"/>
      <line x1="58" y1="22" x2="78" y2="22" stroke="#3B2314" stroke-width="6" stroke-linecap="round"/>
      <rect x="24" y="66" width="50" height="10" rx="5" fill="#F2C14E"/>
      <circle cx="28" cy="80" r="9" fill="#3B2314"/><circle cx="72" cy="80" r="9" fill="#3B2314"/>`,
    "Say Du'a": `<path d="M26,64 Q22,38 38,24 Q46,36 46,56 Z" fill="#E5B28A"/>
      <path d="M74,64 Q78,38 62,24 Q54,36 54,56 Z" fill="#E5B28A"/>
      <rect x="28" y="62" width="44" height="14" rx="7" fill="#2FA8A0"/>`,
    "Outdoor Ball": `<circle cx="50" cy="50" r="34" fill="#5FA8D3"/>
      <path d="M18,50 H82 M50,18 V82" stroke="#FFFDF7" stroke-width="4" opacity="0.65"/>`,
    "Fluff Pillow": `<rect x="14" y="30" width="72" height="44" rx="18" fill="#FFFDF7" stroke="#E5DEC9" stroke-width="3"/>
      <path d="M26,52 Q50,58 74,52" stroke="#E5DEC9" stroke-width="3" fill="none" stroke-linecap="round"/>`,
    "Bike Ride": `<circle cx="28" cy="68" r="16" fill="none" stroke="#3B2314" stroke-width="5"/>
      <circle cx="72" cy="68" r="16" fill="none" stroke="#3B2314" stroke-width="5"/>
      <path d="M28,68 L48,44 L72,68 M48,44 H64 L72,68" stroke="#F07156" stroke-width="5" fill="none" stroke-linejoin="round"/>`,
    "Bedtime Story": `${book("#475580", "#313C5E")}<path d="M56,54 A10,10 0 1,0 64,70 A8,8 0 1,1 56,54 Z" fill="#F2C14E"/>`,
    "Sand Bucket": `<path d="M28,36 L72,36 L66,82 L34,82 Z" fill="#F07156"/>
      <path d="M30,36 Q50,12 70,36" stroke="#F2C14E" stroke-width="5" fill="none" stroke-linecap="round"/>`,
    "Dim Lights": `<circle cx="50" cy="40" r="22" fill="#F2C14E"/>
      <rect x="40" y="60" width="20" height="18" rx="4" fill="#BFC7CC"/>
      <rect x="42" y="76" width="16" height="6" rx="3" fill="#7EA3B8"/>`,
    "Paint Brush": `<path d="M24,78 L66,22" stroke="#C88B56" stroke-width="9" stroke-linecap="round"/>
      <path d="M22,78 Q12,68 26,64 Q36,78 22,78 Z" fill="#2FA8A0"/>`,

    // ===== LEVEL 9: Mosque & Prayer Ready =====
    "Make Wudu": `<path d="M50,14 Q82,46 78,66 A28,28 0 0,1 22,66 Q18,46 50,14 Z" fill="#5FA8D3"/>
      <circle cx="32" cy="30" r="7" fill="#FFFDF7" opacity="0.9"/>
      <circle cx="70" cy="28" r="5" fill="#FFFDF7" opacity="0.9"/>`,
    "Muddy Shoes": `<path d="M18,62 L44,44 L60,56 L82,62 Q86,74 72,76 L18,76 Z" fill="#8C5A32"/>
      <circle cx="34" cy="78" r="6" fill="#6B4E3B"/><circle cx="62" cy="79" r="5" fill="#6B4E3B"/>`,
    "Make Du'a": `<path d="M26,64 Q22,38 38,24 Q46,36 46,56 Z" fill="#E5B28A"/>
      <path d="M74,64 Q78,38 62,24 Q54,36 54,56 Z" fill="#E5B28A"/>
      <rect x="28" y="62" width="44" height="14" rx="7" fill="#F2C14E"/>`,
    "Paint Hands": `<circle cx="42" cy="54" r="22" fill="#E5B28A"/>
      <circle cx="34" cy="48" r="8" fill="#F07156"/><circle cx="52" cy="60" r="7" fill="#5FA8D3"/>`,
    "Quiet Voice": `${personHead(50, 50, "#E5B28A", "#5A3520", "calm", 22)}
      <rect x="46" y="54" width="8" height="22" rx="4" fill="#E5B28A"/>`,
    "Running Fast": `<path d="M18,62 L48,40 L68,52 L84,48 Q88,68 70,72 L18,72 Z" fill="#F07156"/>
      <path d="M12,42 H28 M8,52 H22" stroke="#D9A46E" stroke-width="4" stroke-linecap="round"/>`,
    "Clean Clothes": `<path d="M30,22 L12,38 L24,52 L32,46 L32,84 L68,84 L68,46 L76,52 L88,38 L70,22 Q50,34 30,22 Z" fill="#FFFDF7" stroke="#A5D8E8" stroke-width="3"/>`,
    "Sticky Juice": `<rect x="30" y="24" width="40" height="58" rx="8" fill="#F49A3F"/>
      <path d="M52,24 L62,10" stroke="#88B87E" stroke-width="5" stroke-linecap="round"/>
      <ellipse cx="44" cy="84" rx="14" ry="5" fill="#F49A3F"/>`,
    "Read Quran": `<rect x="20" y="14" width="60" height="72" rx="10" fill="#5F995B"/>
      <rect x="20" y="14" width="14" height="72" rx="6" fill="#467C55"/>
      <circle cx="56" cy="50" r="14" fill="none" stroke="#F2C14E" stroke-width="3.5"/>
      <path d="M56,39 L59,46 L66,46 L60,51 L62,58 L56,54 L50,58 L52,51 L46,46 L53,46 Z" fill="#F2C14E"/>`,
    "Dirty Ball": `<circle cx="50" cy="50" r="34" fill="#A5C3D4"/>
      <circle cx="38" cy="46" r="10" fill="#8C5A32" opacity="0.65"/>
      <circle cx="64" cy="60" r="12" fill="#8C5A32" opacity="0.65"/>`,

    // ===== LEVEL 10: Little Omar Champion =====
    "Tell Truth": `${personHead(50, 50, "#E5B28A", "#5A3520", "happy", 22)}
      <polygon points="80,18 83,26 91,27 85,32 87,40 80,36 73,40 75,32 69,27 77,26" fill="#F2C14E"/>`,
    "Hide Mistake": `<circle cx="50" cy="52" r="24" fill="#C9AE8A"/>
      <path d="M26,48 H74" stroke="#8C5A32" stroke-width="6" stroke-linecap="round"/>
      ${stopSlash()}`,
    "Be Patient": `<path d="M30,18 H70 L54,50 L70,82 H30 L46,50 Z" fill="#DDF3FA" stroke="#C89322" stroke-width="4"/>
      <path d="M38,76 L50,58 L62,76 Z" fill="#F2C14E"/>`,
    "Stomp Feet": `<rect x="26" y="42" width="22" height="36" rx="8" fill="#C8643C"/>
      <rect x="54" y="34" width="22" height="36" rx="8" fill="#C8643C"/>
      ${stopSlash()}`,
    "Say Sorry": `<path d="M50,80 C20,58 18,32 36,26 C44,23 50,31 50,31 C50,31 56,23 64,26 C82,32 80,58 50,80 Z" fill="#F4978E"/>`,
    "Ignore Mom": `${personHead(46, 50, "#E5B28A", "#5A3520", "neutral", 20)}${stopSlash()}`,
    "Forgive": `<path d="M50,84 C16,60 14,32 34,24 C44,20 50,30 50,30 C50,30 56,20 66,24 C86,32 84,60 50,84 Z" fill="#F07156"/>
      <ellipse cx="36" cy="38" rx="6" ry="3.5" fill="#FFF" opacity="0.45" transform="rotate(-24 36 38)"/>`,
    "Stay Angry": `<path d="M30,66 Q30,26 50,26 Q70,26 70,66 Z" fill="#C8643C"/>
      <circle cx="50" cy="48" r="10" fill="#F2C14E"/>${stopSlash()}`,
    "Share Dates": `<ellipse cx="36" cy="54" rx="18" ry="12" fill="#8C5A32" transform="rotate(-18 36 54)"/>
      <ellipse cx="64" cy="52" rx="18" ry="12" fill="#6B3E26" transform="rotate(14 64 52)"/>
      <ellipse cx="50" cy="68" rx="18" ry="11" fill="#A06B3E"/>`,
    "Keep All": `<rect x="26" y="34" width="48" height="40" rx="10" fill="#C89322"/>
      ${stopSlash()}`
  };

  window.renderItemArt = function (labelEn, emoji, size = 84) {
    const svgInner = ICONS[labelEn];
    if (svgInner) {
      return `<svg class="item-svg" viewBox="0 0 100 100" width="${size}" height="${size}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${svgInner}</svg>`;
    }
    return `<svg class="item-svg" viewBox="0 0 100 100" width="${size}" height="${size}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><circle cx="50" cy="50" r="34" fill="#F2C14E"/><circle cx="38" cy="38" r="8" fill="#FFE8A3" opacity="0.6"/></svg>`;
  };
  window.ITEM_ART_KEYS = Object.keys(ICONS);
})();
