// Storybook-illustrated Little Omar mascot (matching reference portrait:
// curly dark-brown hair, embroidered Omani kumma/kufi cap, round dark-framed glasses,
// warm brown eyes, rosy cheeks, crisp white thobe/dishdasha with collar tassel)
// + 10 collectible level Sticker SVGs.
(function () {
  let uidCounter = 0;

  function starPath(cx, cy, r, ir) {
    const pts = [];
    for (let i = 0; i < 10; i++) {
      const ang = -Math.PI / 2 + (i * Math.PI) / 5;
      const rad = i % 2 === 0 ? r : ir;
      pts.push(`${(cx + Math.cos(ang) * rad).toFixed(1)},${(cy + Math.sin(ang) * rad).toFixed(1)}`);
    }
    return `M${pts.join("L")}Z`;
  }

  window.renderOmarMascot = function (mood = "idle", size = 96) {
    // mood: "idle" | "cheer" | "encourage"
    const id = `om${++uidCounter}`;
    const isCheer = mood === "cheer";
    const isEncourage = mood === "encourage";
    const headTransform = isEncourage
      ? `rotate(-5 80 82)`
      : isCheer
      ? `translate(0,-3)`
      : "";

    // Arms in crisp white thobe/dishdasha sleeves
    const leftArm = isCheer
      ? `<path d="M47,114 Q26,95 22,68" stroke="#4D372C" stroke-width="21" stroke-linecap="round" fill="none"/>
         <path d="M47,114 Q26,95 22,68" stroke="url(#${id}_thobe)" stroke-width="16.5" stroke-linecap="round" fill="none"/>
         <path d="M29,76 Q21,74 16,78" stroke="#D2DAE6" stroke-width="2" fill="none" stroke-linecap="round"/>
         <circle cx="21" cy="61" r="9.5" fill="url(#${id}_skin)" stroke="#5A331C" stroke-width="2"/>
         <path d="M16,58 Q19,53 23,55" stroke="#5A331C" stroke-width="1.3" fill="none" stroke-linecap="round"/>`
      : isEncourage
      ? `<path d="M48,116 Q30,118 42,99" stroke="#4D372C" stroke-width="20" stroke-linecap="round" fill="none"/>
         <path d="M48,116 Q30,118 42,99" stroke="url(#${id}_thobe)" stroke-width="15.5" stroke-linecap="round" fill="none"/>
         <circle cx="46" cy="96" r="8.8" fill="url(#${id}_skin)" stroke="#5A331C" stroke-width="2"/>`
      : `<path d="M47,116 Q29,122 25,103" stroke="#4D372C" stroke-width="20" stroke-linecap="round" fill="none"/>
         <path d="M47,116 Q29,122 25,103" stroke="url(#${id}_thobe)" stroke-width="15.5" stroke-linecap="round" fill="none"/>
         <circle cx="24" cy="97" r="9" fill="url(#${id}_skin)" stroke="#5A331C" stroke-width="2"/>`;

    const rightArm = isCheer
      ? `<path d="M113,114 Q134,95 138,68" stroke="#4D372C" stroke-width="21" stroke-linecap="round" fill="none"/>
         <path d="M113,114 Q134,95 138,68" stroke="url(#${id}_thobe)" stroke-width="16.5" stroke-linecap="round" fill="none"/>
         <path d="M131,76 Q139,74 144,78" stroke="#D2DAE6" stroke-width="2" fill="none" stroke-linecap="round"/>
         <circle cx="139" cy="61" r="9.5" fill="url(#${id}_skin)" stroke="#5A331C" stroke-width="2"/>
         <path d="M144,58 Q141,53 137,55" stroke="#5A331C" stroke-width="1.3" fill="none" stroke-linecap="round"/>`
      : isEncourage
      ? `<path d="M112,116 Q130,118 118,99" stroke="#4D372C" stroke-width="20" stroke-linecap="round" fill="none"/>
         <path d="M112,116 Q130,118 118,99" stroke="url(#${id}_thobe)" stroke-width="15.5" stroke-linecap="round" fill="none"/>
         <circle cx="114" cy="96" r="8.8" fill="url(#${id}_skin)" stroke="#5A331C" stroke-width="2"/>`
      : `<path d="M113,116 Q128,128 131,138" stroke="#4D372C" stroke-width="20" stroke-linecap="round" fill="none"/>
         <path d="M113,116 Q128,128 131,138" stroke="url(#${id}_thobe)" stroke-width="15.5" stroke-linecap="round" fill="none"/>
         <circle cx="132" cy="141" r="8.8" fill="url(#${id}_skin)" stroke="#5A331C" stroke-width="2"/>`;

    const mouth = isCheer
      ? `<path d="M68,90 Q80,106 92,90 Q80,93 68,90 Z" fill="#9E3B38" stroke="#5A281A" stroke-width="1.8" stroke-linejoin="round"/>
         <path d="M72,96 Q80,103 88,96 Q80,94 72,96 Z" fill="#F2948E"/>
         <path d="M71,90.8 Q80,93.2 89,90.8 L88,93.6 Q80,95.4 72,93.6 Z" fill="#FFFFFF"/>`
      : isEncourage
      ? `<path d="M71,92 Q80,98.5 89,92" stroke="#6E3524" stroke-width="2.8" fill="none" stroke-linecap="round"/>`
      : `<path d="M69,91 Q80,100.5 91,91" stroke="#6E3524" stroke-width="2.8" fill="none" stroke-linecap="round"/>
         <path d="M76,97.5 Q80,99.2 84,97.5" stroke="#B87054" stroke-width="1.2" fill="none" stroke-linecap="round" opacity="0.7"/>`;

    const sparkles = isCheer
      ? `<path d="${starPath(18, 28, 8.5, 3.6)}" fill="#FFD23F" stroke="#C88B14" stroke-width="1"/>
         <path d="${starPath(142, 26, 7.5, 3.2)}" fill="#F48A6A" stroke="#C45334" stroke-width="1"/>
         <path d="M135,11 A6,6 0 1,0 140,21 A4.6,4.6 0 1,1 135,11 Z" fill="#FFD23F"/>
         <circle cx="30" cy="14" r="3" fill="#45BEB6"/>`
      : isEncourage
      ? `<path d="${starPath(138, 30, 6, 2.6)}" fill="#FFD23F" opacity="0.9"/>
         <circle cx="24" cy="34" r="2.8" fill="#5FA8D3" opacity="0.8"/>`
      : "";

    return `<svg class="omar-mascot omar-${mood}" viewBox="0 0 160 168" width="${size}" height="${size}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Little Omar">
      <defs>
        <radialGradient id="${id}_skin" cx="46%" cy="38%" r="62%">
          <stop offset="0%" stop-color="#F2C099"/>
          <stop offset="60%" stop-color="#E2A479"/>
          <stop offset="100%" stop-color="#C98359"/>
        </radialGradient>
        <radialGradient id="${id}_cheek" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#EE7A68" stop-opacity="0.72"/>
          <stop offset="100%" stop-color="#EE7A68" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="${id}_thobe" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#FFFFFF"/>
          <stop offset="65%" stop-color="#F3F6FA"/>
          <stop offset="100%" stop-color="#DDE4EE"/>
        </linearGradient>
        <linearGradient id="${id}_kumma" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#FFFDF8"/>
          <stop offset="55%" stop-color="#F6EFE0"/>
          <stop offset="100%" stop-color="#E6DAC2"/>
        </linearGradient>
        <radialGradient id="${id}_eye" cx="42%" cy="38%" r="60%">
          <stop offset="0%" stop-color="#7A4424"/>
          <stop offset="55%" stop-color="#4A2612"/>
          <stop offset="100%" stop-color="#2A1409"/>
        </radialGradient>
        <linearGradient id="${id}_hair" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#5E361E"/>
          <stop offset="100%" stop-color="#3B2010"/>
        </linearGradient>
        <clipPath id="${id}_kummaClip">
          <path d="M40,48 Q40,14 80,14 Q120,14 120,48 Q100,40 80,40 Q60,40 40,48 Z"/>
        </clipPath>
      </defs>

      ${sparkles}
      <!-- Soft ground shadow -->
      <ellipse cx="80" cy="160" rx="44" ry="6.5" fill="rgba(45,30,20,0.15)"/>

      <!-- Little shoes peeking under thobe -->
      <ellipse cx="62" cy="156" rx="13" ry="5.5" fill="#7D5438" stroke="#4D311E" stroke-width="1.8"/>
      <ellipse cx="98" cy="156" rx="13" ry="5.5" fill="#7D5438" stroke="#4D311E" stroke-width="1.8"/>

      <!-- Arms (behind/beside body) -->
      ${leftArm}
      ${rightArm}

      <!-- Crisp White Traditional Thobe / Dishdasha -->
      <path d="M46,112 Q46,102 62,102 L98,102 Q114,102 114,112 L120,150 Q120,156 108,156 L52,156 Q40,156 40,150 Z"
            fill="url(#${id}_thobe)" stroke="#4D372C" stroke-width="2.3" stroke-linejoin="round"/>
      <!-- Soft cloth fold shading -->
      <path d="M52,116 Q56,136 53,153" stroke="#D5DEE9" stroke-width="3" fill="none" stroke-linecap="round" opacity="0.75"/>
      <path d="M108,116 Q104,136 107,153" stroke="#D5DEE9" stroke-width="3" fill="none" stroke-linecap="round" opacity="0.75"/>
      <!-- Collar & Omani Front Placket -->
      <path d="M64,102 Q80,113 96,102" fill="none" stroke="#4D372C" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M75,107 L75,134 Q80,137 85,134 L85,107" fill="#FAFBFD" stroke="#9AA6B8" stroke-width="1.4" stroke-linejoin="round"/>
      <line x1="80" y1="108" x2="80" y2="132" stroke="#C5CFDC" stroke-width="1.2"/>
      <!-- Signature Omani Farakh / Tassel Cord -->
      <path d="M79,112 Q86,120 82,136" fill="none" stroke="#8C99AB" stroke-width="1.8" stroke-linecap="round"/>
      <path d="M82,135 L78.5,146 Q82,148 85.5,146 Z" fill="#FFFFFF" stroke="#8C99AB" stroke-width="1.4" stroke-linejoin="round"/>

      <!-- Neck -->
      <rect x="70" y="96" width="20" height="12" rx="6" fill="#D28E64" stroke="#5A331C" stroke-width="1.8"/>

      <!-- Head & Kumma Cap Group -->
      <g transform="${headTransform}">
        <!-- Curly hair back & sides -->
        <g fill="url(#${id}_hair)" stroke="#341B0D" stroke-width="2">
          <circle cx="42" cy="56" r="12.5"/>
          <circle cx="118" cy="56" r="12.5"/>
          <circle cx="38" cy="67" r="9.5"/>
          <circle cx="122" cy="67" r="9.5"/>
          <circle cx="47" cy="46" r="12"/>
          <circle cx="113" cy="46" r="12"/>
        </g>

        <!-- Ears -->
        <circle cx="41" cy="75" r="9.5" fill="url(#${id}_skin)" stroke="#5A331C" stroke-width="2"/>
        <path d="M38,73 Q42,75 39,79" stroke="#9C5D3B" stroke-width="1.6" fill="none" stroke-linecap="round"/>
        <circle cx="119" cy="75" r="9.5" fill="url(#${id}_skin)" stroke="#5A331C" stroke-width="2"/>
        <path d="M122,73 Q118,75 121,79" stroke="#9C5D3B" stroke-width="1.6" fill="none" stroke-linecap="round"/>

        <!-- Warm Storybook Face -->
        <ellipse cx="80" cy="73" rx="38" ry="33.5" fill="url(#${id}_skin)" stroke="#5A331C" stroke-width="2.2"/>
        <!-- Soft forehead & cheek highlight -->
        <ellipse cx="80" cy="62" rx="25" ry="15" fill="#FCE0C4" opacity="0.28"/>

        <!-- Rosy Cheeks -->
        <ellipse cx="52" cy="83" rx="10.5" ry="6.8" fill="url(#${id}_cheek)"/>
        <ellipse cx="108" cy="83" rx="10.5" ry="6.8" fill="url(#${id}_cheek)"/>

        <!-- Curly Dark-Brown Bangs peeking under Kumma -->
        <g fill="url(#${id}_hair)" stroke="#341B0D" stroke-width="1.8">
          <circle cx="49" cy="49" r="8.5"/>
          <circle cx="62" cy="45" r="9"/>
          <circle cx="77" cy="43" r="9.5"/>
          <circle cx="93" cy="44" r="9"/>
          <circle cx="108" cy="48" r="8.5"/>
        </g>
        <!-- Curl highlight wisps -->
        <path d="M59,45 Q64,41 69,44 M74,43 Q80,38 86,43 M90,44 Q95,41 100,45" stroke="#855132" stroke-width="1.7" fill="none" stroke-linecap="round" opacity="0.75"/>

        <!-- Embroidered Traditional Omani Kumma / Kufi Cap -->
        <g>
          <path d="M40,48 Q40,14 80,14 Q120,14 120,48 Q100,40 80,40 Q60,40 40,48 Z"
                fill="url(#${id}_kumma)" stroke="#4D372C" stroke-width="2.2" stroke-linejoin="round"/>
          <g clip-path="url(#${id}_kummaClip)">
            <!-- Top crown embroidered band -->
            <path d="M40,21 Q80,15 120,21" stroke="#3A6FA5" stroke-width="2.4" fill="none"/>
            <path d="M40,24.5 Q80,18.5 120,24.5" stroke="#D9A441" stroke-width="1.6" fill="none" stroke-dasharray="4 3"/>
            <!-- Geometric embroidered diamond & star frieze (teal, blue, gold, sage) -->
            <g transform="translate(0,1)">
              <!-- Diamond 1 (left) -->
              <polygon points="50,31 56,24 62,31 56,37" fill="#38988E" stroke="#26635D" stroke-width="1"/>
              <circle cx="56" cy="30.5" r="2.1" fill="#F2C14E"/>
              <!-- Floral/Star 2 -->
              <polygon points="65,30 71,23 77,30 71,36" fill="#3A6FA5" stroke="#244A73" stroke-width="1"/>
              <circle cx="71" cy="29.5" r="2.2" fill="#FFFDF7"/>
              <!-- Center Hero Diamond -->
              <polygon points="79,29.5 85.5,22 92,29.5 85.5,36" fill="#E0A93E" stroke="#9C6B14" stroke-width="1"/>
              <circle cx="85.5" cy="29.2" r="2.3" fill="#2E8B8A"/>
              <!-- Diamond 4 (right) -->
              <polygon points="94,30 100,23.5 106,30 100,36.5" fill="#5B9A68" stroke="#356640" stroke-width="1"/>
              <circle cx="100" cy="30" r="2.1" fill="#F2C14E"/>
              <!-- Side accents -->
              <polygon points="39,33 44,27 49,33 44,39" fill="#3A6FA5" stroke="#244A73" stroke-width="1"/>
              <polygon points="108,33 114,27 120,33 114,39" fill="#38988E" stroke="#26635D" stroke-width="1"/>
            </g>
            <!-- Lower stitched brim bands -->
            <path d="M39,40 Q80,32 121,40" stroke="#2E8B8A" stroke-width="2.6" fill="none"/>
            <path d="M39,43.5 Q80,35.5 121,43.5" stroke="#D9A441" stroke-width="1.8" fill="none"/>
            <!-- Subtle cap shading on right edge -->
            <path d="M104,14 Q122,26 120,48 L108,45 Q110,28 100,15 Z" fill="#8B7355" opacity="0.16"/>
          </g>
          <!-- Crisp cap outline re-stroke -->
          <path d="M40,48 Q40,14 80,14 Q120,14 120,48 Q100,40 80,40 Q60,40 40,48 Z"
                fill="none" stroke="#4D372C" stroke-width="2.2" stroke-linejoin="round"/>
        </g>

        <!-- Expressive Eyebrows -->
        <path d="M55,58 Q63,54 71,57.5" stroke="#452412" stroke-width="2.8" fill="none" stroke-linecap="round"/>
        <path d="M89,57.5 Q97,54 105,58" stroke="#452412" stroke-width="2.8" fill="none" stroke-linecap="round"/>

        <!-- Big Warm Brown Eyes -->
        <ellipse cx="63.5" cy="70.5" rx="8.8" ry="9.4" fill="#FFFFFF" stroke="#452412" stroke-width="1.6"/>
        <ellipse cx="96.5" cy="70.5" rx="8.8" ry="9.4" fill="#FFFFFF" stroke="#452412" stroke-width="1.6"/>
        <circle cx="64.5" cy="71" r="6.1" fill="url(#${id}_eye)"/>
        <circle cx="95.5" cy="71" r="6.1" fill="url(#${id}_eye)"/>
        <circle cx="64.8" cy="71.2" r="3" fill="#1E0E06"/>
        <circle cx="95.2" cy="71.2" r="3" fill="#1E0E06"/>
        <!-- Bright Specular Highlights -->
        <circle cx="62" cy="68.2" r="2.5" fill="#FFFFFF"/>
        <circle cx="93" cy="68.2" r="2.5" fill="#FFFFFF"/>
        <circle cx="67" cy="73.8" r="1.2" fill="#FFFFFF" opacity="0.85"/>
        <circle cx="98" cy="73.8" r="1.2" fill="#FFFFFF" opacity="0.85"/>

        <!-- Cute Button Nose -->
        <ellipse cx="80" cy="79.5" rx="4.4" ry="3.2" fill="#D48660"/>
        <ellipse cx="79" cy="78.5" rx="1.8" ry="1.1" fill="#F6C8AC" opacity="0.7"/>

        <!-- Round Dark-Framed Glasses (Signature Look) -->
        <g>
          <!-- Temple arms -->
          <line x1="41" y1="69" x2="48.5" y2="70" stroke="#3D2418" stroke-width="2.6" stroke-linecap="round"/>
          <line x1="119" y1="69" x2="111.5" y2="70" stroke="#3D2418" stroke-width="2.6" stroke-linecap="round"/>
          <!-- Translucent lens tint & sheen -->
          <circle cx="63" cy="71" r="14.5" fill="rgba(255,255,255,0.12)"/>
          <circle cx="97" cy="71" r="14.5" fill="rgba(255,255,255,0.12)"/>
          <path d="M53,64 Q57,59 63,60" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" fill="none" opacity="0.55"/>
          <path d="M87,64 Q91,59 97,60" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" fill="none" opacity="0.55"/>
          <!-- Dark frames & nose bridge -->
          <circle cx="63" cy="71" r="14.5" fill="none" stroke="#3D2418" stroke-width="3.2"/>
          <circle cx="97" cy="71" r="14.5" fill="none" stroke="#3D2418" stroke-width="3.2"/>
          <path d="M77.5,70 Q80,67.5 82.5,70" fill="none" stroke="#3D2418" stroke-width="3" stroke-linecap="round"/>
        </g>

        <!-- Warm Friendly Mouth -->
        ${mouth}
      </g>
    </svg>`;
  };

  // 10 Collectible Stickers (1 awarded per completed level — NO faces on objects!)
  const STICKERS = {
    1: {
      en: "Tidy Star", ar: "نجمة الترتيب", bg: "#FFE8A3",
      art: `<rect x="24" y="22" width="52" height="58" rx="8" fill="#2FA8A0"/>
            <rect x="24" y="22" width="12" height="58" rx="5" fill="#1F7F78"/>
            <path d="${starPath(55, 50, 14, 6.5)}" fill="#F2C14E"/>`
    },
    2: {
      en: "Playtime Hero", ar: "بطل اللعب", bg: "#D7EFEA",
      art: `<path d="M50,22 L76,50 L50,78 L24,50 Z" fill="#F07156"/>
            <path d="M50,22 L76,50 L50,50 Z" fill="#F2C14E"/>
            <path d="M50,50 L50,78 L24,50 Z" fill="#2FA8A0"/>
            <path d="M50,78 Q42,88 54,92" stroke="#6B4E3B" stroke-width="3" fill="none" stroke-linecap="round"/>`
    },
    3: {
      en: "Kind Heart", ar: "القلب الطيب", bg: "#FCE1DC",
      art: `<path d="M50,80 C20,58 18,32 36,26 C44,23 50,31 50,31 C50,31 56,23 64,26 C82,32 80,58 50,80 Z" fill="#F07156"/>
            <ellipse cx="38" cy="38" rx="6" ry="3.5" fill="#FFFFFF" opacity="0.55" transform="rotate(-25 38 38)"/>`
    },
    4: {
      en: "Grateful Sun", ar: "شمس الشكر", bg: "#FFF1C2",
      art: `<g stroke="#E6A92E" stroke-width="6" stroke-linecap="round">
              <path d="M50,14 V22 M50,78 V86 M14,50 H22 M78,50 H86 M24,24 L30,30 M70,70 L76,76 M76,24 L70,30 M30,70 L24,76"/>
            </g>
            <circle cx="50" cy="50" r="22" fill="#F2C14E"/>
            <circle cx="42" cy="43" r="6" fill="#FFE8A3" opacity="0.7"/>`
    },
    5: {
      en: "Garden Chef", ar: "مساعد المطبخ", bg: "#DFEFD9",
      art: `<path d="M50,18 Q62,36 62,56 Q62,78 50,82 Q38,78 38,56 Q38,36 50,18 Z" fill="#5F995B" opacity="0.2"/>
            <path d="M50,20 C76,30 82,64 50,82 C18,64 24,30 50,20 Z" fill="#88B87E"/>
            <path d="M50,28 L50,76" stroke="#5F995B" stroke-width="3.5" stroke-linecap="round"/>
            <path d="M50,48 L64,38 M50,60 L36,50" stroke="#5F995B" stroke-width="3" stroke-linecap="round"/>`
    },
    6: {
      en: "Earth Friend", ar: "صديق الأرض", bg: "#CDEEF7",
      art: `<circle cx="50" cy="50" r="30" fill="#5FA8D3"/>
            <path d="M32,44 Q42,28 56,36 Q66,42 54,54 Q40,62 32,44 Z" fill="#88B87E"/>
            <path d="M56,60 Q68,54 74,66 Q66,76 54,70 Z" fill="#88B87E"/>`
    },
    7: {
      en: "Warm Welcome", ar: "التحية اللطيفة", bg: "#FDECD8",
      art: `<path d="M22,52 L50,24 L78,52 Z" fill="#C8643C"/>
            <rect x="30" y="50" width="40" height="32" rx="4" fill="#FFFDF7"/>
            <path d="M42,82 V64 A8,8 0 0,1 58,64 V82 Z" fill="#2FA8A0"/>`
    },
    8: {
      en: "Sleepy Moon", ar: "هلال النوم", bg: "#475580",
      art: `<path d="M58,20 A28,28 0 1,0 74,68 A22,22 0 1,1 58,20 Z" fill="#F2C14E"/>
            <path d="${starPath(70, 30, 8, 3.4)}" fill="#FFE8A3"/>
            <circle cx="64" cy="48" r="3" fill="#FFFDF7"/>`
    },
    9: {
      en: "Prayer Arch", ar: "محراب الصلاة", bg: "#D7EFEA",
      art: `<rect x="26" y="16" width="48" height="68" rx="8" fill="#2FA8A0"/>
            <path d="M36,76 L36,46 Q50,26 64,46 L64,76 Z" fill="#FFF6E3"/>
            <circle cx="50" cy="54" r="6" fill="#F2C14E"/>`
    },
    10: {
      en: "Champion Cup", ar: "كأس البطل", bg: "#FFF1C2",
      art: `<path d="M28,28 Q16,28 18,44 Q20,56 34,56" stroke="#C89322" stroke-width="5" fill="none"/>
            <path d="M72,28 Q84,28 82,44 Q80,56 66,56" stroke="#C89322" stroke-width="5" fill="none"/>
            <path d="M28,22 H72 L68,48 Q64,68 50,70 Q36,68 32,48 Z" fill="#F2C14E"/>
            <rect x="44" y="68" width="12" height="10" fill="#C89322"/>
            <rect x="34" y="76" width="32" height="10" rx="4" fill="#C8643C"/>
            <path d="${starPath(50, 44, 10, 4.5)}" fill="#FFFDF7"/>`
    }
  };

  window.getStickerMeta = function (lvl) {
    return STICKERS[lvl] || STICKERS[1];
  };

  window.renderStickerSVG = function (lvl, size = 84, locked = false) {
    const s = STICKERS[lvl] || STICKERS[1];
    if (locked) {
      return `<svg viewBox="0 0 100 100" width="${size}" height="${size}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <circle cx="50" cy="50" r="44" fill="#EDE4D2" stroke="#D5C8AE" stroke-width="3" stroke-dasharray="6 5"/>
        <g opacity="0.22" style="filter:grayscale(1);">${s.art}</g>
      </svg>`;
    }
    return `<svg viewBox="0 0 100 100" width="${size}" height="${size}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="50" cy="50" r="45" fill="${s.bg}" stroke="#FFFFFF" stroke-width="5"/>
      ${s.art}
    </svg>`;
  };
})();
