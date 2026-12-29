// Sunlit Pastel Drop-Target Objects for Little Omar (Ages 2–5).
// Strictly NO faces on furniture, books, objects, food, plants, or prayer mat.
(function () {
  const ART = {
    bookshelf: `
      <rect x="34" y="14" width="152" height="114" rx="14" fill="#D9A46E"/>
      <rect x="44" y="24" width="132" height="42" rx="6" fill="#FFF3DC"/>
      <rect x="52" y="30" width="14" height="36" rx="3" fill="#F07156"/>
      <rect x="69" y="34" width="14" height="32" rx="3" fill="#2FA8A0"/>
      <rect x="86" y="28" width="14" height="38" rx="3" fill="#88B87E"/>
      <rect x="103" y="36" width="14" height="30" rx="3" fill="#F2C14E"/>
      <rect x="44" y="76" width="132" height="42" rx="6" fill="#FFF3DC"/>
      <rect x="130" y="84" width="14" height="34" rx="3" fill="#C8643C"/>
      <rect x="148" y="88" width="14" height="30" rx="3" fill="#5FA8D3"/>
      <rect x="38" y="66" width="144" height="9" rx="4" fill="#C08852"/>`,
    toychest: `
      <rect x="30" y="28" width="160" height="24" rx="12" fill="#E4A878"/>
      <rect x="40" y="48" width="140" height="78" rx="16" fill="#C88B56"/>
      <path d="M40,68 H180 M40,94 H180" stroke="#B07442" stroke-width="2.5" opacity="0.55"/>
      <rect x="96" y="60" width="28" height="12" rx="6" fill="#F2C14E"/>
      <circle cx="60" cy="24" r="12" fill="#2FA8A0"/>
      <rect x="146" y="10" width="22" height="22" rx="5" fill="#F07156" transform="rotate(10 157 21)"/>`,
    laundry: `
      <path d="M36,42 L184,42 L168,128 L52,128 Z" fill="#6FBAD1"/>
      <rect x="28" y="30" width="164" height="16" rx="8" fill="#9FD3E4"/>
      <path d="M54,60 H166 M56,80 H164 M58,100 H162" stroke="#FFFFFF" stroke-width="3.5" opacity="0.55"/>
      <path d="M72,30 Q84,12 100,26 Q114,8 134,30" fill="#F7A8A0"/>
      <circle cx="150" cy="26" r="10" fill="#F2C14E"/>`,
    heartjar: `
      <rect x="56" y="30" width="108" height="100" rx="28" fill="#FFFDF7" stroke="#E8DEC8" stroke-width="4"/>
      <rect x="68" y="14" width="84" height="18" rx="7" fill="#F2C14E"/>
      <path d="M110,114 C72,90 70,62 90,54 C102,50 110,60 110,60 C110,60 118,50 130,54 C150,62 148,90 110,114 Z" fill="#F07156"/>
      <ellipse cx="92" cy="66" rx="7" ry="4" fill="#FFFFFF" opacity="0.5" transform="rotate(-24 92 66)"/>`,
    thinkcloud: `
      <circle cx="154" cy="118" r="8" fill="#EAE2F8"/>
      <circle cx="170" cy="128" r="5" fill="#EAE2F8"/>
      <path d="M56,104 Q28,104 30,82 Q32,58 56,60 Q62,30 94,34 Q114,16 138,34 Q170,28 174,60 Q196,66 190,90 Q186,106 162,104 Z" fill="#E3D9F7"/>
      <path d="M110,50 V74" stroke="#7E67A8" stroke-width="9" stroke-linecap="round"/>
      <circle cx="110" cy="88" r="5.5" fill="#7E67A8"/>`,
    plate: `
      <ellipse cx="110" cy="80" rx="68" ry="44" fill="#FFFDF7" stroke="#E8DEC8" stroke-width="4"/>
      <ellipse cx="110" cy="80" rx="46" ry="29" fill="#FCEFD8"/>
      <path d="M90,78 H130 M110,62 V96" stroke="#D9A46E" stroke-width="4" stroke-linecap="round" opacity="0.35"/>
      <rect x="22" y="42" width="8" height="76" rx="4" fill="#BFC7CC"/>
      <path d="M18,38 V62 M26,38 V62 M34,38 V62" stroke="#BFC7CC" stroke-width="4" stroke-linecap="round"/>
      <rect x="190" y="44" width="9" height="74" rx="4.5" fill="#BFC7CC"/>
      <ellipse cx="194.5" cy="46" rx="10" ry="14" fill="#BFC7CC"/>`,
    thankstar: `
      <polygon points="110,12 128,52 174,56 138,86 150,128 110,104 70,128 82,86 46,56 92,52" fill="#F2C14E"/>
      <polygon points="110,26 122,55 152,58 129,78 137,108 110,92 83,108 91,78 68,58 98,55" fill="#FFE8A3" opacity="0.65"/>`,
    fruitbowl: `
      <circle cx="80" cy="48" r="20" fill="#E35D52"/>
      <circle cx="112" cy="40" r="21" fill="#F2C14E"/>
      <circle cx="144" cy="50" r="18" fill="#88B87E"/>
      <path d="M26,60 L194,60 Q186,124 110,126 Q34,124 26,60 Z" fill="#C8643C"/>
      <ellipse cx="110" cy="60" rx="84" ry="12" fill="#E4885F"/>
      <path d="M52,86 Q110,102 168,86" stroke="#F7B79A" stroke-width="4" fill="none" stroke-linecap="round" opacity="0.65"/>`,
    compost: `
      <path d="M56,42 L164,42 L152,128 L68,128 Z" fill="#5F995B"/>
      <rect x="46" y="26" width="128" height="18" rx="9" fill="#88B87E"/>
      <path d="M110,64 C132,70 136,96 110,108 C84,96 88,70 110,64 Z" fill="#DFEFD9"/>
      <path d="M110,72 V102" stroke="#5F995B" stroke-width="3.5" stroke-linecap="round"/>`,
    bin: `
      <path d="M58,42 L162,42 L152,128 L68,128 Z" fill="#7EA3B8"/>
      <rect x="48" y="28" width="124" height="18" rx="9" fill="#A5C3D4"/>
      <rect x="94" y="16" width="32" height="14" rx="6" fill="#7EA3B8"/>
      <path d="M84,64 V112 M110,64 V112 M136,64 V112" stroke="#D7E7F0" stroke-width="4" stroke-linecap="round" opacity="0.65"/>`,
    planter: `
      <path d="M110,58 L110,24" stroke="#4D7F49" stroke-width="7" stroke-linecap="round"/>
      <ellipse cx="90" cy="28" rx="20" ry="11" fill="#88B87E" transform="rotate(-22 90 28)"/>
      <ellipse cx="130" cy="28" rx="20" ry="11" fill="#72A96B" transform="rotate(22 130 28)"/>
      <rect x="52" y="52" width="116" height="18" rx="8" fill="#D97A54"/>
      <path d="M62,68 L158,68 L146,128 L74,128 Z" fill="#C8643C"/>`,
    house: `
      <path d="M36,66 L110,12 L184,66 Z" fill="#C8643C"/>
      <rect x="52" y="62" width="116" height="66" rx="8" fill="#FFFDF7"/>
      <path d="M90,128 L90,94 A20,20 0 0,1 130,94 L130,128 Z" fill="#2FA8A0"/>
      <circle cx="122" cy="110" r="3.5" fill="#F2C14E"/>
      <rect x="64" y="76" width="18" height="18" rx="4" fill="#A5D8E8"/>
      <rect x="138" y="76" width="18" height="18" rx="4" fill="#A5D8E8"/>`,
    gift: `
      <rect x="48" y="38" width="124" height="22" rx="8" fill="#F4978E"/>
      <rect x="56" y="58" width="108" height="70" rx="12" fill="#F07156"/>
      <rect x="102" y="38" width="16" height="90" fill="#F2C14E"/>
      <circle cx="94" cy="28" r="12" fill="#F2C14E"/>
      <circle cx="126" cy="28" r="12" fill="#F2C14E"/>`,
    bed: `
      <rect x="20" y="38" width="16" height="90" rx="7" fill="#C88B56"/>
      <rect x="184" y="62" width="16" height="66" rx="7" fill="#C88B56"/>
      <rect x="30" y="70" width="164" height="44" rx="14" fill="#2FA8A0"/>
      <rect x="40" y="50" width="58" height="28" rx="12" fill="#FFFDF7"/>
      <rect x="32" y="100" width="160" height="16" rx="8" fill="#1F7F78" opacity="0.35"/>
      <path d="M168,14 A20,20 0 1,0 186,40 A15,15 0 1,1 168,14 Z" fill="#F2C14E"/>`,
    sun: `
      <g stroke="#E6A92E" stroke-width="8" stroke-linecap="round">
        <path d="M110,8 V24 M110,116 V132 M46,70 H30 M174,70 H190 M66,26 L56,16 M154,26 L164,16 M66,114 L56,124 M154,114 L164,124"/>
      </g>
      <circle cx="110" cy="70" r="40" fill="#F2C14E"/>
      <circle cx="96" cy="56" r="12" fill="#FFE8A3" opacity="0.65"/>`,
    prayermat: `
      <rect x="56" y="10" width="108" height="122" rx="10" fill="#1F7F78"/>
      <rect x="66" y="20" width="88" height="102" rx="6" fill="#2FA8A0" stroke="#FFF6E3" stroke-width="3"/>
      <path d="M84,108 L84,62 Q110,30 136,62 L136,108 Z" fill="#FFF6E3"/>
      <circle cx="110" cy="84" r="9" fill="#F2C14E"/>
      <path d="M62,6 H158 M62,136 H158" stroke="#FFF6E3" stroke-width="3" stroke-dasharray="4 5"/>`,
    sink: `
      <path d="M110,42 L110,20 L142,20" stroke="#BFC7CC" stroke-width="9" fill="none" stroke-linecap="round"/>
      <circle cx="142" cy="34" r="4.5" fill="#5FA8D3"/>
      <circle cx="142" cy="46" r="3.5" fill="#5FA8D3"/>
      <path d="M32,56 L188,56 Q182,118 110,120 Q38,118 32,56 Z" fill="#FFFDF7" stroke="#DDE4E8" stroke-width="4"/>
      <ellipse cx="110" cy="64" rx="56" ry="8" fill="#A5D8E8"/>
      <rect x="96" y="118" width="28" height="14" rx="4" fill="#BFC7CC"/>`,
    trophy: `
      <path d="M62,30 Q30,30 34,56 Q38,76 70,76" stroke="#C89322" stroke-width="8" fill="none"/>
      <path d="M158,30 Q190,30 186,56 Q182,76 150,76" stroke="#C89322" stroke-width="8" fill="none"/>
      <path d="M58,18 H162 L156,60 Q150,96 110,98 Q70,96 64,60 Z" fill="#F2C14E"/>
      <rect x="100" y="96" width="20" height="16" fill="#C89322"/>
      <rect x="74" y="110" width="72" height="20" rx="6" fill="#C8643C"/>
      <polygon points="110,36 115,48 128,49 118,57 121,70 110,63 99,70 102,57 92,49 105,48" fill="#FFFDF7"/>`
  };

  window.renderZoneArt = function (key) {
    const inner = ART[key] || ART.toychest;
    return `<svg class="zone-art" viewBox="0 0 220 140" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${inner}</svg>`;
  };
  window.ZONE_ART_KEYS = Object.keys(ART);
})();
