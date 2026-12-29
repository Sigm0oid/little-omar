// Reactive curly-haired Omar SVG mascot (matches docs/play-store/icon_512.png)
// + 10 unique collectible level Sticker SVGs (no faces on inanimate objects).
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

  window.renderOmarMascot = function (mood = "idle", size = 140) {
    // mood: "idle" | "cheer" | "encourage"
    const isCheer = mood === "cheer";
    const isEncourage = mood === "encourage";
    const headTilt = isEncourage ? `rotate(-7 80 78)` : isCheer ? `translate(0,-3)` : "";
    const leftArm = isCheer
      ? `<path d="M46,108 Q26,86 24,62" stroke="#2FA8A0" stroke-width="18" stroke-linecap="round" fill="none"/>
         <path d="M46,108 Q26,86 24,62" stroke="#45BEB6" stroke-width="6" stroke-linecap="round" fill="none" opacity="0.45"/>
         <circle cx="24" cy="59" r="9.5" fill="#E5B28A"/>`
      : isEncourage
      ? `<path d="M46,110 Q32,126 30,136" stroke="#2FA8A0" stroke-width="17" stroke-linecap="round" fill="none"/>
         <circle cx="30" cy="138" r="9" fill="#E5B28A"/>`
      : `<path d="M46,110 Q32,122 28,108" stroke="#2FA8A0" stroke-width="17" stroke-linecap="round" fill="none"/>
         <circle cx="27" cy="105" r="9" fill="#E5B28A"/>`;
    const rightArm = isCheer
      ? `<path d="M114,108 Q134,86 136,62" stroke="#2FA8A0" stroke-width="18" stroke-linecap="round" fill="none"/>
         <path d="M114,108 Q134,86 136,62" stroke="#45BEB6" stroke-width="6" stroke-linecap="round" fill="none" opacity="0.45"/>
         <circle cx="136" cy="59" r="9.5" fill="#E5B28A"/>`
      : isEncourage
      ? `<path d="M114,110 Q130,118 134,100" stroke="#2FA8A0" stroke-width="17" stroke-linecap="round" fill="none"/>
         <circle cx="135" cy="96" r="9" fill="#E5B28A"/>`
      : `<path d="M114,110 Q128,122 132,130" stroke="#2FA8A0" stroke-width="17" stroke-linecap="round" fill="none"/>
         <circle cx="133" cy="133" r="9" fill="#E5B28A"/>`;

    const mouth = isCheer
      ? `<path d="M67,85 Q80,104 93,85 Z" fill="#A23E3E"/>
         <path d="M71,92 Q80,100 89,92 Z" fill="#F29494"/>
         <rect x="70" y="85" width="20" height="4" rx="2" fill="#FFFFFF"/>`
      : isEncourage
      ? `<path d="M69,88 Q80,96 91,88" stroke="#8C4332" stroke-width="3.6" fill="none" stroke-linecap="round"/>`
      : `<path d="M68,86 Q80,100 92,86 Z" fill="#A23E3E"/>
         <path d="M72,92 Q80,98 88,92 Z" fill="#F29494"/>
         <rect x="72" y="86" width="16" height="3.2" rx="1.5" fill="#FFFFFF"/>`;

    const sparkles = isCheer
      ? `<path d="${starPath(20, 32, 8, 3.5)}" fill="#F2C14E"/>
         <path d="${starPath(142, 30, 7, 3)}" fill="#F07156"/>
         <circle cx="132" cy="16" r="3.5" fill="#F2C14E"/>
         <circle cx="34" cy="16" r="3" fill="#2FA8A0"/>`
      : "";

    return `<svg class="omar-mascot omar-${mood}" viewBox="0 0 160 168" width="${size}" height="${size}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Little Omar">
      ${sparkles}
      <ellipse cx="80" cy="158" rx="42" ry="7" fill="rgba(59,35,20,0.14)"/>
      <!-- Pants & feet -->
      <rect x="52" y="138" width="24" height="18" rx="8" fill="#C9AE8A"/>
      <rect x="84" y="138" width="24" height="18" rx="8" fill="#C9AE8A"/>
      <ellipse cx="62" cy="155" rx="13" ry="6" fill="#FAF6EE"/>
      <ellipse cx="98" cy="155" rx="13" ry="6" fill="#FAF6EE"/>
      <!-- Arms -->
      ${leftArm}
      ${rightArm}
      <!-- Teal sweater body -->
      <path d="M46,104 Q46,94 60,94 L100,94 Q114,94 114,104 L118,136 Q118,144 106,144 L54,144 Q42,144 42,136 Z" fill="#2FA8A0"/>
      <path d="M52,102 Q52,96 62,96 L88,96 L52,136 Z" fill="#47C2BA" opacity="0.32"/>
      <!-- Ribbed hem & collar -->
      <rect x="44" y="136" width="72" height="9" rx="4" fill="#1F7F78"/>
      <ellipse cx="80" cy="99" rx="22" ry="8" fill="#1F7F78"/>
      <!-- Saffron star patch on sweater -->
      <path d="${starPath(96, 118, 9.5, 4.4)}" fill="#F2C14E" stroke="#C89322" stroke-width="1.2"/>
      <!-- Neck -->
      <rect x="70" y="90" width="20" height="12" rx="6" fill="#D99E74"/>
      <!-- Head group -->
      <g transform="${headTilt}">
        <!-- Curly hair back -->
        <g fill="#5A3520">
          <circle cx="44" cy="54" r="16"/><circle cx="116" cy="54" r="16"/>
          <circle cx="52" cy="36" r="17"/><circle cx="108" cy="36" r="17"/>
          <circle cx="80" cy="28" r="21"/>
        </g>
        <!-- Ears -->
        <circle cx="41" cy="70" r="10.5" fill="#E5B28A"/>
        <circle cx="41" cy="70" r="5.5" fill="#D1956A"/>
        <circle cx="119" cy="70" r="10.5" fill="#E5B28A"/>
        <circle cx="119" cy="70" r="5.5" fill="#D1956A"/>
        <!-- Face -->
        <ellipse cx="80" cy="68" rx="38" ry="34" fill="#E5B28A"/>
        <ellipse cx="80" cy="60" rx="30" ry="22" fill="#F0C29D" opacity="0.45"/>
        <!-- Curly hair top bangs -->
        <g fill="#6B3F26">
          <circle cx="52" cy="40" r="13"/>
          <circle cx="67" cy="31" r="15"/>
          <circle cx="86" cy="29" r="15.5"/>
          <circle cx="104" cy="37" r="14"/>
          <circle cx="115" cy="49" r="10"/>
          <circle cx="45" cy="50" r="10"/>
        </g>
        <path d="M58,34 Q68,22 80,26 Q90,20 100,32 Q92,38 80,35 Q68,40 58,34 Z" fill="#855133" opacity="0.55"/>
        <!-- Eyebrows -->
        <path d="M56,55 Q64,50 71,54" stroke="#4D2C19" stroke-width="3.2" fill="none" stroke-linecap="round"/>
        <path d="M89,54 Q96,50 104,55" stroke="#4D2C19" stroke-width="3.2" fill="none" stroke-linecap="round"/>
        <!-- Eyes -->
        <ellipse cx="64" cy="67" rx="8.5" ry="9.5" fill="#FFFFFF"/>
        <ellipse cx="96" cy="67" rx="8.5" ry="9.5" fill="#FFFFFF"/>
        <circle cx="65" cy="68" r="6" fill="#4E2E1B"/>
        <circle cx="95" cy="68" r="6" fill="#4E2E1B"/>
        <circle cx="63" cy="65.5" r="2.3" fill="#FFFFFF"/>
        <circle cx="93" cy="65.5" r="2.3" fill="#FFFFFF"/>
        <circle cx="67.5" cy="70.5" r="1.1" fill="#FFFFFF" opacity="0.8"/>
        <circle cx="97.5" cy="70.5" r="1.1" fill="#FFFFFF" opacity="0.8"/>
        <!-- Rosy cheeks -->
        <ellipse cx="53" cy="78" rx="8.5" ry="5" fill="#F4978E" opacity="0.55"/>
        <ellipse cx="107" cy="78" rx="8.5" ry="5" fill="#F4978E" opacity="0.55"/>
        <!-- Nose -->
        <ellipse cx="80" cy="75" rx="4.2" ry="3.1" fill="#D59A70"/>
        <!-- Mouth -->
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
