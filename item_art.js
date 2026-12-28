// Borderless floating kawaii SVG icons for Little Omar sorting tiles (ages 2-5).
// Matches shadow_art.js & zone_art.js pastel palette. Falls back cleanly to a giant floating emoji.
(function () {
  function tinyFace(cx, cy, s = 0.6) {
    return `<g transform="translate(${cx},${cy}) scale(${s})">
      <ellipse cx="-16" cy="5" rx="7" ry="4" fill="#F79CA5" opacity="0.82"/>
      <ellipse cx="16" cy="5" rx="7" ry="4" fill="#F79CA5" opacity="0.82"/>
      <circle cx="-11" cy="-3" r="4.6" fill="#3B2314"/><circle cx="11" cy="-3" r="4.6" fill="#3B2314"/>
      <circle cx="-12.4" cy="-4.6" r="1.7" fill="#FFF"/><circle cx="9.6" cy="-4.6" r="1.7" fill="#FFF"/>
      <path d="M-5.5,2 Q0,8.5 5.5,2 Z" fill="#B5494F"/></g>`;
  }

  function book(color, spine) {
    return `<rect x="20" y="14" width="60" height="72" rx="10" fill="${color}"/>
      <rect x="20" y="14" width="14" height="72" rx="6" fill="${spine}"/>
      <rect x="38" y="24" width="32" height="8" rx="4" fill="#FFFFFF" opacity="0.8"/>
      ${tinyFace(54, 58, 0.56)}`;
  }

  const ICONS = {
    // Level 1: Bookshelf & Toys
    "Story Book": book("#6EC6F5", "#4399C8"),
    "Quran Book": `<rect x="20" y="14" width="60" height="72" rx="10" fill="#63A375"/>
      <rect x="20" y="14" width="14" height="72" rx="6" fill="#467C55"/>
      <circle cx="56" cy="48" r="14" fill="none" stroke="#FFE45E" stroke-width="3.5"/>
      <path d="M56,38 L59,45 L66,45 L60,50 L62,57 L56,53 L50,57 L52,50 L46,45 L53,45 Z" fill="#FFE45E"/>`,
    "Color Book": book("#FFD166", "#E5A93B"),
    "ABC Book": book("#F28482", "#C95A58"),
    "Notebook": book("#B9A0DC", "#8F73B5"),
    "Toy Car": `<path d="M22,58 L30,36 Q34,28 46,28 L64,28 Q74,28 78,40 L86,58 Z" fill="#F28482"/>
      <rect x="12" y="52" width="76" height="22" rx="10" fill="#E86A68"/>
      <path d="M35,34 L63,34 L69,50 L30,50 Z" fill="#DFF4FF"/>
      <circle cx="30" cy="74" r="11" fill="#3B2E2A"/><circle cx="30" cy="74" r="5" fill="#FFF"/>
      <circle cx="70" cy="74" r="11" fill="#3B2E2A"/><circle cx="70" cy="74" r="5" fill="#FFF"/>
      ${tinyFace(50, 61, 0.42)}`,
    "Block": `<rect x="20" y="24" width="60" height="58" rx="10" fill="#F49A3F"/>
      <rect x="28" y="32" width="44" height="42" rx="6" fill="#FFB86C"/>
      ${tinyFace(50, 54, 0.62)}`,
    "Teddy": `<circle cx="30" cy="28" r="12" fill="#D4A373"/><circle cx="70" cy="28" r="12" fill="#D4A373"/>
      <circle cx="30" cy="28" r="6" fill="#F7C6A3"/><circle cx="70" cy="28" r="6" fill="#F7C6A3"/>
      <circle cx="50" cy="54" r="30" fill="#D4A373"/>
      <ellipse cx="50" cy="64" rx="13" ry="10" fill="#F7E2C6"/>
      ${tinyFace(50, 54, 0.68)}`,
    "Ball": `<circle cx="50" cy="50" r="34" fill="#FFFFFF"/>
      <path d="M50,16 A34,34 0 0,1 84,50 L50,50 Z" fill="#6EC6F5"/>
      <path d="M16,50 A34,34 0 0,1 50,16 L50,50 Z" fill="#FFE45E" opacity="0.9"/>
      <path d="M50,84 A34,34 0 0,1 16,50 L50,50 Z" fill="#F28482"/>
      ${tinyFace(50, 54, 0.6)}`,
    "Yo-Yo": `<circle cx="50" cy="54" r="30" fill="#A6C455"/>
      <circle cx="50" cy="54" r="18" fill="#C8E08A"/>
      <path d="M50,24 Q58,10 68,14" stroke="#FFF" stroke-width="4" fill="none" stroke-linecap="round"/>
      ${tinyFace(50, 55, 0.52)}`,

    // Level 2: Laundry & Toys
    "Socks": `<path d="M36,16 L58,16 L58,58 L76,66 Q84,74 74,84 Q66,90 52,82 L36,70 Z" fill="#F79CA5"/>
      <rect x="34" y="16" width="26" height="12" rx="4" fill="#FFFFFF"/>
      ${tinyFace(47, 50, 0.42)}`,
    "T-Shirt": `<path d="M30,22 L12,38 L24,52 L32,46 L32,84 L68,84 L68,46 L76,52 L88,38 L70,22 Q50,34 30,22 Z" fill="#6EC6F5"/>
      ${tinyFace(50, 58, 0.55)}`,
    "Shorts": `<path d="M24,26 L76,26 L82,76 L56,76 L50,52 L44,76 L18,76 Z" fill="#FFD166"/>
      <rect x="24" y="24" width="52" height="10" rx="4" fill="#E5B23E"/>
      ${tinyFace(50, 44, 0.42)}`,
    "Cap": `<path d="M22,58 A28,28 0 0,1 78,58 Z" fill="#F28482"/>
      <ellipse cx="64" cy="60" rx="26" ry="8" fill="#D96563"/>
      <circle cx="50" cy="28" r="5" fill="#FFE45E"/>
      ${tinyFace(46, 50, 0.5)}`,
    "Gloves": `<path d="M30,82 L30,44 A8,8 0 0,1 46,44 L46,32 A7,7 0 0,1 60,32 L60,40 A7,7 0 0,1 74,40 L74,64 Q74,84 52,84 Z" fill="#A6C455"/>
      ${tinyFace(52, 62, 0.48)}`,
    "Train": `<rect x="20" y="34" width="60" height="36" rx="10" fill="#6EC6F5"/>
      <rect x="52" y="18" width="28" height="22" rx="6" fill="#FFE45E"/>
      <rect x="28" y="22" width="12" height="14" rx="4" fill="#F28482"/>
      <circle cx="34" cy="74" r="10" fill="#3B2E2A"/><circle cx="66" cy="74" r="10" fill="#3B2E2A"/>
      ${tinyFace(48, 54, 0.5)}`,
    "Puzzle": `<path d="M22,26 H44 A8,8 0 0,1 60,26 H78 V46 A8,8 0 0,1 78,62 V80 H22 V62 A8,8 0 0,0 22,46 Z" fill="#A6C455"/>
      ${tinyFace(50, 56, 0.6)}`,
    "Drum": `<rect x="22" y="34" width="56" height="44" rx="8" fill="#F28482"/>
      <ellipse cx="50" cy="34" rx="28" ry="10" fill="#FFF8E6"/>
      <path d="M26,48 L50,68 L74,48" stroke="#FFE45E" stroke-width="5" fill="none" stroke-linejoin="round"/>
      ${tinyFace(50, 62, 0.46)}`,
    "Kite": `<polygon points="50,12 82,48 50,84 18,48" fill="#FFD166"/>
      <path d="M50,84 Q42,92 54,96" stroke="#F28482" stroke-width="4" fill="none" stroke-linecap="round"/>
      ${tinyFace(50, 48, 0.55)}`,

    // Fruits (Level 5)
    "Banana": `<path d="M74,18 C88,52 60,92 18,76 C14,74 14,68 18,66 C44,68 62,48 68,18 Z" fill="#FFE45E"/>
      ${tinyFace(58, 56, 0.5)}`,
    "Orange": `<ellipse cx="42" cy="18" rx="12" ry="6" fill="#A6C455" transform="rotate(-24 42 18)"/>
      <circle cx="50" cy="54" r="32" fill="#F49A3F"/>
      ${tinyFace(50, 56, 0.65)}`,
    "Grapes": `<g fill="#9B72CF"><circle cx="38" cy="38" r="14"/><circle cx="62" cy="38" r="14"/>
      <circle cx="32" cy="58" r="14"/><circle cx="50" cy="58" r="14"/><circle cx="68" cy="58" r="14"/>
      <circle cx="50" cy="76" r="13"/></g>
      <path d="M50,24 Q58,10 68,14" stroke="#A6C455" stroke-width="5" fill="none" stroke-linecap="round"/>
      ${tinyFace(50, 56, 0.56)}`,
    "Berry": `<path d="M50,26 C78,22 86,58 50,88 C14,58 22,22 50,26 Z" fill="#F28482"/>
      <path d="M36,24 L50,14 L64,24 L50,30 Z" fill="#A6C455"/>
      ${tinyFace(50, 56, 0.58)}`,
    "Peach": `<circle cx="50" cy="56" r="31" fill="#FFB085"/>
      <ellipse cx="50" cy="24" rx="14" ry="7" fill="#A6C455" transform="rotate(-18 50 24)"/>
      ${tinyFace(50, 58, 0.64)}`,
    "First bite": `<path d="M50,26 C32,16 14,32 18,58 C22,82 38,92 50,86 C62,92 78,82 82,58 C86,32 68,16 50,26 Z" fill="#D93644"/>
      <path d="M50,22 Q54,10 58,8" stroke="#6B3E26" stroke-width="5" fill="none" stroke-linecap="round"/>
      ${tinyFace(50, 56, 0.62)}`,

    // Common objects across levels
    "Cup finished": `<path d="M28,26 L72,26 L66,82 Q50,88 34,82 Z" fill="#E8F6FD"/>
      <rect x="30" y="34" width="40" height="42" rx="6" fill="#FFFFFF" opacity="0.85"/>
      ${tinyFace(50, 56, 0.55)}`,
    "Drink water": `<path d="M28,24 L72,24 L66,82 Q50,88 34,82 Z" fill="#6EC6F5"/>
      <rect x="30" y="24" width="40" height="12" rx="4" fill="#BFE3F8"/>
      ${tinyFace(50, 58, 0.55)}`,
    "Get a Gift": `<rect x="20" y="38" width="60" height="46" rx="10" fill="#F28482"/>
      <rect x="14" y="26" width="72" height="16" rx="6" fill="#F7A8B8"/>
      <rect x="44" y="26" width="12" height="58" fill="#FFE45E"/>
      ${tinyFace(50, 62, 0.5)}`,
    "New gift": `<rect x="20" y="38" width="60" height="46" rx="10" fill="#FFD166"/>
      <rect x="14" y="26" width="72" height="16" rx="6" fill="#FFE45E"/>
      <rect x="44" y="26" width="12" height="58" fill="#F28482"/>
      ${tinyFace(50, 62, 0.5)}`,
    "Sunny day": `<circle cx="50" cy="50" r="28" fill="#FFE45E"/>
      <g stroke="#FFD166" stroke-width="6" stroke-linecap="round">
        <path d="M50,8 V16 M50,84 V92 M8,50 H16 M84,50 H92 M20,20 L26,26 M74,74 L80,80 M80,20 L74,26 M26,74 L20,80"/></g>
      ${tinyFace(50, 52, 0.56)}`,
    "Water Tree": `<rect x="44" y="54" width="12" height="30" rx="5" fill="#C49A6C"/>
      <circle cx="50" cy="38" r="26" fill="#A6C455"/>
      ${tinyFace(50, 40, 0.55)}`,
    "Save Water": `<path d="M50,12 Q82,46 78,66 A28,28 0 0,1 22,66 Q18,46 50,12 Z" fill="#6EC6F5"/>
      ${tinyFace(50, 62, 0.56)}`,
    "Plant Seed": `<ellipse cx="50" cy="60" rx="22" ry="26" fill="#C49A6C"/>
      <path d="M50,36 Q38,16 26,24 Q34,38 50,36 Z" fill="#A6C455"/>
      <path d="M50,36 Q62,16 74,24 Q66,38 50,36 Z" fill="#8FA84E"/>
      ${tinyFace(50, 62, 0.5)}`,
    "Fluff Pillow": `<rect x="14" y="30" width="72" height="46" rx="18" fill="#FFFDF9"/>
      ${tinyFace(50, 54, 0.62)}`,
    "Outdoor Ball": `<circle cx="50" cy="50" r="34" fill="#6EC6F5"/>
      <circle cx="50" cy="50" r="14" fill="#FFFFFF" opacity="0.85"/>
      ${tinyFace(50, 52, 0.55)}`,
    "Smile": `<circle cx="50" cy="50" r="34" fill="#FFE45E"/>
      ${tinyFace(50, 52, 0.85)}`,
    "Be Gentle": `<g fill="#F7A8B8"><circle cx="50" cy="28" r="15"/><circle cx="72" cy="44" r="15"/>
      <circle cx="64" cy="70" r="15"/><circle cx="36" cy="70" r="15"/><circle cx="28" cy="44" r="15"/></g>
      <circle cx="50" cy="50" r="16" fill="#FFE45E"/>
      ${tinyFace(50, 52, 0.5)}`,
    "Forgive": `<path d="M50,86 C16,62 14,32 34,24 C44,20 50,30 50,30 C50,30 56,20 66,24 C86,32 84,62 50,86 Z" fill="#F28482"/>
      ${tinyFace(50, 52, 0.62)}`,
    "Share Dates": `<polygon points="50,10 61,36 89,38 67,56 74,84 50,68 26,84 33,56 11,38 39,36" fill="#FFD166"/>
      ${tinyFace(50, 50, 0.56)}`,
    "Make Wudu": `<path d="M50,14 Q82,46 78,66 A28,28 0 0,1 22,66 Q18,46 50,14 Z" fill="#8CD3F5"/>
      <circle cx="34" cy="30" r="7" fill="#FFFFFF" opacity="0.9"/>
      <circle cx="68" cy="26" r="5" fill="#FFFFFF" opacity="0.9"/>
      ${tinyFace(50, 62, 0.54)}`
  };

  window.renderItemArt = function (labelEn, emoji, size = 68) {
    const svgInner = ICONS[labelEn];
    if (svgInner) {
      return `<svg class="item-svg" viewBox="0 0 100 100" width="${size}" height="${size}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${svgInner}</svg>`;
    }
    return `<span class="em" aria-hidden="true">${emoji}</span>`;
  };
})();
