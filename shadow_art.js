// Kawaii Pastel Illustrations & Pure-White Cutout Silhouettes ("Shadow Matching")
// Inspired by the user's reference image: glossy big eyes, rosy pink cheeks, tiny happy smiles!

(function () {
  function kawaiiFace(cx, cy, s = 1) {
    return `
      <g transform="translate(${cx},${cy}) scale(${s})">
        <ellipse cx="-16" cy="5" rx="7" ry="4" fill="#F79CA5" opacity="0.82"/>
        <ellipse cx="16" cy="5" rx="7" ry="4" fill="#F79CA5" opacity="0.82"/>
        <circle cx="-11" cy="-3" r="4.6" fill="#3B2314"/>
        <circle cx="11" cy="-3" r="4.6" fill="#3B2314"/>
        <circle cx="-12.4" cy="-4.6" r="1.7" fill="#FFFFFF"/>
        <circle cx="9.6" cy="-4.6" r="1.7" fill="#FFFFFF"/>
        <path d="M-5.5,2 Q0,8.5 5.5,2 Z" fill="#B5494F"/>
        <path d="M-3,5.2 Q0,8 3,5.2 Z" fill="#F29CA3"/>
      </g>`;
  }

  // Each item returns { full: colored kawaii SVG inner, silhouette: pure white cutout inner }
  const ART = {
    pineapple: {
      en: "Pineapple", ar: "أناناس",
      full: `
        <path d="M60,36 L44,10 L55,24 L60,6 L65,24 L76,10 L60,36 Z" fill="#A6BC63"/>
        <path d="M52,38 L34,20 L48,30 L60,12 L72,30 L86,20 L68,38 Z" fill="#9BB356"/>
        <ellipse cx="60" cy="76" rx="28" ry="34" fill="#FDE071"/>
        <path d="M36,64 L82,92 M36,88 L82,60 M44,48 L84,74 M44,104 L84,78 M42,46 L36,96 M78,46 L84,96" stroke="#FFF9D6" stroke-width="2.5" opacity="0.8"/>
        ${kawaiiFace(60, 78, 0.92)}
      `,
      silhouette: `
        <path d="M60,36 L44,10 L55,24 L60,6 L65,24 L76,10 L60,36 Z" fill="#FFFFFF"/>
        <path d="M52,38 L34,20 L48,30 L60,12 L72,30 L86,20 L68,38 Z" fill="#FFFFFF"/>
        <ellipse cx="60" cy="76" rx="28" ry="34" fill="#FFFFFF"/>
      `
    },
    apple: {
      en: "Apple", ar: "تفاحة",
      full: `
        <path d="M60,28 Q64,14 68,12" fill="none" stroke="#6B3E26" stroke-width="5" stroke-linecap="round"/>
        <path d="M60,32 C42,20 22,36 25,66 C28,94 46,106 60,100 C74,106 92,94 95,66 C98,36 78,20 60,32 Z" fill="#D93644"/>
        <path d="M60,36 C45,26 30,40 32,66 C34,88 49,98 60,94 C71,98 86,88 88,66 C90,40 75,26 60,36 Z" fill="#FFF7DE"/>
        <ellipse cx="60" cy="68" rx="10" ry="18" fill="#EFE0B9" opacity="0.7"/>
        ${kawaiiFace(60, 68, 0.9)}
      `,
      silhouette: `
        <path d="M60,28 Q64,14 68,12" fill="none" stroke="#FFFFFF" stroke-width="5.5" stroke-linecap="round"/>
        <path d="M60,32 C42,20 22,36 25,66 C28,94 46,106 60,100 C74,106 92,94 95,66 C98,36 78,20 60,32 Z" fill="#FFFFFF"/>
      `
    },
    banana: {
      en: "Banana", ar: "موزة",
      full: `
        <path d="M84,22 L90,26 L86,34 L78,30 Z" fill="#8C6D3F"/>
        <path d="M82,28 C96,62 66,106 20,88 C16,86 14,82 18,79 C48,80 70,58 76,28 Z" fill="#FFE45E"/>
        <path d="M78,30 C88,58 64,96 24,84" fill="none" stroke="#F4C430" stroke-width="4" opacity="0.7"/>
        ${kawaiiFace(66, 68, 0.78)}
      `,
      silhouette: `
        <path d="M84,22 L90,26 L86,34 L78,30 Z" fill="#FFFFFF"/>
        <path d="M82,28 C96,62 66,106 20,88 C16,86 14,82 18,79 C48,80 70,58 76,28 Z" fill="#FFFFFF"/>
      `
    },
    orange: {
      en: "Orange", ar: "برتقالة",
      full: `
        <path d="M60,30 Q40,14 26,20 Q34,36 60,32 Z" fill="#A6C455"/>
        <path d="M60,30 Q80,14 94,20 Q86,36 60,32 Z" fill="#9BB84A"/>
        <line x1="60" y1="30" x2="60" y2="16" stroke="#6B7E32" stroke-width="4" stroke-linecap="round"/>
        <circle cx="60" cy="68" r="36" fill="#F49A3F"/>
        <circle cx="42" cy="54" r="4.5" fill="#FFFFFF" opacity="0.85"/>
        <circle cx="38" cy="65" r="2.5" fill="#FFFFFF" opacity="0.85"/>
        <circle cx="76" cy="56" r="1.8" fill="#D97A1F"/><circle cx="82" cy="72" r="1.8" fill="#D97A1F"/><circle cx="46" cy="84" r="1.8" fill="#D97A1F"/>
        ${kawaiiFace(60, 72, 0.92)}
      `,
      silhouette: `
        <path d="M60,30 Q40,14 26,20 Q34,36 60,32 Z" fill="#FFFFFF"/>
        <path d="M60,30 Q80,14 94,20 Q86,36 60,32 Z" fill="#FFFFFF"/>
        <line x1="60" y1="30" x2="60" y2="16" stroke="#FFFFFF" stroke-width="4.5" stroke-linecap="round"/>
        <circle cx="60" cy="68" r="36" fill="#FFFFFF"/>
      `
    },
    crescent: {
      en: "Moon", ar: "هلال",
      full: `
        <path d="M72,22 A38,38 0 1,0 92,84 A30,30 0 1,1 72,22 Z" fill="#FDE68A"/>
        <circle cx="78" cy="34" r="5" fill="#FFFBEB"/>
        ${kawaiiFace(48, 66, 0.78)}
      `,
      silhouette: `<path d="M72,22 A38,38 0 1,0 92,84 A30,30 0 1,1 72,22 Z" fill="#FFFFFF"/>`
    },
    star: {
      en: "Star", ar: "نجمة",
      full: `
        <polygon points="60,14 73,44 106,46 80,68 88,100 60,82 32,100 40,68 14,46 47,44" fill="#FFD166"/>
        ${kawaiiFace(60, 62, 0.8)}
      `,
      silhouette: `<polygon points="60,14 73,44 106,46 80,68 88,100 60,82 32,100 40,68 14,46 47,44" fill="#FFFFFF"/>`
    },
    heart: {
      en: "Heart", ar: "قلب",
      full: `
        <path d="M60,102 C18,74 16,38 40,28 C52,23 60,34 60,34 C60,34 68,23 80,28 C104,38 102,74 60,102 Z" fill="#F28482"/>
        ${kawaiiFace(60, 60, 0.85)}
      `,
      silhouette: `<path d="M60,102 C18,74 16,38 40,28 C52,23 60,34 60,34 C60,34 68,23 80,28 C104,38 102,74 60,102 Z" fill="#FFFFFF"/>`
    },
    drop: {
      en: "Water Drop", ar: "قطرة ماء",
      full: `
        <path d="M60,16 Q96,58 92,80 A32,32 0 0,1 28,80 Q24,58 60,16 Z" fill="#6EC6F5"/>
        <ellipse cx="44" cy="68" rx="4" ry="8" fill="#FFFFFF" opacity="0.7" transform="rotate(14 44 68)"/>
        ${kawaiiFace(60, 76, 0.85)}
      `,
      silhouette: `<path d="M60,16 Q96,58 92,80 A32,32 0 0,1 28,80 Q24,58 60,16 Z" fill="#FFFFFF"/>`
    },
    flower: {
      en: "Flower", ar: "زهرة",
      full: `
        <g fill="#F7A8B8">
          <circle cx="60" cy="30" r="20"/><circle cx="88" cy="50" r="20"/>
          <circle cx="78" cy="84" r="20"/><circle cx="42" cy="84" r="20"/>
          <circle cx="32" cy="50" r="20"/>
        </g>
        <circle cx="60" cy="60" r="22" fill="#FFE45E"/>
        ${kawaiiFace(60, 62, 0.72)}
      `,
      silhouette: `
        <g fill="#FFFFFF">
          <circle cx="60" cy="30" r="20"/><circle cx="88" cy="50" r="20"/>
          <circle cx="78" cy="84" r="20"/><circle cx="42" cy="84" r="20"/>
          <circle cx="32" cy="50" r="20"/><circle cx="60" cy="60" r="24"/>
        </g>
      `
    },
    cloud: {
      en: "Cloud", ar: "سحابة",
      full: `
        <path d="M26,84 Q10,84 12,64 Q14,46 34,48 Q40,22 66,26 Q86,18 96,42 Q112,48 108,68 Q106,84 88,84 Z" fill="#E8F6FD"/>
        ${kawaiiFace(60, 60, 0.86)}
      `,
      silhouette: `<path d="M26,84 Q10,84 12,64 Q14,46 34,48 Q40,22 66,26 Q86,18 96,42 Q112,48 108,68 Q106,84 88,84 Z" fill="#FFFFFF"/>`
    },
    leaf: {
      en: "Leaf", ar: "ورقة شجر",
      full: `
        <path d="M60,104 Q56,96 58,86" stroke="#6B7E32" stroke-width="5" fill="none" stroke-linecap="round"/>
        <path d="M60,14 C96,26 104,72 60,96 C16,72 24,26 60,14 Z" fill="#A6C455"/>
        <path d="M60,26 L60,90" stroke="#C8E08A" stroke-width="3" stroke-linecap="round" opacity="0.8"/>
        ${kawaiiFace(60, 60, 0.8)}
      `,
      silhouette: `
        <path d="M60,104 Q56,96 58,86" stroke="#FFFFFF" stroke-width="5.5" fill="none" stroke-linecap="round"/>
        <path d="M60,14 C96,26 104,72 60,96 C16,72 24,26 60,14 Z" fill="#FFFFFF"/>
      `
    },
    mushroom: {
      en: "Mushroom", ar: "فطر",
      full: `
        <rect x="42" y="60" width="36" height="40" rx="14" fill="#FFF3DC"/>
        <path d="M16,66 Q16,18 60,18 Q104,18 104,66 Z" fill="#F28482"/>
        <circle cx="38" cy="44" r="7" fill="#FFFFFF" opacity="0.88"/>
        <circle cx="72" cy="34" r="8" fill="#FFFFFF" opacity="0.88"/>
        <circle cx="88" cy="52" r="5" fill="#FFFFFF" opacity="0.88"/>
        ${kawaiiFace(60, 80, 0.68)}
      `,
      silhouette: `
        <rect x="42" y="60" width="36" height="40" rx="14" fill="#FFFFFF"/>
        <path d="M16,66 Q16,18 60,18 Q104,18 104,66 Z" fill="#FFFFFF"/>
      `
    }
  };

  window.KAWAII_SHADOW_SETS = [
    { id: "fruits", keys: ["pineapple", "apple", "banana", "orange"], title_en: "Match Fruits to Shadows!", title_ar: "طابق الفواكه بظلالها!" },
    { id: "sky", keys: ["crescent", "star", "heart", "drop"], title_en: "Match Shapes to Shadows!", title_ar: "طابق الأشكال بظلالها!" },
    { id: "garden", keys: ["flower", "cloud", "leaf", "mushroom"], title_en: "Match Garden to Shadows!", title_ar: "طابق الحديقة بظلالها!" }
  ];

  window.renderKawaiiSVG = function (key, isSilhouette = false, size = 104) {
    const entry = ART[key] || ART.apple;
    return `<svg viewBox="0 0 120 116" width="${size}" height="${size}" xmlns="http://www.w3.org/2000/svg">${isSilhouette ? entry.silhouette : entry.full}</svg>`;
  };
  window.getKawaiiLabel = function (key, lang = "en") {
    const entry = ART[key] || ART.apple;
    return lang === "ar" ? entry.ar : entry.en;
  };
})();
