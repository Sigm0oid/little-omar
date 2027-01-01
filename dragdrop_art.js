// Bright, chunky Drag-and-Drop to the Correct Spot art & 36-level pool for Little Omar (ages 2-5).
// 36 distinct levels (22 Islamic >61% + 14 joyful nature/everyday levels), zero reading required.
(function () {
  function svgWrap(inner, size = 104) {
    return `<svg viewBox="0 0 120 120" width="${size}" height="${size}" xmlns="http://www.w3.org/2000/svg">${inner}</svg>`;
  }

  // 24 unmistakable Item -> Drop Spot pairs (14 Islamic + 10 toddler nature/everyday)
  const PAIRS = {
    // ================= 14 ISLAMIC PAIRS =================
    lantern_arch: {
      islamic: true,
      itemKey: "lantern", itemLabel: "Lantern",
      spotKey: "mosque_arch", spotLabel: "Mosque Arch", spotColor: "#2FA8A0",
      itemArt: `
        <circle cx="60" cy="14" r="6" fill="none" stroke="#C88B14" stroke-width="3.5"/>
        <path d="M40,40 Q42,20 60,20 Q78,20 80,40 Z" fill="#E07A38" stroke="#9C4614" stroke-width="2.5"/>
        <rect x="34" y="38" width="52" height="8" rx="4" fill="#F2C14E" stroke="#B57B10" stroke-width="2.2"/>
        <polygon points="38,46 82,46 74,88 46,88" fill="#FFF2A8" stroke="#B57B10" stroke-width="2.6"/>
        <ellipse cx="60" cy="67" rx="10" ry="14" fill="#FFD23F"/>
        <polygon points="42,88 78,88 84,104 36,104" fill="#E07A38" stroke="#9C4614" stroke-width="2.4"/>
      `,
      spotArt: `
        <rect x="12" y="14" width="96" height="94" rx="14" fill="#2FA8A0" stroke="#1C6E68" stroke-width="3"/>
        <path d="M26,108 V54 Q60,20 94,54 V108 Z" fill="#D8F3F0" stroke="#F2C14E" stroke-width="3.5"/>
        <line x1="60" y1="30" x2="60" y2="50" stroke="#C88B14" stroke-width="3" stroke-linecap="round"/>
        <circle cx="60" cy="52" r="4.5" fill="none" stroke="#C88B14" stroke-width="2.5"/>
      `
    },

    mat_corner: {
      islamic: true,
      itemKey: "prayer_mat", itemLabel: "Prayer Mat",
      spotKey: "prayer_corner", spotLabel: "Prayer Corner", spotColor: "#3D9A8B",
      itemArt: `
        <g stroke="#E6B84C" stroke-width="3" stroke-linecap="round">
          <line x1="36" y1="14" x2="36" y2="22"/><line x1="52" y1="14" x2="52" y2="22"/>
          <line x1="68" y1="14" x2="68" y2="22"/><line x1="84" y1="14" x2="84" y2="22"/>
          <line x1="36" y1="98" x2="36" y2="106"/><line x1="52" y1="98" x2="52" y2="106"/>
          <line x1="68" y1="98" x2="68" y2="106"/><line x1="84" y1="98" x2="84" y2="106"/>
        </g>
        <rect x="28" y="21" width="64" height="78" rx="6" fill="#2FA8A0" stroke="#1B6B66" stroke-width="2.6"/>
        <path d="M42,88 L42,54 Q60,34 78,54 L78,88 Z" fill="#FFF6E0" stroke="#F2C14E" stroke-width="2.4"/>
        <circle cx="60" cy="60" r="6" fill="#F2C14E"/>
      `,
      spotArt: `
        <rect x="12" y="14" width="96" height="94" rx="14" fill="#F7E4C6" stroke="#C89B62" stroke-width="3"/>
        <path d="M36,54 V30 Q60,16 84,30 V54 Z" fill="#A9DEF9" stroke="#C89B62" stroke-width="2.5"/>
        <rect x="12" y="60" width="96" height="48" rx="10" fill="#E8C293"/>
        <rect x="30" y="68" width="60" height="32" rx="6" fill="none" stroke="#2FA8A0" stroke-width="3" stroke-dasharray="6 4"/>
      `
    },

    dates_bowl: {
      islamic: true,
      itemKey: "dates", itemLabel: "Dates",
      spotKey: "iftar_bowl", spotLabel: "Iftar Bowl", spotColor: "#E0A52A",
      itemArt: `
        <path d="M60,16 L60,42" stroke="#6E4720" stroke-width="5" stroke-linecap="round"/>
        <path d="M60,26 Q34,16 24,30 Q40,36 58,32 Z" fill="#52B848" stroke="#2B7A24" stroke-width="2"/>
        <path d="M60,26 Q86,16 96,30 Q80,36 62,32 Z" fill="#52B848" stroke="#2B7A24" stroke-width="2"/>
        <ellipse cx="40" cy="68" rx="14" ry="20" transform="rotate(-14 40 68)" fill="#7D3E1C" stroke="#4D220B" stroke-width="2.5"/>
        <ellipse cx="80" cy="68" rx="14" ry="20" transform="rotate(14 80 68)" fill="#7D3E1C" stroke="#4D220B" stroke-width="2.5"/>
        <ellipse cx="60" cy="78" rx="15" ry="21" fill="#944B22" stroke="#4D220B" stroke-width="2.5"/>
      `,
      spotArt: `
        <rect x="10" y="88" width="100" height="16" rx="8" fill="#D9B482"/>
        <path d="M18,56 L102,56 Q96,98 60,100 Q24,98 18,56 Z" fill="#F2C14E" stroke="#B57B10" stroke-width="3"/>
        <rect x="14" y="48" width="92" height="12" rx="6" fill="#E0A52A" stroke="#B57B10" stroke-width="2.5"/>
        <path d="M28,74 L92,74" stroke="#FFF4C2" stroke-width="4" stroke-dasharray="8 8" stroke-linecap="round"/>
      `
    },

    quran_rehal: {
      islamic: true,
      itemKey: "quran", itemLabel: "Quran",
      spotKey: "rehal_stand", spotLabel: "Rehal Stand", spotColor: "#A66534",
      itemArt: `
        <rect x="26" y="18" width="68" height="84" rx="8" fill="#2FA8A0" stroke="#18615C" stroke-width="3"/>
        <rect x="26" y="18" width="14" height="84" rx="5" fill="#1F7F78"/>
        <rect x="46" y="28" width="40" height="64" rx="4" fill="none" stroke="#F2C14E" stroke-width="2.8"/>
        <polygon points="66,46 76,60 66,74 56,60" fill="#F2C14E"/>
        <circle cx="66" cy="60" r="5" fill="#FFFDF5"/>
      `,
      spotArt: `
        <path d="M24,38 L90,102 L76,108 L14,48 Z" fill="#A66534" stroke="#6E3B16" stroke-width="2.8" stroke-linejoin="round"/>
        <path d="M96,38 L30,102 L44,108 L106,48 Z" fill="#C47C42" stroke="#6E3B16" stroke-width="2.8" stroke-linejoin="round"/>
        <path d="M26,34 L60,60 L94,34" fill="none" stroke="#F2C14E" stroke-width="3.5" stroke-dasharray="6 4" stroke-linecap="round"/>
      `
    },

    tasbih_cushion: {
      islamic: true,
      itemKey: "tasbih", itemLabel: "Tasbih",
      spotKey: "velvet_cushion", spotLabel: "Prayer Cushion", spotColor: "#E06A4E",
      itemArt: `
        <circle cx="60" cy="46" r="28" fill="none" stroke="#C88B14" stroke-width="3"/>
        <g fill="#2FA8A0" stroke="#18615C" stroke-width="2">
          <circle cx="60" cy="18" r="7"/><circle cx="80" cy="26" r="7"/>
          <circle cx="88" cy="46" r="7"/><circle cx="80" cy="66" r="7"/>
          <circle cx="40" cy="26" r="7"/><circle cx="32" cy="46" r="7"/><circle cx="40" cy="66" r="7"/>
        </g>
        <ellipse cx="60" cy="80" rx="7" ry="9" fill="#F2C14E" stroke="#B57B10" stroke-width="2.2"/>
        <polygon points="54,88 66,88 72,108 48,108" fill="#F2C14E" stroke="#B57B10" stroke-width="2.2"/>
      `,
      spotArt: `
        <rect x="16" y="24" width="88" height="72" rx="20" fill="#E88462" stroke="#B5492A" stroke-width="3"/>
        <rect x="26" y="34" width="68" height="52" rx="14" fill="#F4A588" stroke="#F2C14E" stroke-width="2.5" stroke-dasharray="6 4"/>
        <circle cx="16" cy="24" r="6" fill="#F2C14E"/><circle cx="104" cy="24" r="6" fill="#F2C14E"/>
        <circle cx="16" cy="96" r="6" fill="#F2C14E"/><circle cx="104" cy="96" r="6" fill="#F2C14E"/>
      `
    },

    crescent_sky: {
      islamic: true,
      itemKey: "crescent", itemLabel: "Crescent Moon",
      spotKey: "night_sky", spotLabel: "Night Sky", spotColor: "#324372",
      itemArt: `
        <path d="M74,18 A40,40 0 1,0 94,88 A31,31 0 1,1 74,18 Z" fill="#FFD23F" stroke="#C88B14" stroke-width="3" stroke-linejoin="round"/>
        <polygon points="84,36 88,46 98,47 90,54 92,64 84,58 76,64 78,54 70,47 80,46" fill="#FFF2A8" stroke="#C88B14" stroke-width="1.8"/>
      `,
      spotArt: `
        <rect x="12" y="14" width="96" height="92" rx="16" fill="#2A3960" stroke="#18223D" stroke-width="3"/>
        <circle cx="32" cy="34" r="4" fill="#FFE8A3"/><circle cx="88" cy="36" r="4.5" fill="#FFFDF5"/>
        <circle cx="38" cy="84" r="3.5" fill="#FFFDF5"/><circle cx="84" cy="80" r="4" fill="#FFE8A3"/>
        <circle cx="60" cy="58" r="22" fill="none" stroke="#F2C14E" stroke-width="3" stroke-dasharray="6 5" opacity="0.8"/>
      `
    },

    camel_oasis: {
      islamic: true,
      itemKey: "camel", itemLabel: "Camel",
      spotKey: "desert_oasis", spotLabel: "Desert Oasis", spotColor: "#E3B065",
      itemArt: `
        <rect x="44" y="76" width="10" height="28" rx="5" fill="#D99B58" stroke="#8C5824" stroke-width="2.2"/>
        <rect x="76" y="76" width="10" height="28" rx="5" fill="#D99B58" stroke="#8C5824" stroke-width="2.2"/>
        <path d="M40,68 Q40,52 54,50 Q66,28 80,50 Q94,52 94,68 Q94,84 68,84 Q40,84 40,68 Z" fill="#E6AE68" stroke="#8C5824" stroke-width="2.5"/>
        <path d="M56,48 Q68,38 80,48 L78,64 L58,64 Z" fill="#2FA8A0" stroke="#F2C14E" stroke-width="2"/>
        <path d="M44,68 Q26,68 24,42 L36,42 Q38,56 50,58 Z" fill="#E6AE68" stroke="#8C5824" stroke-width="2.4"/>
        <ellipse cx="26" cy="36" rx="14" ry="11" fill="#E6AE68" stroke="#8C5824" stroke-width="2.4"/>
        <circle cx="24" cy="34" r="3.5" fill="#1E1B18"/>
      `,
      spotArt: `
        <rect x="12" y="14" width="96" height="92" rx="16" fill="#FFE6B8" stroke="#D9A052" stroke-width="3"/>
        <path d="M12,72 Q60,54 108,72 V106 H12 Z" fill="#E8B86D"/>
        <ellipse cx="64" cy="88" rx="32" ry="10" fill="#46BBB3"/>
        <path d="M36,78 Q38,52 44,36" stroke="#8C5824" stroke-width="6" fill="none" stroke-linecap="round"/>
        <path d="M44,36 Q24,26 18,40 M44,36 Q64,26 68,40 M44,36 Q42,18 54,22" stroke="#4DB346" stroke-width="6" fill="none" stroke-linecap="round"/>
      `
    },

    water_olive: {
      islamic: true,
      itemKey: "water_drop", itemLabel: "Water Drop",
      spotKey: "olive_tree", spotLabel: "Olive Tree", spotColor: "#59B54E",
      itemArt: `
        <path d="M60,14 C36,48 26,64 26,78 A34,34 0 0,0 94,78 C94,64 84,48 60,14 Z" fill="#46B8E8" stroke="#1F7EA8" stroke-width="3"/>
        <ellipse cx="47" cy="70" rx="7" ry="14" fill="#FFFFFF" opacity="0.55" transform="rotate(-16 47 70)"/>
      `,
      spotArt: `
        <rect x="12" y="14" width="96" height="92" rx="16" fill="#D4F2E8" stroke="#4B9E54" stroke-width="3"/>
        <rect x="52" y="64" width="16" height="36" rx="5" fill="#8C5824"/>
        <circle cx="42" cy="52" r="22" fill="#59B54E"/>
        <circle cx="78" cy="52" r="22" fill="#59B54E"/>
        <circle cx="60" cy="38" r="24" fill="#6EC962"/>
        <circle cx="46" cy="54" r="4" fill="#3E5C2C"/><circle cx="72" cy="46" r="4" fill="#3E5C2C"/>
      `
    },

    kufi_stand: {
      islamic: true,
      itemKey: "kufi_cap", itemLabel: "Kufi Cap",
      spotKey: "hat_stand", spotLabel: "Cap Stand", spotColor: "#3A6FA5",
      itemArt: `
        <path d="M20,82 Q20,28 60,28 Q100,28 100,82 Q60,94 20,82 Z" fill="#FFFDF5" stroke="#5A4230" stroke-width="2.8"/>
        <path d="M22,44 Q60,34 98,44" stroke="#3A6FA5" stroke-width="3.5" fill="none"/>
        <polygon points="44,58 52,48 60,58 52,68" fill="#2FA8A0"/>
        <polygon points="60,58 68,48 76,58 68,68" fill="#F2C14E"/>
        <path d="M20,76 Q60,86 100,76" stroke="#2FA8A0" stroke-width="4" fill="none"/>
      `,
      spotArt: `
        <rect x="54" y="42" width="12" height="58" rx="5" fill="#A66B38" stroke="#6E411C" stroke-width="2.5"/>
        <ellipse cx="60" cy="100" rx="34" ry="9" fill="#C48248" stroke="#6E411C" stroke-width="2.5"/>
        <circle cx="60" cy="36" r="14" fill="#E3B583" stroke="#6E411C" stroke-width="2.5"/>
      `
    },

    zamzam_tray: {
      islamic: true,
      itemKey: "zamzam_cup", itemLabel: "Zamzam Cup",
      spotKey: "zamzam_tray", spotLabel: "Zamzam Tray", spotColor: "#D99B1C",
      itemArt: `
        <path d="M32,24 L88,24 L78,98 L42,98 Z" fill="#FFFFFF" stroke="#5FA8D3" stroke-width="3" stroke-linejoin="round"/>
        <path d="M36,46 L84,46 L76,94 L44,94 Z" fill="#5FC4E8"/>
        <ellipse cx="60" cy="46" rx="24" ry="6" fill="#A9E6FA"/>
      `,
      spotArt: `
        <ellipse cx="60" cy="94" rx="46" ry="12" fill="#2FA8A0" stroke="#1B6B66" stroke-width="3"/>
        <path d="M32,76 Q14,68 18,46 L34,58 Z" fill="#F2C14E" stroke="#B57B10" stroke-width="2.2"/>
        <ellipse cx="44" cy="72" rx="16" ry="16" fill="#FFD23F" stroke="#B57B10" stroke-width="2.4"/>
        <rect x="38" y="46" width="12" height="14" fill="#E0A52A" stroke="#B57B10" stroke-width="2"/>
        <circle cx="80" cy="84" r="12" fill="none" stroke="#FFF4C2" stroke-width="3" stroke-dasharray="5 4"/>
      `
    },

    sticks_drum: {
      islamic: true,
      itemKey: "drumstick", itemLabel: "Drumsticks",
      spotKey: "ramadan_drum", spotLabel: "Ramadan Drum", spotColor: "#D94E3B",
      itemArt: `
        <line x1="22" y1="24" x2="94" y2="96" stroke="#A66534" stroke-width="8" stroke-linecap="round"/>
        <circle cx="22" cy="24" r="11" fill="#FFD23F" stroke="#B57B10" stroke-width="2.5"/>
        <line x1="98" y1="24" x2="26" y2="96" stroke="#C47C42" stroke-width="8" stroke-linecap="round"/>
        <circle cx="98" cy="24" r="11" fill="#FFD23F" stroke="#B57B10" stroke-width="2.5"/>
      `,
      spotArt: `
        <path d="M20,44 L100,44 L100,90 Q60,108 20,90 Z" fill="#D94E3B" stroke="#8C2618" stroke-width="3"/>
        <polyline points="24,52 38,92 52,54 66,94 80,54 96,90" fill="none" stroke="#FFF4D4" stroke-width="3.5" stroke-linejoin="round"/>
        <ellipse cx="60" cy="44" rx="40" ry="14" fill="#FFF4D4" stroke="#B5894C" stroke-width="3"/>
      `
    },

    finial_dome: {
      islamic: true,
      itemKey: "golden_dome", itemLabel: "Crescent Finial",
      spotKey: "masjid_roof", spotLabel: "Mosque Dome", spotColor: "#2FA8A0",
      itemArt: `
        <line x1="60" y1="54" x2="60" y2="104" stroke="#C88B14" stroke-width="7" stroke-linecap="round"/>
        <circle cx="60" cy="76" r="10" fill="#F2C14E" stroke="#B57B10" stroke-width="2.5"/>
        <path d="M70,18 A24,24 0 1,0 82,58 A18,18 0 1,1 70,18 Z" fill="#FFD23F" stroke="#B57B10" stroke-width="2.6"/>
      `,
      spotArt: `
        <path d="M18,92 Q18,34 60,34 Q102,34 102,92 Z" fill="#2FA8A0" stroke="#1B6B66" stroke-width="3"/>
        <rect x="12" y="90" width="96" height="16" rx="6" fill="#FFF5DF" stroke="#B68B4C" stroke-width="2.6"/>
        <circle cx="60" cy="24" r="9" fill="none" stroke="#F2C14E" stroke-width="3" stroke-dasharray="4 4"/>
      `
    },

    coin_charity: {
      islamic: true,
      itemKey: "charity_coin", itemLabel: "Sadaqah Coin",
      spotKey: "charity_box", spotLabel: "Charity Box", spotColor: "#46A876",
      itemArt: `
        <circle cx="60" cy="60" r="36" fill="#FFD23F" stroke="#C88B14" stroke-width="4"/>
        <circle cx="60" cy="60" r="26" fill="none" stroke="#E0A52A" stroke-width="3"/>
        <path d="M60,76 C44,64 42,50 52,46 C56,44 60,49 60,49 C60,49 64,44 68,46 C78,50 76,64 60,76 Z" fill="#F07156"/>
      `,
      spotArt: `
        <rect x="20" y="34" width="80" height="70" rx="10" fill="#46A876" stroke="#256E48" stroke-width="3"/>
        <rect x="16" y="26" width="88" height="16" rx="6" fill="#5CC48E" stroke="#256E48" stroke-width="2.8"/>
        <rect x="42" y="31" width="36" height="6" rx="3" fill="#1E3F2C"/>
        <path d="M60,86 C46,75 44,63 53,59 C57,57 60,61 60,61 C60,61 63,57 67,59 C76,63 74,75 60,86 Z" fill="#FFFDF5"/>
      `
    },

    gift_eid: {
      islamic: true,
      itemKey: "eid_gift", itemLabel: "Eid Gift",
      spotKey: "eid_banner", spotLabel: "Eid Table", spotColor: "#9B6BC9",
      itemArt: `
        <rect x="22" y="42" width="76" height="62" rx="8" fill="#FF7B54" stroke="#B53E1E" stroke-width="2.8"/>
        <rect x="18" y="30" width="84" height="18" rx="6" fill="#FF9270" stroke="#B53E1E" stroke-width="2.8"/>
        <rect x="52" y="30" width="16" height="74" fill="#FFD23F"/>
        <ellipse cx="46" cy="24" rx="14" ry="8" fill="#FFD23F" stroke="#B57B10" stroke-width="2.2" transform="rotate(-18 46 24)"/>
        <ellipse cx="74" cy="24" rx="14" ry="8" fill="#FFD23F" stroke="#B57B10" stroke-width="2.2" transform="rotate(18 74 24)"/>
      `,
      spotArt: `
        <path d="M12,26 Q60,44 108,26" fill="none" stroke="#B57B10" stroke-width="3"/>
        <polygon points="20,28 36,34 26,48" fill="#2FA8A0"/>
        <polygon points="50,34 68,34 59,50" fill="#FFD23F"/>
        <polygon points="84,34 100,28 94,48" fill="#FF7B54"/>
        <rect x="14" y="76" width="92" height="14" rx="5" fill="#C47C42" stroke="#7A481E" stroke-width="2.5"/>
        <rect x="24" y="90" width="10" height="18" fill="#8C5824"/><rect x="86" y="90" width="10" height="18" fill="#8C5824"/>
      `
    },

    // ================= 10 JOYFUL TODDLER NATURE / EVERYDAY PAIRS =================
    bee_flower: {
      islamic: false,
      itemKey: "bee", itemLabel: "Honeybee",
      spotKey: "sunflower", spotLabel: "Flower", spotColor: "#F2C14E",
      itemArt: `
        <ellipse cx="48" cy="36" rx="13" ry="18" transform="rotate(-20 48 36)" fill="#FFFFFF" stroke="#5FA8D3" stroke-width="2.2"/>
        <ellipse cx="70" cy="36" rx="13" ry="18" transform="rotate(20 70 36)" fill="#FFFFFF" stroke="#5FA8D3" stroke-width="2.2"/>
        <ellipse cx="62" cy="64" rx="30" ry="22" fill="#FFD23F" stroke="#3B2414" stroke-width="2.8"/>
        <rect x="52" y="43" width="9" height="42" fill="#3B2414"/>
        <rect x="69" y="44" width="9" height="40" fill="#3B2414"/>
        <circle cx="38" cy="60" r="14" fill="#FFD23F" stroke="#3B2414" stroke-width="2.6"/>
        <circle cx="34" cy="58" r="3.5" fill="#1E1B18"/>
      `,
      spotArt: `
        <rect x="55" y="64" width="10" height="44" rx="5" fill="#4DB346"/>
        <circle cx="60" cy="24" r="14" fill="#FF84A8"/><circle cx="84" cy="38" r="14" fill="#FF84A8"/>
        <circle cx="84" cy="64" r="14" fill="#FF84A8"/><circle cx="60" cy="78" r="14" fill="#FF84A8"/>
        <circle cx="36" cy="64" r="14" fill="#FF84A8"/><circle cx="36" cy="38" r="14" fill="#FF84A8"/>
        <circle cx="60" cy="51" r="18" fill="#FFD23F" stroke="#C88B14" stroke-width="2.5"/>
      `
    },

    fish_pond: {
      islamic: false,
      itemKey: "fish", itemLabel: "Orange Fish",
      spotKey: "blue_pond", spotLabel: "Water Pond", spotColor: "#46B8D6",
      itemArt: `
        <polygon points="78,60 106,36 106,84" fill="#FF7B3B" stroke="#B54614" stroke-width="2.6" stroke-linejoin="round"/>
        <ellipse cx="54" cy="60" rx="34" ry="24" fill="#FF8F40" stroke="#B54614" stroke-width="2.8"/>
        <path d="M52,37 Q64,60 52,83" fill="none" stroke="#FFF4D4" stroke-width="7"/>
        <circle cx="36" cy="55" r="5.5" fill="#FFFFFF"/><circle cx="35" cy="55" r="3.2" fill="#1E1B18"/>
      `,
      spotArt: `
        <ellipse cx="60" cy="66" rx="48" ry="34" fill="#46B8D6" stroke="#2286A3" stroke-width="3"/>
        <ellipse cx="60" cy="64" rx="34" ry="20" fill="#82DCF0" opacity="0.6"/>
        <path d="M36,64 Q48,56 60,64 T84,64" fill="none" stroke="#FFFFFF" stroke-width="3.5" stroke-linecap="round"/>
      `
    },

    apple_basket: {
      islamic: false,
      itemKey: "apple", itemLabel: "Red Apple",
      spotKey: "picnic_basket", spotLabel: "Fruit Basket", spotColor: "#D99B58",
      itemArt: `
        <path d="M60,30 Q64,14 69,12" fill="none" stroke="#7A4420" stroke-width="6" stroke-linecap="round"/>
        <ellipse cx="76" cy="24" rx="13" ry="6.5" fill="#52C44B" stroke="#227A20" stroke-width="2.2" transform="rotate(-24 76 24)"/>
        <path d="M60,34 C41,22 20,38 23,68 C26,96 45,109 60,103 C75,109 94,96 97,68 C100,38 79,22 60,34 Z" fill="#F2483E" stroke="#B3241C" stroke-width="2.8"/>
      `,
      spotArt: `
        <path d="M26,56 Q60,14 94,56" fill="none" stroke="#9C622B" stroke-width="7" stroke-linecap="round"/>
        <path d="M18,54 L102,54 L90,104 L30,104 Z" fill="#D99B58" stroke="#8C5824" stroke-width="3" stroke-linejoin="round"/>
        <line x1="24" y1="72" x2="96" y2="72" stroke="#9C622B" stroke-width="3"/>
        <line x1="28" y1="88" x2="92" y2="88" stroke="#9C622B" stroke-width="3"/>
      `
    },

    book_shelf: {
      islamic: false,
      itemKey: "book", itemLabel: "Storybook",
      spotKey: "bookshelf", spotLabel: "Bookshelf", spotColor: "#A66B38",
      itemArt: `
        <rect x="26" y="20" width="68" height="80" rx="8" fill="#4692D6" stroke="#22588C" stroke-width="3"/>
        <rect x="26" y="20" width="14" height="80" rx="5" fill="#2E6CA6"/>
        <circle cx="66" cy="54" r="14" fill="#FFD23F"/>
        <rect x="48" y="76" width="36" height="8" rx="4" fill="#FFFFFF" opacity="0.85"/>
      `,
      spotArt: `
        <rect x="14" y="18" width="92" height="88" rx="8" fill="#C48248" stroke="#7A481E" stroke-width="3"/>
        <rect x="22" y="26" width="76" height="32" fill="#F6E9D2"/>
        <rect x="22" y="66" width="76" height="32" fill="#F6E9D2"/>
        <rect x="26" y="34" width="14" height="24" rx="2" fill="#E05242"/>
        <rect x="42" y="32" width="14" height="26" rx="2" fill="#59B54E"/>
        <rect x="74" y="70" width="18" height="28" rx="2" fill="#FFD23F"/>
      `
    },

    bunny_carrots: {
      islamic: false,
      itemKey: "bunny", itemLabel: "Bunny",
      spotKey: "carrot_patch", spotLabel: "Carrot Patch", spotColor: "#FF7B2E",
      itemArt: `
        <ellipse cx="47" cy="28" rx="8.5" ry="20" fill="#FFFDF9" stroke="#B8A99A" stroke-width="2.5" transform="rotate(-10 47 28)"/>
        <ellipse cx="73" cy="28" rx="8.5" ry="20" fill="#FFFDF9" stroke="#B8A99A" stroke-width="2.5" transform="rotate(10 73 28)"/>
        <ellipse cx="60" cy="84" rx="22" ry="20" fill="#FFFDF9" stroke="#B8A99A" stroke-width="2.5"/>
        <circle cx="60" cy="54" r="22" fill="#FFFDF9" stroke="#B8A99A" stroke-width="2.5"/>
        <circle cx="51" cy="52" r="4" fill="#1E1B18"/><circle cx="69" cy="52" r="4" fill="#1E1B18"/>
        <ellipse cx="60" cy="59" rx="4" ry="3" fill="#F27B9B"/>
      `,
      spotArt: `
        <rect x="14" y="64" width="92" height="40" rx="12" fill="#8C5824" stroke="#5A3312" stroke-width="3"/>
        <polygon points="30,66 48,66 39,96" fill="#FF7B2E"/>
        <polygon points="72,66 90,66 81,96" fill="#FF7B2E"/>
        <path d="M39,66 L32,46 M39,66 L46,46 M81,66 L74,46 M81,66 L88,46" stroke="#4DB346" stroke-width="5" stroke-linecap="round"/>
      `
    },

    bird_nest: {
      islamic: false,
      itemKey: "bird", itemLabel: "Blue Bird",
      spotKey: "bird_nest", spotLabel: "Cozy Nest", spotColor: "#9A6842",
      itemArt: `
        <ellipse cx="56" cy="66" rx="28" ry="22" fill="#46A8E0" stroke="#226B96" stroke-width="2.8"/>
        <circle cx="76" cy="48" r="18" fill="#46A8E0" stroke="#226B96" stroke-width="2.6"/>
        <polygon points="92,46 106,51 92,56" fill="#FFD23F" stroke="#B57B10" stroke-width="2"/>
        <circle cx="80" cy="45" r="4" fill="#1E1B18"/>
        <polygon points="28,66 12,56 18,76" fill="#2E8BC4"/>
      `,
      spotArt: `
        <path d="M18,56 L102,56 Q96,102 60,104 Q24,102 18,56 Z" fill="#A66B38" stroke="#6E411C" stroke-width="3"/>
        <ellipse cx="60" cy="56" rx="42" ry="12" fill="#7D4C22"/>
        <path d="M26,74 Q60,86 94,74 M30,88 Q60,98 90,88" fill="none" stroke="#6E411C" stroke-width="3" stroke-linecap="round"/>
      `
    },

    frog_lily: {
      islamic: false,
      itemKey: "frog", itemLabel: "Frog",
      spotKey: "lily_pad", spotLabel: "Lily Pad", spotColor: "#4DB346",
      itemArt: `
        <circle cx="42" cy="38" r="13" fill="#59CC4E" stroke="#267A1E" stroke-width="2.5"/>
        <circle cx="78" cy="38" r="13" fill="#59CC4E" stroke="#267A1E" stroke-width="2.5"/>
        <ellipse cx="60" cy="68" rx="32" ry="26" fill="#59CC4E" stroke="#267A1E" stroke-width="2.6"/>
        <circle cx="42" cy="38" r="7" fill="#FFFFFF"/><circle cx="42" cy="38" r="4" fill="#1E1B18"/>
        <circle cx="78" cy="38" r="7" fill="#FFFFFF"/><circle cx="78" cy="38" r="4" fill="#1E1B18"/>
        <path d="M44,64 Q60,76 76,64" fill="none" stroke="#1E5C17" stroke-width="3.2" stroke-linecap="round"/>
      `,
      spotArt: `
        <ellipse cx="60" cy="70" rx="46" ry="30" fill="#4DB346" stroke="#267022" stroke-width="3"/>
        <polygon points="60,70 106,58 106,82" fill="#7BD6EC"/>
        <circle cx="42" cy="54" r="10" fill="#FFA6C4"/>
        <circle cx="42" cy="54" r="4.5" fill="#FFD23F"/>
      `
    },

    duck_tub: {
      islamic: false,
      itemKey: "duck", itemLabel: "Yellow Duck",
      spotKey: "bubble_bath", spotLabel: "Splash Pond", spotColor: "#5FC4E8",
      itemArt: `
        <ellipse cx="56" cy="72" rx="32" ry="22" fill="#FFD23F" stroke="#C88B14" stroke-width="2.8"/>
        <circle cx="74" cy="44" r="18" fill="#FFD23F" stroke="#C88B14" stroke-width="2.6"/>
        <ellipse cx="94" cy="48" rx="11" ry="6" fill="#FF8C24" stroke="#B55808" stroke-width="2"/>
        <circle cx="78" cy="41" r="4" fill="#1E1B18"/>
      `,
      spotArt: `
        <path d="M16,56 L104,56 Q98,102 60,104 Q22,102 16,56 Z" fill="#FFFFFF" stroke="#5FA8D3" stroke-width="3"/>
        <circle cx="34" cy="48" r="12" fill="#D8F3FC" stroke="#7CC8E8" stroke-width="2"/>
        <circle cx="60" cy="44" r="15" fill="#D8F3FC" stroke="#7CC8E8" stroke-width="2"/>
        <circle cx="86" cy="48" r="12" fill="#D8F3FC" stroke="#7CC8E8" stroke-width="2"/>
      `
    },

    star_cloud: {
      islamic: false,
      itemKey: "star", itemLabel: "Golden Star",
      spotKey: "cloud_sky", spotLabel: "Cloud Sky", spotColor: "#5FA8D3",
      itemArt: `
        <polygon points="60,14 73,44 106,46 80,68 88,100 60,82 32,100 40,68 14,46 47,44" fill="#FFD23F" stroke="#C88B14" stroke-width="3" stroke-linejoin="round"/>
      `,
      spotArt: `
        <rect x="12" y="14" width="96" height="92" rx="16" fill="#8FD3F4" stroke="#4692C4" stroke-width="3"/>
        <circle cx="40" cy="72" r="18" fill="#FFFFFF"/><circle cx="62" cy="64" r="22" fill="#FFFFFF"/>
        <circle cx="84" cy="72" r="16" fill="#FFFFFF"/><rect x="38" y="68" width="48" height="20" rx="10" fill="#FFFFFF"/>
      `
    },

    banana_plate: {
      islamic: false,
      itemKey: "banana", itemLabel: "Banana",
      spotKey: "fruit_plate", spotLabel: "Snack Plate", spotColor: "#FF7B54",
      itemArt: `
        <path d="M84,22 L92,26 L88,35 L78,31 Z" fill="#8A5E28"/>
        <path d="M83,29 C99,64 67,110 19,90 C14,88 12,83 17,79 C49,81 71,59 77,29 Z" fill="#FFD43B" stroke="#C99208" stroke-width="2.8"/>
      `,
      spotArt: `
        <circle cx="60" cy="60" r="44" fill="#FFFDF5" stroke="#FF7B54" stroke-width="6"/>
        <circle cx="60" cy="60" r="28" fill="none" stroke="#FFD23F" stroke-width="3" stroke-dasharray="6 5"/>
      `
    }
  };

  // 36 unique 3-pair level definitions (22 Islamic >61% + 14 nature/everyday)
  const LEVEL_SPECS = [
    { id: "dd_01", islamic: true,  title_en: "Ramadan Welcome",  title_ar: "أهلاً رمضان",       pairs: ["lantern_arch", "dates_bowl", "crescent_sky"] },
    { id: "dd_02", islamic: false, title_en: "Garden Friends",   title_ar: "أصدقاء الحديقة",    pairs: ["bee_flower", "fish_pond", "apple_basket"] },
    { id: "dd_03", islamic: true,  title_en: "Prayer Time",      title_ar: "وقت الصلاة",        pairs: ["mat_corner", "quran_rehal", "tasbih_cushion"] },
    { id: "dd_04", islamic: false, title_en: "Animal Homes",     title_ar: "بيوت الحيوانات",    pairs: ["bunny_carrots", "bird_nest", "frog_lily"] },
    { id: "dd_05", islamic: true,  title_en: "Oasis Journey",    title_ar: "رحلة الواحة",       pairs: ["camel_oasis", "water_olive", "zamzam_tray"] },
    { id: "dd_06", islamic: true,  title_en: "Eid Morning",      title_ar: "صباح العيد",        pairs: ["kufi_stand", "gift_eid", "coin_charity"] },

    { id: "dd_07", islamic: false, title_en: "Cozy Playtime",    title_ar: "وقت اللعب",         pairs: ["book_shelf", "duck_tub", "star_cloud"] },
    { id: "dd_08", islamic: true,  title_en: "Masjid Glow",      title_ar: "نور المسجد",        pairs: ["finial_dome", "lantern_arch", "mat_corner"] },
    { id: "dd_09", islamic: true,  title_en: "Suhoor & Iftar",   title_ar: "السحور والإفطار",   pairs: ["sticks_drum", "dates_bowl", "zamzam_tray"] },
    { id: "dd_10", islamic: false, title_en: "Sunny Snacks",     title_ar: "فواكه الصباح",      pairs: ["apple_basket", "banana_plate", "bee_flower"] },
    { id: "dd_11", islamic: true,  title_en: "Kind Heart",       title_ar: "القلب الطيب",       pairs: ["coin_charity", "water_olive", "quran_rehal"] },
    { id: "dd_12", islamic: true,  title_en: "Starry Masjid",    title_ar: "المسجد والنجوم",    pairs: ["crescent_sky", "finial_dome", "tasbih_cushion"] },

    { id: "dd_13", islamic: false, title_en: "Pond Splash",      title_ar: "البركة الجميلة",    pairs: ["fish_pond", "frog_lily", "duck_tub"] },
    { id: "dd_14", islamic: true,  title_en: "Little Omar Ready",title_ar: "عمر مستعد",         pairs: ["kufi_stand", "mat_corner", "quran_rehal"] },
    { id: "dd_15", islamic: true,  title_en: "Desert Caravan",   title_ar: "قافلة الصحراء",     pairs: ["camel_oasis", "dates_bowl", "crescent_sky"] },
    { id: "dd_16", islamic: false, title_en: "Sky & Meadow",     title_ar: "السماء والمرج",     pairs: ["bird_nest", "star_cloud", "bunny_carrots"] },
    { id: "dd_17", islamic: true,  title_en: "Festive Lights",   title_ar: "أضواء العيد",       pairs: ["lantern_arch", "gift_eid", "sticks_drum"] },
    { id: "dd_18", islamic: false, title_en: "Reading Snack",    title_ar: "كتاب وفاكهة",       pairs: ["book_shelf", "banana_plate", "apple_basket"] },

    { id: "dd_19", islamic: true,  title_en: "Blessed Water",    title_ar: "الماء المبارك",     pairs: ["zamzam_tray", "water_olive", "dates_bowl"] },
    { id: "dd_20", islamic: true,  title_en: "Quiet Dhikr",      title_ar: "وقت الذكر",         pairs: ["tasbih_cushion", "quran_rehal", "lantern_arch"] },
    { id: "dd_21", islamic: false, title_en: "Meadow Buzz",      title_ar: "طنان في المرج",     pairs: ["bee_flower", "bunny_carrots", "bird_nest"] },
    { id: "dd_22", islamic: true,  title_en: "Sharing Joy",      title_ar: "فرحة المشاركة",     pairs: ["gift_eid", "dates_bowl", "coin_charity"] },
    { id: "dd_23", islamic: true,  title_en: "Night Drum",       title_ar: "طبلة الليل",        pairs: ["sticks_drum", "crescent_sky", "finial_dome"] },
    { id: "dd_24", islamic: false, title_en: "Water & Sky",      title_ar: "الماء والسماء",     pairs: ["fish_pond", "star_cloud", "duck_tub"] },

    { id: "dd_25", islamic: true,  title_en: "Friday Best",      title_ar: "يوم الجمعة",        pairs: ["kufi_stand", "finial_dome", "mat_corner"] },
    { id: "dd_26", islamic: false, title_en: "Green Garden",     title_ar: "الحديقة الخضراء",   pairs: ["frog_lily", "bee_flower", "apple_basket"] },
    { id: "dd_27", islamic: true,  title_en: "Olive & Dates",    title_ar: "الزيتون والتمر",    pairs: ["water_olive", "dates_bowl", "tasbih_cushion"] },
    { id: "dd_28", islamic: true,  title_en: "Masjid Visit",     title_ar: "زيارة المسجد",      pairs: ["kufi_stand", "coin_charity", "lantern_arch"] },
    { id: "dd_29", islamic: false, title_en: "Story Corner",     title_ar: "ركن القصص",         pairs: ["book_shelf", "star_cloud", "bird_nest"] },
    { id: "dd_30", islamic: true,  title_en: "Ramadan Night",    title_ar: "ليلة رمضان",        pairs: ["crescent_sky", "sticks_drum", "zamzam_tray"] },

    { id: "dd_31", islamic: false, title_en: "Picnic Fun",       title_ar: "نزهة ممتعة",        pairs: ["banana_plate", "bunny_carrots", "fish_pond"] },
    { id: "dd_32", islamic: true,  title_en: "Desert Light",     title_ar: "نور الصحراء",       pairs: ["camel_oasis", "lantern_arch", "finial_dome"] },
    { id: "dd_33", islamic: false, title_en: "Happy Splash",     title_ar: "مرح الماء",         pairs: ["duck_tub", "frog_lily", "banana_plate"] },
    { id: "dd_34", islamic: true,  title_en: "Giving & Prayer",  title_ar: "الصدقة والصلاة",    pairs: ["coin_charity", "mat_corner", "tasbih_cushion"] },
    { id: "dd_35", islamic: true,  title_en: "Quran & Gift",     title_ar: "القرآن والهدية",    pairs: ["quran_rehal", "gift_eid", "kufi_stand"] },
    { id: "dd_36", islamic: true,  title_en: "Eid Finale",       title_ar: "فرحة الختام",       pairs: ["gift_eid", "crescent_sky", "dates_bowl"] }
  ];

  window.LITTLE_OMAR_DRAGDROP_LEVELS = LEVEL_SPECS.map((spec) => {
    const items = spec.pairs.map((pairKey, idx) => {
      const p = PAIRS[pairKey];
      return {
        id: `${spec.id}_item_${idx + 1}`,
        key: p.itemKey,
        targetId: `${spec.id}_spot_${idx + 1}`,
        islamic: p.islamic,
        label: p.itemLabel,
        renderSVG: (size = 104) => svgWrap(p.itemArt, size)
      };
    });

    const targets = spec.pairs.map((pairKey, idx) => {
      const p = PAIRS[pairKey];
      return {
        id: `${spec.id}_spot_${idx + 1}`,
        key: p.spotKey,
        label: p.spotLabel,
        color: p.spotColor,
        renderSpotSVG: (size = 112) => svgWrap(p.spotArt, size)
      };
    });

    return {
      id: spec.id,
      islamic: spec.islamic,
      title_en: spec.title_en,
      title_ar: spec.title_ar,
      items,
      targets
    };
  });

  const totalItems = window.LITTLE_OMAR_DRAGDROP_LEVELS.length * 3;
  const islamicItems = window.LITTLE_OMAR_DRAGDROP_LEVELS.reduce(
    (acc, lvl) => acc + lvl.items.filter((i) => i.islamic).length,
    0
  );
  window.DRAGDROP_ART_META = {
    pairCount: Object.keys(PAIRS).length,
    islamicPairCount: Object.values(PAIRS).filter((p) => p.islamic).length,
    totalLevels: window.LITTLE_OMAR_DRAGDROP_LEVELS.length,
    islamicLevels: window.LITTLE_OMAR_DRAGDROP_LEVELS.filter((l) => l.islamic).length,
    totalItems,
    islamicItems,
    islamicItemRatio: +(islamicItems / totalItems).toFixed(4)
  };
})();
