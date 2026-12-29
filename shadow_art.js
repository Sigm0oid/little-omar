// Sunlit Pastel Illustrations & Pure-White Cutout Silhouettes ("Shadow Matching")
// Strictly NO faces on fruits, plants, sky, or inanimate objects.
(function () {
  const ART = {
    pineapple: {
      en: "Pineapple", ar: "أناناس",
      full: `
        <path d="M60,36 L44,10 L55,24 L60,6 L65,24 L76,10 L60,36 Z" fill="#5F995B"/>
        <path d="M52,38 L34,20 L48,30 L60,12 L72,30 L86,20 L68,38 Z" fill="#88B87E"/>
        <ellipse cx="60" cy="76" rx="28" ry="34" fill="#F2C14E"/>
        <path d="M36,64 L82,92 M36,88 L82,60 M44,48 L84,74 M44,104 L84,78 M42,46 L36,96 M78,46 L84,96" stroke="#FFE8A3" stroke-width="2.6" opacity="0.85"/>
        <ellipse cx="48" cy="64" rx="6" ry="12" fill="#FFF6D6" opacity="0.45" transform="rotate(-14 48 64)"/>`,
      silhouette: `
        <path d="M60,36 L44,10 L55,24 L60,6 L65,24 L76,10 L60,36 Z" fill="#FFFFFF"/>
        <path d="M52,38 L34,20 L48,30 L60,12 L72,30 L86,20 L68,38 Z" fill="#FFFFFF"/>
        <ellipse cx="60" cy="76" rx="28" ry="34" fill="#FFFFFF"/>`
    },
    apple: {
      en: "Apple", ar: "تفاحة",
      full: `
        <path d="M60,28 Q64,14 68,12" fill="none" stroke="#6B3E26" stroke-width="5.5" stroke-linecap="round"/>
        <ellipse cx="74" cy="24" rx="12" ry="6" fill="#88B87E" transform="rotate(-24 74 24)"/>
        <path d="M60,32 C42,20 22,36 25,66 C28,94 46,106 60,100 C74,106 92,94 95,66 C98,36 78,20 60,32 Z" fill="#E35D52"/>
        <ellipse cx="44" cy="56" rx="8" ry="14" fill="#FFFFFF" opacity="0.38" transform="rotate(-18 44 56)"/>`,
      silhouette: `
        <path d="M60,28 Q64,14 68,12" fill="none" stroke="#FFFFFF" stroke-width="5.5" stroke-linecap="round"/>
        <ellipse cx="74" cy="24" rx="12" ry="6" fill="#FFFFFF" transform="rotate(-24 74 24)"/>
        <path d="M60,32 C42,20 22,36 25,66 C28,94 46,106 60,100 C74,106 92,94 95,66 C98,36 78,20 60,32 Z" fill="#FFFFFF"/>`
    },
    banana: {
      en: "Banana", ar: "موزة",
      full: `
        <path d="M84,22 L90,26 L86,34 L78,30 Z" fill="#8C6D3F"/>
        <path d="M82,28 C96,62 66,106 20,88 C16,86 14,82 18,79 C48,80 70,58 76,28 Z" fill="#F2C14E"/>
        <path d="M76,34 C86,60 64,92 28,84" fill="none" stroke="#FFE8A3" stroke-width="5" stroke-linecap="round" opacity="0.7"/>`,
      silhouette: `
        <path d="M84,22 L90,26 L86,34 L78,30 Z" fill="#FFFFFF"/>
        <path d="M82,28 C96,62 66,106 20,88 C16,86 14,82 18,79 C48,80 70,58 76,28 Z" fill="#FFFFFF"/>`
    },
    orange: {
      en: "Orange", ar: "برتقالة",
      full: `
        <path d="M60,30 Q40,14 26,20 Q34,36 60,32 Z" fill="#88B87E"/>
        <line x1="60" y1="30" x2="60" y2="16" stroke="#5F7E3A" stroke-width="4.5" stroke-linecap="round"/>
        <circle cx="60" cy="68" r="36" fill="#F49A3F"/>
        <ellipse cx="44" cy="54" rx="7" ry="12" fill="#FFFFFF" opacity="0.35" transform="rotate(-24 44 54)"/>
        <circle cx="76" cy="58" r="2.2" fill="#D97A1F"/>
        <circle cx="82" cy="74" r="2" fill="#D97A1F"/>
        <circle cx="54" cy="88" r="2" fill="#D97A1F"/>`,
      silhouette: `
        <path d="M60,30 Q40,14 26,20 Q34,36 60,32 Z" fill="#FFFFFF"/>
        <line x1="60" y1="30" x2="60" y2="16" stroke="#FFFFFF" stroke-width="4.5" stroke-linecap="round"/>
        <circle cx="60" cy="68" r="36" fill="#FFFFFF"/>`
    },
    crescent: {
      en: "Moon", ar: "هلال",
      full: `
        <path d="M72,20 A38,38 0 1,0 92,84 A30,30 0 1,1 72,20 Z" fill="#F2C14E"/>
        <circle cx="44" cy="54" r="6" fill="#FFE8A3" opacity="0.65"/>`,
      silhouette: `<path d="M72,20 A38,38 0 1,0 92,84 A30,30 0 1,1 72,20 Z" fill="#FFFFFF"/>`
    },
    star: {
      en: "Star", ar: "نجمة",
      full: `
        <polygon points="60,12 73,44 106,46 80,68 88,100 60,82 32,100 40,68 14,46 47,44" fill="#F2C14E"/>
        <polygon points="60,24 69,48 92,50 74,66 80,88 60,76 40,88 46,66 28,50 51,48" fill="#FFE8A3" opacity="0.6"/>`,
      silhouette: `<polygon points="60,12 73,44 106,46 80,68 88,100 60,82 32,100 40,68 14,46 47,44" fill="#FFFFFF"/>`
    },
    heart: {
      en: "Heart", ar: "قلب",
      full: `
        <path d="M60,102 C18,74 16,38 40,28 C52,23 60,34 60,34 C60,34 68,23 80,28 C104,38 102,74 60,102 Z" fill="#F07156"/>
        <ellipse cx="42" cy="44" rx="8" ry="4.5" fill="#FFFFFF" opacity="0.45" transform="rotate(-24 42 44)"/>`,
      silhouette: `<path d="M60,102 C18,74 16,38 40,28 C52,23 60,34 60,34 C60,34 68,23 80,28 C104,38 102,74 60,102 Z" fill="#FFFFFF"/>`
    },
    drop: {
      en: "Water Drop", ar: "قطرة ماء",
      full: `
        <path d="M60,14 Q96,58 92,80 A32,32 0 0,1 28,80 Q24,58 60,14 Z" fill="#5FA8D3"/>
        <ellipse cx="44" cy="68" rx="5" ry="11" fill="#FFFFFF" opacity="0.55" transform="rotate(14 44 68)"/>`,
      silhouette: `<path d="M60,14 Q96,58 92,80 A32,32 0 0,1 28,80 Q24,58 60,14 Z" fill="#FFFFFF"/>`
    },
    flower: {
      en: "Flower", ar: "زهرة",
      full: `
        <g fill="#F4978E">
          <circle cx="60" cy="28" r="20"/><circle cx="88" cy="48" r="20"/>
          <circle cx="78" cy="84" r="20"/><circle cx="42" cy="84" r="20"/>
          <circle cx="32" cy="48" r="20"/>
        </g>
        <circle cx="60" cy="58" r="21" fill="#F2C14E"/>
        <circle cx="52" cy="52" r="7" fill="#FFE8A3" opacity="0.65"/>`,
      silhouette: `
        <g fill="#FFFFFF">
          <circle cx="60" cy="28" r="20"/><circle cx="88" cy="48" r="20"/>
          <circle cx="78" cy="84" r="20"/><circle cx="42" cy="84" r="20"/>
          <circle cx="32" cy="48" r="20"/><circle cx="60" cy="58" r="24"/>
        </g>`
    },
    cloud: {
      en: "Cloud", ar: "سحابة",
      full: `
        <path d="M26,84 Q10,84 12,64 Q14,46 34,48 Q40,22 66,26 Q86,18 96,42 Q112,48 108,68 Q106,84 88,84 Z" fill="#E3F2F8"/>
        <path d="M28,76 H88" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round" opacity="0.75"/>`,
      silhouette: `<path d="M26,84 Q10,84 12,64 Q14,46 34,48 Q40,22 66,26 Q86,18 96,42 Q112,48 108,68 Q106,84 88,84 Z" fill="#FFFFFF"/>`
    },
    leaf: {
      en: "Leaf", ar: "ورقة شجر",
      full: `
        <path d="M60,104 Q56,96 58,86" stroke="#5F7E3A" stroke-width="5.5" fill="none" stroke-linecap="round"/>
        <path d="M60,14 C96,26 104,72 60,96 C16,72 24,26 60,14 Z" fill="#88B87E"/>
        <path d="M60,26 V88 M60,48 L76,38 M60,64 L44,54" stroke="#5F995B" stroke-width="3.5" stroke-linecap="round"/>`,
      silhouette: `
        <path d="M60,104 Q56,96 58,86" stroke="#FFFFFF" stroke-width="5.5" fill="none" stroke-linecap="round"/>
        <path d="M60,14 C96,26 104,72 60,96 C16,72 24,26 60,14 Z" fill="#FFFFFF"/>`
    },
    mushroom: {
      en: "Mushroom", ar: "فطر",
      full: `
        <rect x="42" y="60" width="36" height="40" rx="14" fill="#FFF3DC"/>
        <path d="M16,66 Q16,18 60,18 Q104,18 104,66 Z" fill="#C8643C"/>
        <circle cx="38" cy="44" r="7" fill="#FFFDF7" opacity="0.9"/>
        <circle cx="72" cy="34" r="8" fill="#FFFDF7" opacity="0.9"/>
        <circle cx="88" cy="52" r="5" fill="#FFFDF7" opacity="0.9"/>`,
      silhouette: `
        <rect x="42" y="60" width="36" height="40" rx="14" fill="#FFFFFF"/>
        <path d="M16,66 Q16,18 60,18 Q104,18 104,66 Z" fill="#FFFFFF"/>`
    }
  };

  window.KAWAII_SHADOW_SETS = [
    { id: "fruits", keys: ["pineapple", "apple", "banana", "orange"], title_en: "Match the Fruits!", title_ar: "طابق الفواكه!" },
    { id: "sky", keys: ["crescent", "star", "heart", "drop"], title_en: "Match the Shapes!", title_ar: "طابق الأشكال!" },
    { id: "garden", keys: ["flower", "cloud", "leaf", "mushroom"], title_en: "Match the Garden!", title_ar: "طابق الحديقة!" }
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
