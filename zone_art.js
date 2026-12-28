// Kawaii drop-target objects (real things, not boxes): fruit bowl, bin, prayer mat, bed...
// Flat pastel shapes with the same glossy-eye face used by shadow_art.js. Zero external files.
// Religious objects (prayer mat) intentionally have NO face, out of respect.
(function () {
  function face(cx, cy, s = 1, sleepy = false) {
    const eyes = sleepy
      ? `<path d="M-15,-3 Q-11,1 -7,-3" stroke="#3B2314" stroke-width="2.6" fill="none" stroke-linecap="round"/>
         <path d="M7,-3 Q11,1 15,-3" stroke="#3B2314" stroke-width="2.6" fill="none" stroke-linecap="round"/>`
      : `<circle cx="-11" cy="-3" r="4.6" fill="#3B2314"/><circle cx="11" cy="-3" r="4.6" fill="#3B2314"/>
         <circle cx="-12.4" cy="-4.6" r="1.7" fill="#FFF"/><circle cx="9.6" cy="-4.6" r="1.7" fill="#FFF"/>`;
    return `<g transform="translate(${cx},${cy}) scale(${s})">
      <ellipse cx="-17" cy="5" rx="7" ry="4" fill="#F79CA5" opacity="0.85"/>
      <ellipse cx="17" cy="5" rx="7" ry="4" fill="#F79CA5" opacity="0.85"/>
      ${eyes}
      <path d="M-5.5,2 Q0,8.5 5.5,2 Z" fill="#B5494F"/></g>`;
  }

  const ART = {
    bookshelf: `
      <rect x="40" y="14" width="140" height="112" rx="14" fill="#E8B98A"/>
      <rect x="50" y="24" width="120" height="40" rx="6" fill="#FFF3E0"/>
      <rect x="58" y="30" width="12" height="34" rx="3" fill="#F28482"/><rect x="73" y="34" width="12" height="30" rx="3" fill="#6EC6F5"/>
      <rect x="88" y="28" width="12" height="36" rx="3" fill="#A6C455"/><rect x="103" y="36" width="12" height="28" rx="3" fill="#FFD166"/>
      <rect x="44" y="64" width="132" height="8" rx="4" fill="#D49A66"/>
      ${face(110, 98, 1.05)}`,
    toychest: `
      <rect x="34" y="26" width="152" height="26" rx="12" fill="#F7B48C"/>
      <rect x="42" y="50" width="136" height="76" rx="16" fill="#F49A3F"/>
      <circle cx="58" cy="22" r="10" fill="#6EC6F5"/><rect x="150" y="10" width="20" height="20" rx="4" fill="#A6C455"/>
      ${face(110, 88, 1.15)}`,
    laundry: `
      <path d="M40,40 L180,40 L166,128 L54,128 Z" fill="#9FD3F2"/>
      <rect x="32" y="30" width="156" height="16" rx="8" fill="#BFE3F8"/>
      <path d="M60,58 L160,58 M58,76 L162,76 M60,112 L160,112" stroke="#FFFFFF" stroke-width="3" opacity="0.55"/>
      <path d="M78,30 Q84,10 98,24 Q104,8 120,26" fill="#F79CA5"/>
      ${face(110, 92, 1.1)}`,
    heartjar: `
      <rect x="58" y="30" width="104" height="100" rx="26" fill="#FFF8E6"/>
      <rect x="70" y="16" width="80" height="18" rx="7" fill="#FFD166"/>
      <path d="M110,118 C70,92 68,62 90,54 C102,50 110,60 110,60 C110,60 118,50 130,54 C152,62 150,92 110,118 Z" fill="#F28482"/>
      ${face(110, 82, 0.85)}`,
    thinkcloud: `
      <circle cx="152" cy="118" r="8" fill="#E3D9F7"/><circle cx="170" cy="128" r="5" fill="#E3D9F7"/>
      <path d="M58,104 Q30,104 32,82 Q34,60 58,62 Q62,32 94,36 Q114,18 138,36 Q170,30 174,62 Q196,68 190,90 Q186,106 162,104 Z" fill="#D9CCF5"/>
      ${face(112, 74, 1.1)}`,
    plate: `
      <ellipse cx="110" cy="80" rx="68" ry="44" fill="#FFFFFF"/>
      <ellipse cx="110" cy="80" rx="48" ry="30" fill="#FDE6C8"/>
      <rect x="24" y="44" width="8" height="74" rx="4" fill="#C7CCD1"/><path d="M20,40 L20,62 M28,40 L28,62 M36,40 L36,62" stroke="#C7CCD1" stroke-width="4" stroke-linecap="round"/>
      <rect x="188" y="44" width="9" height="74" rx="4.5" fill="#C7CCD1"/><ellipse cx="192.5" cy="46" rx="10" ry="14" fill="#C7CCD1"/>
      ${face(110, 80, 1.1)}`,
    thankstar: `
      <polygon points="110,10 128,52 174,56 138,86 150,130 110,106 70,130 82,86 46,56 92,52" fill="#FFD166"/>
      <path d="M30,26 l4,10 l10,4 l-10,4 l-4,10 l-4,-10 l-10,-4 l10,-4 Z M188,90 l3,8 l8,3 l-8,3 l-3,8 l-3,-8 l-8,-3 l8,-3 Z" fill="#FFFFFF"/>
      ${face(110, 78, 1.0)}`,
    fruitbowl: `
      <circle cx="82" cy="50" r="18" fill="#D93644"/><circle cx="112" cy="42" r="20" fill="#FFE45E"/><circle cx="142" cy="52" r="16" fill="#A6C455"/>
      <path d="M28,60 L192,60 Q184,124 110,126 Q36,124 28,60 Z" fill="#F7C6A3"/>
      <ellipse cx="110" cy="60" rx="82" ry="12" fill="#FBDCC4"/>
      ${face(110, 94, 1.1)}`,
    compost: `
      <path d="M58,40 L162,40 L150,128 L70,128 Z" fill="#8FA84E"/>
      <rect x="48" y="26" width="124" height="18" rx="9" fill="#A6C455"/>
      <path d="M110,22 Q96,6 82,14 Q92,28 110,22 Z" fill="#C8E08A"/>
      ${face(110, 84, 1.1)}`,
    bin: `
      <path d="M60,42 L160,42 L150,128 L70,128 Z" fill="#9FB7C9"/>
      <rect x="50" y="28" width="120" height="18" rx="9" fill="#BFD1DE"/>
      <rect x="96" y="16" width="28" height="14" rx="6" fill="#9FB7C9"/>
      ${face(110, 86, 1.1)}`,
    planter: `
      <path d="M110,58 L110,26" stroke="#6B8E3A" stroke-width="6" stroke-linecap="round"/>
      <ellipse cx="92" cy="28" rx="18" ry="10" fill="#A6C455" transform="rotate(-22 92 28)"/>
      <ellipse cx="128" cy="28" rx="18" ry="10" fill="#A6C455" transform="rotate(22 128 28)"/>
      <rect x="54" y="52" width="112" height="18" rx="8" fill="#F2A27E"/>
      <path d="M62,68 L158,68 L146,128 L74,128 Z" fill="#E88B66"/>
      ${face(110, 96, 1.05)}`,
    house: `
      <path d="M40,66 L110,14 L180,66 Z" fill="#F28482"/>
      <rect x="54" y="62" width="112" height="66" rx="8" fill="#FFF3E0"/>
      <path d="M92,128 L92,96 A18,18 0 0,1 128,96 L128,128 Z" fill="#6EC6F5"/>
      <circle cx="122" cy="110" r="3" fill="#FFF"/>
      ${face(110, 78, 0.85)}`,
    gift: `
      <rect x="50" y="34" width="120" height="22" rx="8" fill="#F7A8B8"/>
      <rect x="58" y="54" width="104" height="74" rx="12" fill="#F28482"/>
      <rect x="102" y="34" width="16" height="94" fill="#FFE45E"/>
      <circle cx="96" cy="26" r="11" fill="#FFE45E"/><circle cx="124" cy="26" r="11" fill="#FFE45E"/>
      ${face(84, 92, 0.85)}${""}`,
    bed: `
      <rect x="22" y="40" width="16" height="88" rx="7" fill="#E8B98A"/><rect x="182" y="64" width="16" height="64" rx="7" fill="#E8B98A"/>
      <rect x="30" y="72" width="164" height="42" rx="14" fill="#9FD3F2"/>
      <rect x="40" y="52" width="58" height="28" rx="13" fill="#FFFFFF"/>
      <path d="M168,14 A20,20 0 1,0 186,40 A15,15 0 1,1 168,14 Z" fill="#FFE45E"/>
      ${face(130, 92, 0.95, true)}`,
    sun: `
      <g stroke="#FFD166" stroke-width="8" stroke-linecap="round">
        <path d="M110,6 L110,22 M110,118 L110,134 M46,70 L30,70 M174,70 L190,70 M66,26 L56,16 M154,26 L164,16 M66,114 L56,124 M154,114 L164,124"/></g>
      <circle cx="110" cy="70" r="42" fill="#FFE45E"/>
      ${face(110, 74, 1.1)}`,
    prayermat: `
      <rect x="58" y="10" width="104" height="122" rx="10" fill="#8FA84E"/>
      <rect x="68" y="20" width="84" height="102" rx="6" fill="#A6C455" stroke="#FFF3E0" stroke-width="3"/>
      <path d="M84,108 L84,62 Q110,30 136,62 L136,108 Z" fill="#FFF3E0"/>
      <circle cx="110" cy="84" r="8" fill="#F49A3F"/>
      <path d="M62,6 L158,6 M62,136 L158,136" stroke="#FFF3E0" stroke-width="3" stroke-dasharray="4 5"/>`,
    sink: `
      <path d="M110,40 L110,22 L140,22" stroke="#C7CCD1" stroke-width="9" fill="none" stroke-linecap="round"/>
      <circle cx="140" cy="34" r="4" fill="#6EC6F5"/><circle cx="140" cy="46" r="3" fill="#6EC6F5"/>
      <path d="M34,56 L186,56 Q180,118 110,120 Q40,118 34,56 Z" fill="#BFE3F8"/>
      <circle cx="60" cy="44" r="10" fill="#FFFFFF" opacity="0.9"/><circle cx="74" cy="36" r="7" fill="#FFFFFF" opacity="0.9"/>
      <rect x="96" y="118" width="28" height="14" rx="4" fill="#9FB7C9"/>
      ${face(110, 84, 1.05)}`,
    trophy: `
      <path d="M62,30 Q30,30 34,56 Q38,76 70,76" stroke="#F4C430" stroke-width="8" fill="none"/>
      <path d="M158,30 Q190,30 186,56 Q182,76 150,76" stroke="#F4C430" stroke-width="8" fill="none"/>
      <path d="M60,18 L160,18 L156,60 Q150,96 110,98 Q70,96 64,60 Z" fill="#FFD166"/>
      <rect x="100" y="96" width="20" height="16" fill="#F4C430"/><rect x="74" y="110" width="72" height="20" rx="6" fill="#E8B98A"/>
      ${face(110, 56, 1.0)}`
  };

  window.renderZoneArt = function (key) {
    const inner = ART[key] || ART.toychest;
    return `<svg class="zone-art" viewBox="0 0 220 140" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${inner}</svg>`;
  };
  window.ZONE_ART_KEYS = Object.keys(ART);
})();
