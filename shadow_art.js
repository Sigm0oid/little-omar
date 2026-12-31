// Vibrant Illustrated Animals & Nature Sets with Crisp Dark Forest-Green Silhouettes (#246E12)
// Faithful 3-vs-3 layout for Little Omar Shadow Matching
(function () {
  const S = "#246E12"; // Crisp dark forest-green silhouette color

  const ART = {
    // =========================================================================
    // SET 1: Forest Friends (Wolf, Bear, Fox)
    // =========================================================================
    wolf: {
      en: "Wolf", ar: "ذئب",
      full: `
        <!-- Tail -->
        <path d="M72,82 Q98,86 106,68 Q103,98 72,95 Z" fill="#7D868E" stroke="#4D545B" stroke-width="2.5" stroke-linejoin="round"/>
        <path d="M92,78 Q102,76 106,68 Q104,84 95,86 Z" fill="#CFD6DC"/>
        <!-- Legs & Feet -->
        <path d="M55,86 L55,103" stroke="#7D868E" stroke-width="8" stroke-linecap="round"/>
        <path d="M69,86 L69,103" stroke="#7D868E" stroke-width="8" stroke-linecap="round"/>
        <ellipse cx="52" cy="105" rx="7" ry="4.5" fill="#9AA3AB" stroke="#4D545B" stroke-width="2"/>
        <ellipse cx="72" cy="105" rx="7" ry="4.5" fill="#9AA3AB" stroke="#4D545B" stroke-width="2"/>
        <!-- Arms -->
        <path d="M50,68 L36,79" stroke="#7D868E" stroke-width="7.5" stroke-linecap="round"/>
        <path d="M74,68 L88,79" stroke="#7D868E" stroke-width="7.5" stroke-linecap="round"/>
        <!-- Body -->
        <ellipse cx="62" cy="76" rx="14" ry="16" fill="#8B949D" stroke="#4D545B" stroke-width="2.5"/>
        <ellipse cx="62" cy="78" rx="8.5" ry="11" fill="#E3E8EC"/>
        <!-- Ears -->
        <path d="M43,31 L46,8 L61,25 Z" fill="#7D868E" stroke="#4D545B" stroke-width="2.5" stroke-linejoin="round"/>
        <path d="M47,27 L49,14 L57,24 Z" fill="#E6B8B8"/>
        <path d="M66,25 L79,10 L83,33 Z" fill="#7D868E" stroke="#4D545B" stroke-width="2.5" stroke-linejoin="round"/>
        <path d="M70,25 L78,15 L80,29 Z" fill="#E6B8B8"/>
        <!-- Head & Snout -->
        <ellipse cx="62" cy="44" rx="22" ry="18" fill="#8B949D" stroke="#4D545B" stroke-width="2.5"/>
        <path d="M44,37 Q19,38 19,48 Q19,59 48,59 Q66,61 78,52 Q76,42 60,44 Z" fill="#E3E8EC"/>
        <path d="M44,37 Q19,38 19,48 Q19,59 48,59" fill="none" stroke="#4D545B" stroke-width="2.5" stroke-linecap="round"/>
        <!-- Nose & Smile -->
        <ellipse cx="22" cy="45" rx="6" ry="4.5" fill="#231F20"/>
        <ellipse cx="20.5" cy="43.5" rx="2" ry="1.2" fill="#FFFFFF" opacity="0.7"/>
        <path d="M46,51 Q49,56 52,51" fill="none" stroke="#231F20" stroke-width="2.2" stroke-linecap="round"/>
        <!-- Big Glossy Eyes -->
        <circle cx="48" cy="39" r="7.8" fill="#FFFFFF" stroke="#231F20" stroke-width="2"/>
        <circle cx="48" cy="39" r="4.8" fill="#1E1B18"/>
        <circle cx="46.2" cy="37" r="2" fill="#FFFFFF"/>
        <circle cx="67" cy="40" r="7.8" fill="#FFFFFF" stroke="#231F20" stroke-width="2"/>
        <circle cx="67" cy="40" r="4.8" fill="#1E1B18"/>
        <circle cx="65.2" cy="38" r="2" fill="#FFFFFF"/>
        <!-- Cheeks -->
        <ellipse cx="74" cy="49" rx="4" ry="2.5" fill="#F48A8A" opacity="0.75"/>
      `,
      silhouette: `
        <path d="M72,82 Q98,86 106,68 Q103,98 72,95 Z" fill="${S}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>
        <path d="M55,86 L55,103" stroke="${S}" stroke-width="8" stroke-linecap="round"/>
        <path d="M69,86 L69,103" stroke="${S}" stroke-width="8" stroke-linecap="round"/>
        <ellipse cx="52" cy="105" rx="7" ry="4.5" fill="${S}" stroke="${S}" stroke-width="2"/>
        <ellipse cx="72" cy="105" rx="7" ry="4.5" fill="${S}" stroke="${S}" stroke-width="2"/>
        <path d="M50,68 L36,79" stroke="${S}" stroke-width="7.5" stroke-linecap="round"/>
        <path d="M74,68 L88,79" stroke="${S}" stroke-width="7.5" stroke-linecap="round"/>
        <ellipse cx="62" cy="76" rx="14" ry="16" fill="${S}" stroke="${S}" stroke-width="2.5"/>
        <path d="M43,31 L46,8 L61,25 Z" fill="${S}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>
        <path d="M66,25 L79,10 L83,33 Z" fill="${S}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>
        <ellipse cx="62" cy="44" rx="22" ry="18" fill="${S}" stroke="${S}" stroke-width="2.5"/>
        <path d="M44,37 Q19,38 19,48 Q19,59 48,59 Q66,61 78,52 Q76,42 60,44 Z" fill="${S}"/>
        <path d="M44,37 Q19,38 19,48 Q19,59 48,59" fill="none" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/>
        <ellipse cx="22" cy="45" rx="6" ry="4.5" fill="${S}"/>
      `
    },

    bear: {
      en: "Bear", ar: "دب",
      full: `
        <!-- Ears -->
        <circle cx="34" cy="24" r="12.5" fill="#9E5B2B" stroke="#6B3A18" stroke-width="2.5"/>
        <circle cx="34" cy="24" r="6.5" fill="#D99B66"/>
        <circle cx="86" cy="24" r="12.5" fill="#9E5B2B" stroke="#6B3A18" stroke-width="2.5"/>
        <circle cx="86" cy="24" r="6.5" fill="#D99B66"/>
        <!-- Arms -->
        <path d="M44,68 L26,81" stroke="#9E5B2B" stroke-width="11.5" stroke-linecap="round"/>
        <path d="M76,68 L94,81" stroke="#9E5B2B" stroke-width="11.5" stroke-linecap="round"/>
        <!-- Legs -->
        <rect x="44" y="88" width="13.5" height="21" rx="6.5" fill="#9E5B2B" stroke="#6B3A18" stroke-width="2.5"/>
        <rect x="62.5" y="88" width="13.5" height="21" rx="6.5" fill="#9E5B2B" stroke="#6B3A18" stroke-width="2.5"/>
        <!-- Body -->
        <ellipse cx="60" cy="78" rx="19" ry="20" fill="#9E5B2B" stroke="#6B3A18" stroke-width="2.5"/>
        <ellipse cx="60" cy="80" rx="11.5" ry="13" fill="#F0C592"/>
        <!-- Head -->
        <ellipse cx="60" cy="43" rx="27" ry="22.5" fill="#9E5B2B" stroke="#6B3A18" stroke-width="2.5"/>
        <!-- Muzzle -->
        <ellipse cx="60" cy="51" rx="11.5" ry="9" fill="#F0C592"/>
        <ellipse cx="60" cy="46.5" rx="5.5" ry="4" fill="#3B2010"/>
        <path d="M56.5,52.5 Q60,57 63.5,52.5" fill="none" stroke="#3B2010" stroke-width="2.3" stroke-linecap="round"/>
        <!-- Big Glossy Eyes -->
        <circle cx="46" cy="40" r="8" fill="#FFFFFF" stroke="#3B2010" stroke-width="2"/>
        <circle cx="46" cy="40" r="5" fill="#1E1B18"/>
        <circle cx="44" cy="38" r="2.1" fill="#FFFFFF"/>
        <circle cx="74" cy="40" r="8" fill="#FFFFFF" stroke="#3B2010" stroke-width="2"/>
        <circle cx="74" cy="40" r="5" fill="#1E1B18"/>
        <circle cx="72" cy="38" r="2.1" fill="#FFFFFF"/>
        <!-- Cheeks -->
        <ellipse cx="37" cy="49" rx="4.5" ry="2.8" fill="#F48A8A" opacity="0.72"/>
        <ellipse cx="83" cy="49" rx="4.5" ry="2.8" fill="#F48A8A" opacity="0.72"/>
      `,
      silhouette: `
        <circle cx="34" cy="24" r="12.5" fill="${S}" stroke="${S}" stroke-width="2.5"/>
        <circle cx="86" cy="24" r="12.5" fill="${S}" stroke="${S}" stroke-width="2.5"/>
        <path d="M44,68 L26,81" stroke="${S}" stroke-width="11.5" stroke-linecap="round"/>
        <path d="M76,68 L94,81" stroke="${S}" stroke-width="11.5" stroke-linecap="round"/>
        <rect x="44" y="88" width="13.5" height="21" rx="6.5" fill="${S}" stroke="${S}" stroke-width="2.5"/>
        <rect x="62.5" y="88" width="13.5" height="21" rx="6.5" fill="${S}" stroke="${S}" stroke-width="2.5"/>
        <ellipse cx="60" cy="78" rx="19" ry="20" fill="${S}" stroke="${S}" stroke-width="2.5"/>
        <ellipse cx="60" cy="43" rx="27" ry="22.5" fill="${S}" stroke="${S}" stroke-width="2.5"/>
      `
    },

    fox: {
      en: "Fox", ar: "ثعلب",
      full: `
        <!-- Big Fluffy Tail -->
        <path d="M52,96 Q12,107 11,76 Q11,55 31,52 Q24,71 49,80 Z" fill="#F25C19" stroke="#A63408" stroke-width="2.5" stroke-linejoin="round"/>
        <path d="M11,76 Q11,55 31,52 Q28,63 23,69 L16,66 L19,75 Z" fill="#FFF7EB"/>
        <!-- Sitting Body -->
        <path d="M58,56 Q44,74 47,96 Q49,105 68,105 Q84,105 83,84 Q81,68 74,56 Z" fill="#F25C19" stroke="#A63408" stroke-width="2.5" stroke-linejoin="round"/>
        <path d="M64,58 Q74,66 76,82 Q66,78 60,64 Z" fill="#FFF7EB"/>
        <!-- Front Legs & Dark Paws -->
        <path d="M72,78 L72,103" stroke="#3B2010" stroke-width="6.5" stroke-linecap="round"/>
        <path d="M82,78 L84,103" stroke="#3B2010" stroke-width="6.5" stroke-linecap="round"/>
        <ellipse cx="75" cy="104" rx="6.5" ry="4" fill="#3B2010"/>
        <ellipse cx="87" cy="104" rx="6.5" ry="4" fill="#3B2010"/>
        <!-- Ears -->
        <path d="M55,33 L39,14 L69,23 Z" fill="#F25C19" stroke="#A63408" stroke-width="2.5" stroke-linejoin="round"/>
        <path d="M55,30 L45,19 L63,24 Z" fill="#FFF3E0"/>
        <path d="M74,23 L85,8 L91,31 Z" fill="#F25C19" stroke="#A63408" stroke-width="2.5" stroke-linejoin="round"/>
        <path d="M77,24 L84,14 L87,27 Z" fill="#FFF3E0"/>
        <!-- Head & Pointy Snout -->
        <ellipse cx="75" cy="42" rx="20" ry="16" fill="#F25C19" stroke="#A63408" stroke-width="2.5"/>
        <path d="M86,36 Q107,38 107,46 Q105,56 76,58 Q61,58 58,48 Q70,45 86,36 Z" fill="#FFF7EB"/>
        <path d="M86,36 Q107,38 107,46 Q105,56 76,58" fill="none" stroke="#A63408" stroke-width="2.5" stroke-linecap="round"/>
        <!-- Nose & Smile -->
        <circle cx="106" cy="43" r="5" fill="#231F20"/>
        <circle cx="104.5" cy="41.5" r="1.6" fill="#FFFFFF" opacity="0.75"/>
        <path d="M79,50 Q82,55 85,50" fill="none" stroke="#3B2010" stroke-width="2.1" stroke-linecap="round"/>
        <!-- Big Glossy Eyes -->
        <circle cx="69" cy="40" r="7.5" fill="#FFFFFF" stroke="#3B2010" stroke-width="2"/>
        <circle cx="69" cy="40" r="4.6" fill="#1E1B18"/>
        <circle cx="67.5" cy="38" r="1.9" fill="#FFFFFF"/>
        <circle cx="86" cy="39" r="7.2" fill="#FFFFFF" stroke="#3B2010" stroke-width="2"/>
        <circle cx="86" cy="39" r="4.4" fill="#1E1B18"/>
        <circle cx="84.5" cy="37" r="1.8" fill="#FFFFFF"/>
      `,
      silhouette: `
        <path d="M52,96 Q12,107 11,76 Q11,55 31,52 Q24,71 49,80 Z" fill="${S}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>
        <path d="M58,56 Q44,74 47,96 Q49,105 68,105 Q84,105 83,84 Q81,68 74,56 Z" fill="${S}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>
        <path d="M72,78 L72,103" stroke="${S}" stroke-width="6.5" stroke-linecap="round"/>
        <path d="M82,78 L84,103" stroke="${S}" stroke-width="6.5" stroke-linecap="round"/>
        <ellipse cx="75" cy="104" rx="6.5" ry="4" fill="${S}"/>
        <ellipse cx="87" cy="104" rx="6.5" ry="4" fill="${S}"/>
        <path d="M55,33 L39,14 L69,23 Z" fill="${S}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>
        <path d="M74,23 L85,8 L91,31 Z" fill="${S}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>
        <ellipse cx="75" cy="42" rx="20" ry="16" fill="${S}" stroke="${S}" stroke-width="2.5"/>
        <path d="M86,36 Q107,38 107,46 Q105,56 76,58 Q61,58 58,48 Q70,45 86,36 Z" fill="${S}"/>
        <path d="M86,36 Q107,38 107,46 Q105,56 76,58" fill="none" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/>
        <circle cx="106" cy="43" r="5" fill="${S}"/>
      `
    },

    // =========================================================================
    // SET 2: Safari Pals (Elephant, Giraffe, Lion)
    // =========================================================================
    elephant: {
      en: "Elephant", ar: "فيل",
      full: `
        <!-- Tail -->
        <path d="M94,72 Q106,76 108,88" fill="none" stroke="#6B7FA6" stroke-width="4.5" stroke-linecap="round"/>
        <ellipse cx="108" cy="90" rx="4" ry="5.5" fill="#4E6085"/>
        <!-- Back Ear -->
        <ellipse cx="36" cy="46" rx="14" ry="19" fill="#8B9EC2" stroke="#536588" stroke-width="2.5"/>
        <!-- Legs -->
        <rect x="46" y="84" width="15" height="23" rx="7" fill="#8B9EC2" stroke="#536588" stroke-width="2.5"/>
        <rect x="75" y="84" width="15" height="23" rx="7" fill="#8B9EC2" stroke="#536588" stroke-width="2.5"/>
        <path d="M49,105 Q53,101 58,105 M78,105 Q82,101 87,105" stroke="#DDE6F5" stroke-width="3" fill="none" stroke-linecap="round"/>
        <!-- Body -->
        <ellipse cx="69" cy="74" rx="27" ry="22" fill="#9BB0D4" stroke="#536588" stroke-width="2.5"/>
        <!-- Head -->
        <circle cx="51" cy="48" r="22" fill="#9BB0D4" stroke="#536588" stroke-width="2.5"/>
        <!-- Curved Happy Trunk -->
        <path d="M33,46 Q12,50 11,67 Q11,81 24,78 Q31,76 28,67 Q24,63 36,60 Z" fill="#9BB0D4" stroke="#536588" stroke-width="2.5" stroke-linejoin="round"/>
        <!-- Big Floppy Front Ear -->
        <ellipse cx="75" cy="50" rx="20" ry="24" fill="#9BB0D4" stroke="#536588" stroke-width="2.5"/>
        <ellipse cx="76" cy="52" rx="12" ry="16" fill="#F2B8C6"/>
        <!-- Glossy Eye & Smile -->
        <circle cx="44" cy="44" r="6.8" fill="#FFFFFF" stroke="#2C364A" stroke-width="2"/>
        <circle cx="43.5" cy="44" r="4.2" fill="#1E1B18"/>
        <circle cx="42" cy="42.2" r="1.8" fill="#FFFFFF"/>
        <ellipse cx="52" cy="54" rx="4.5" ry="2.8" fill="#F48A8A" opacity="0.65"/>
        <path d="M38,57 Q44,62 50,58" fill="none" stroke="#3B4A68" stroke-width="2.3" stroke-linecap="round"/>
      `,
      silhouette: `
        <path d="M94,72 Q106,76 108,88" fill="none" stroke="${S}" stroke-width="4.5" stroke-linecap="round"/>
        <ellipse cx="108" cy="90" rx="4" ry="5.5" fill="${S}"/>
        <ellipse cx="36" cy="46" rx="14" ry="19" fill="${S}" stroke="${S}" stroke-width="2.5"/>
        <rect x="46" y="84" width="15" height="23" rx="7" fill="${S}" stroke="${S}" stroke-width="2.5"/>
        <rect x="75" y="84" width="15" height="23" rx="7" fill="${S}" stroke="${S}" stroke-width="2.5"/>
        <ellipse cx="69" cy="74" rx="27" ry="22" fill="${S}" stroke="${S}" stroke-width="2.5"/>
        <circle cx="51" cy="48" r="22" fill="${S}" stroke="${S}" stroke-width="2.5"/>
        <path d="M33,46 Q12,50 11,67 Q11,81 24,78 Q31,76 28,67 Q24,63 36,60 Z" fill="${S}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>
        <ellipse cx="75" cy="50" rx="20" ry="24" fill="${S}" stroke="${S}" stroke-width="2.5"/>
      `
    },

    giraffe: {
      en: "Giraffe", ar: "زرافة",
      full: `
        <!-- Tail -->
        <path d="M88,74 Q100,78 102,91" fill="none" stroke="#D99B1C" stroke-width="4" stroke-linecap="round"/>
        <ellipse cx="102" cy="93" rx="4" ry="6" fill="#8A4B16"/>
        <!-- Ossicones (Horns) -->
        <path d="M44,20 L40,10" stroke="#D99B1C" stroke-width="4.5" stroke-linecap="round"/>
        <circle cx="39.5" cy="9" r="4" fill="#8A4B16"/>
        <path d="M56,20 L60,10" stroke="#D99B1C" stroke-width="4.5" stroke-linecap="round"/>
        <circle cx="60.5" cy="9" r="4" fill="#8A4B16"/>
        <!-- Ears -->
        <ellipse cx="32" cy="23" rx="8" ry="4.5" fill="#F9C73D" stroke="#B57B10" stroke-width="2" transform="rotate(-24 32 23)"/>
        <ellipse cx="68" cy="23" rx="8" ry="4.5" fill="#F9C73D" stroke="#B57B10" stroke-width="2" transform="rotate(24 68 23)"/>
        <!-- 4 Legs -->
        <rect x="47" y="84" width="8.5" height="26" rx="4" fill="#F9C73D" stroke="#B57B10" stroke-width="2"/>
        <rect x="59" y="85" width="8" height="23" rx="4" fill="#EBB424" stroke="#B57B10" stroke-width="2"/>
        <rect x="73" y="84" width="8.5" height="26" rx="4" fill="#F9C73D" stroke="#B57B10" stroke-width="2"/>
        <rect x="83" y="85" width="7.5" height="22" rx="3.5" fill="#EBB424" stroke="#B57B10" stroke-width="2"/>
        <rect x="47" y="105" width="8.5" height="5" rx="2" fill="#6E3B10"/>
        <rect x="73" y="105" width="8.5" height="5" rx="2" fill="#6E3B10"/>
        <!-- Long Neck & Body -->
        <path d="M44,36 L58,36 L65,74 L47,74 Z" fill="#F9C73D" stroke="#B57B10" stroke-width="2.5" stroke-linejoin="round"/>
        <ellipse cx="68" cy="78" rx="22" ry="15" fill="#F9C73D" stroke="#B57B10" stroke-width="2.5"/>
        <!-- Cute Spots -->
        <circle cx="53" cy="50" r="3.8" fill="#B8621B"/>
        <circle cx="58" cy="62" r="3.2" fill="#B8621B"/>
        <circle cx="66" cy="75" r="5" fill="#B8621B"/>
        <circle cx="79" cy="73" r="4" fill="#B8621B"/>
        <circle cx="74" cy="85" r="3.5" fill="#B8621B"/>
        <!-- Head -->
        <ellipse cx="48" cy="29" rx="16.5" ry="12.5" fill="#F9C73D" stroke="#B57B10" stroke-width="2.5"/>
        <ellipse cx="40" cy="33" rx="9" ry="6.5" fill="#FFE6A3"/>
        <circle cx="37" cy="32" r="1.8" fill="#6E3B10"/>
        <circle cx="43" cy="32" r="1.8" fill="#6E3B10"/>
        <path d="M37,36.5 Q40,39.5 43,36.5" fill="none" stroke="#6E3B10" stroke-width="2" stroke-linecap="round"/>
        <!-- Eye -->
        <circle cx="52" cy="26" r="5.5" fill="#FFFFFF" stroke="#3B2010" stroke-width="1.8"/>
        <circle cx="51.5" cy="26" r="3.4" fill="#1E1B18"/>
        <circle cx="50.5" cy="24.8" r="1.4" fill="#FFFFFF"/>
      `,
      silhouette: `
        <path d="M88,74 Q100,78 102,91" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>
        <ellipse cx="102" cy="93" rx="4" ry="6" fill="${S}"/>
        <path d="M44,20 L40,10" stroke="${S}" stroke-width="4.5" stroke-linecap="round"/>
        <circle cx="39.5" cy="9" r="4" fill="${S}"/>
        <path d="M56,20 L60,10" stroke="${S}" stroke-width="4.5" stroke-linecap="round"/>
        <circle cx="60.5" cy="9" r="4" fill="${S}"/>
        <ellipse cx="32" cy="23" rx="8" ry="4.5" fill="${S}" stroke="${S}" stroke-width="2" transform="rotate(-24 32 23)"/>
        <ellipse cx="68" cy="23" rx="8" ry="4.5" fill="${S}" stroke="${S}" stroke-width="2" transform="rotate(24 68 23)"/>
        <rect x="47" y="84" width="8.5" height="26" rx="4" fill="${S}" stroke="${S}" stroke-width="2"/>
        <rect x="59" y="85" width="8" height="23" rx="4" fill="${S}" stroke="${S}" stroke-width="2"/>
        <rect x="73" y="84" width="8.5" height="26" rx="4" fill="${S}" stroke="${S}" stroke-width="2"/>
        <rect x="83" y="85" width="7.5" height="22" rx="3.5" fill="${S}" stroke="${S}" stroke-width="2"/>
        <path d="M44,36 L58,36 L65,74 L47,74 Z" fill="${S}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>
        <ellipse cx="68" cy="78" rx="22" ry="15" fill="${S}" stroke="${S}" stroke-width="2.5"/>
        <ellipse cx="48" cy="29" rx="16.5" ry="12.5" fill="${S}" stroke="${S}" stroke-width="2.5"/>
      `
    },

    lion: {
      en: "Lion", ar: "أسد",
      full: `
        <!-- Tufted Tail -->
        <path d="M78,92 Q100,92 102,69" fill="none" stroke="#F4A825" stroke-width="5.5" stroke-linecap="round"/>
        <ellipse cx="102" cy="64" rx="7" ry="9.5" fill="#B85614" stroke="#7D3609" stroke-width="2" transform="rotate(14 102 64)"/>
        <!-- Body & Paws -->
        <ellipse cx="60" cy="84" rx="20" ry="20" fill="#F9BD3B" stroke="#B87A14" stroke-width="2.5"/>
        <ellipse cx="60" cy="88" rx="11" ry="12" fill="#FFE6A8"/>
        <ellipse cx="47" cy="103" rx="9.5" ry="6" fill="#F9BD3B" stroke="#B87A14" stroke-width="2.5"/>
        <ellipse cx="73" cy="103" rx="9.5" ry="6" fill="#F9BD3B" stroke="#B87A14" stroke-width="2.5"/>
        <!-- Big Fluffy Scalloped Mane -->
        <g fill="#C95E18" stroke="#8C3D0A" stroke-width="2.2">
          <circle cx="60" cy="19" r="11"/>
          <circle cx="79" cy="24" r="11"/>
          <circle cx="88" cy="42" r="11"/>
          <circle cx="81" cy="60" r="11"/>
          <circle cx="60" cy="67" r="11"/>
          <circle cx="39" cy="60" r="11"/>
          <circle cx="32" cy="42" r="11"/>
          <circle cx="41" cy="24" r="11"/>
        </g>
        <circle cx="60" cy="43" r="24" fill="#C95E18"/>
        <!-- Round Ears -->
        <circle cx="41" cy="28" r="7.5" fill="#F9BD3B" stroke="#8C3D0A" stroke-width="2"/>
        <circle cx="79" cy="28" r="7.5" fill="#F9BD3B" stroke="#8C3D0A" stroke-width="2"/>
        <!-- Face -->
        <circle cx="60" cy="45" r="20" fill="#F9BD3B" stroke="#B87A14" stroke-width="2"/>
        <!-- Eyes -->
        <circle cx="51" cy="42" r="6.2" fill="#FFFFFF" stroke="#3B2010" stroke-width="1.8"/>
        <circle cx="51" cy="42" r="3.8" fill="#1E1B18"/>
        <circle cx="49.7" cy="40.5" r="1.6" fill="#FFFFFF"/>
        <circle cx="69" cy="42" r="6.2" fill="#FFFFFF" stroke="#3B2010" stroke-width="1.8"/>
        <circle cx="69" cy="42" r="3.8" fill="#1E1B18"/>
        <circle cx="67.7" cy="40.5" r="1.6" fill="#FFFFFF"/>
        <!-- Nose & Smile -->
        <path d="M55,48 L65,48 L60,54 Z" fill="#6E3310"/>
        <path d="M54,55 Q57,59 60,55 Q63,59 66,55" fill="none" stroke="#6E3310" stroke-width="2.2" stroke-linecap="round"/>
        <ellipse cx="44" cy="50" rx="3.8" ry="2.4" fill="#F48A8A" opacity="0.7"/>
        <ellipse cx="76" cy="50" rx="3.8" ry="2.4" fill="#F48A8A" opacity="0.7"/>
      `,
      silhouette: `
        <path d="M78,92 Q100,92 102,69" fill="none" stroke="${S}" stroke-width="5.5" stroke-linecap="round"/>
        <ellipse cx="102" cy="64" rx="7" ry="9.5" fill="${S}" stroke="${S}" stroke-width="2" transform="rotate(14 102 64)"/>
        <ellipse cx="60" cy="84" rx="20" ry="20" fill="${S}" stroke="${S}" stroke-width="2.5"/>
        <ellipse cx="47" cy="103" rx="9.5" ry="6" fill="${S}" stroke="${S}" stroke-width="2.5"/>
        <ellipse cx="73" cy="103" rx="9.5" ry="6" fill="${S}" stroke="${S}" stroke-width="2.5"/>
        <g fill="${S}" stroke="${S}" stroke-width="2.2">
          <circle cx="60" cy="19" r="11"/>
          <circle cx="79" cy="24" r="11"/>
          <circle cx="88" cy="42" r="11"/>
          <circle cx="81" cy="60" r="11"/>
          <circle cx="60" cy="67" r="11"/>
          <circle cx="39" cy="60" r="11"/>
          <circle cx="32" cy="42" r="11"/>
          <circle cx="41" cy="24" r="11"/>
          <circle cx="60" cy="43" r="24"/>
        </g>
      `
    },

    // =========================================================================
    // SET 3: Meadow Critters (Bunny, Penguin, Frog)
    // =========================================================================
    bunny: {
      en: "Bunny", ar: "أرنب",
      full: `
        <!-- Fluffy Cotton Tail -->
        <circle cx="84" cy="92" r="10" fill="#FFFFFF" stroke="#B8A99A" stroke-width="2.5"/>
        <!-- Tall Upright Ears -->
        <ellipse cx="47" cy="26" rx="8.5" ry="20" fill="#FFFDF9" stroke="#B8A99A" stroke-width="2.5" transform="rotate(-10 47 26)"/>
        <ellipse cx="47.5" cy="27" rx="4.5" ry="13.5" fill="#F9B5C4" transform="rotate(-10 47.5 27)"/>
        <ellipse cx="73" cy="26" rx="8.5" ry="20" fill="#FFFDF9" stroke="#B8A99A" stroke-width="2.5" transform="rotate(10 73 26)"/>
        <ellipse cx="72.5" cy="27" rx="4.5" ry="13.5" fill="#F9B5C4" transform="rotate(10 72.5 27)"/>
        <!-- Body -->
        <ellipse cx="60" cy="86" rx="22" ry="20" fill="#FFFDF9" stroke="#B8A99A" stroke-width="2.5"/>
        <ellipse cx="60" cy="88" rx="12" ry="12" fill="#FDE7EC"/>
        <!-- Paws -->
        <ellipse cx="47" cy="104" rx="9.5" ry="5.5" fill="#FFFDF9" stroke="#B8A99A" stroke-width="2.5"/>
        <ellipse cx="73" cy="104" rx="9.5" ry="5.5" fill="#FFFDF9" stroke="#B8A99A" stroke-width="2.5"/>
        <!-- Head -->
        <circle cx="60" cy="54" r="22" fill="#FFFDF9" stroke="#B8A99A" stroke-width="2.5"/>
        <!-- Big Glossy Eyes -->
        <circle cx="50" cy="51" r="6.5" fill="#FFFFFF" stroke="#3B2010" stroke-width="1.8"/>
        <circle cx="50" cy="51" r="4.2" fill="#1E1B18"/>
        <circle cx="48.5" cy="49.5" r="1.7" fill="#FFFFFF"/>
        <circle cx="70" cy="51" r="6.5" fill="#FFFFFF" stroke="#3B2010" stroke-width="1.8"/>
        <circle cx="70" cy="51" r="4.2" fill="#1E1B18"/>
        <circle cx="68.5" cy="49.5" r="1.7" fill="#FFFFFF"/>
        <!-- Pink Nose & Smile -->
        <ellipse cx="60" cy="58" rx="4.2" ry="3" fill="#F27B9B"/>
        <path d="M55,62.5 Q57.5,66 60,62.5 Q62.5,66 65,62.5" fill="none" stroke="#6B4E3B" stroke-width="2.2" stroke-linecap="round"/>
        <ellipse cx="42" cy="58" rx="4.2" ry="2.6" fill="#F9A3B8" opacity="0.72"/>
        <ellipse cx="78" cy="58" rx="4.2" ry="2.6" fill="#F9A3B8" opacity="0.72"/>
      `,
      silhouette: `
        <circle cx="84" cy="92" r="10" fill="${S}" stroke="${S}" stroke-width="2.5"/>
        <ellipse cx="47" cy="26" rx="8.5" ry="20" fill="${S}" stroke="${S}" stroke-width="2.5" transform="rotate(-10 47 26)"/>
        <ellipse cx="73" cy="26" rx="8.5" ry="20" fill="${S}" stroke="${S}" stroke-width="2.5" transform="rotate(10 73 26)"/>
        <ellipse cx="60" cy="86" rx="22" ry="20" fill="${S}" stroke="${S}" stroke-width="2.5"/>
        <ellipse cx="47" cy="104" rx="9.5" ry="5.5" fill="${S}" stroke="${S}" stroke-width="2.5"/>
        <ellipse cx="73" cy="104" rx="9.5" ry="5.5" fill="${S}" stroke="${S}" stroke-width="2.5"/>
        <circle cx="60" cy="54" r="22" fill="${S}" stroke="${S}" stroke-width="2.5"/>
      `
    },

    penguin: {
      en: "Penguin", ar: "بطريق",
      full: `
        <!-- Orange Webbed Feet -->
        <ellipse cx="45" cy="103" rx="12.5" ry="6.5" fill="#FF981A" stroke="#C46800" stroke-width="2.2"/>
        <ellipse cx="75" cy="103" rx="12.5" ry="6.5" fill="#FF981A" stroke="#C46800" stroke-width="2.2"/>
        <!-- Angled Flippers -->
        <ellipse cx="26" cy="64" rx="9" ry="22" fill="#2D3846" stroke="#18202A" stroke-width="2.5" transform="rotate(24 26 64)"/>
        <ellipse cx="94" cy="64" rx="9" ry="22" fill="#2D3846" stroke="#18202A" stroke-width="2.5" transform="rotate(-24 94 64)"/>
        <!-- Plump Body -->
        <ellipse cx="60" cy="62" rx="29" ry="39" fill="#2D3846" stroke="#18202A" stroke-width="2.5"/>
        <!-- White Belly & Heart-Shaped Face Mask -->
        <ellipse cx="60" cy="73" rx="21" ry="25" fill="#FFFFFF"/>
        <circle cx="51" cy="43" r="12" fill="#FFFFFF"/>
        <circle cx="69" cy="43" r="12" fill="#FFFFFF"/>
        <!-- Big Glossy Eyes -->
        <circle cx="49" cy="43" r="6" fill="#1E1B18"/>
        <circle cx="47.5" cy="41" r="2.2" fill="#FFFFFF"/>
        <circle cx="71" cy="43" r="6" fill="#1E1B18"/>
        <circle cx="69.5" cy="41" r="2.2" fill="#FFFFFF"/>
        <!-- Orange Beak -->
        <path d="M52,50 Q60,46 68,50 Q60,60 52,50 Z" fill="#FF981A" stroke="#C46800" stroke-width="1.8" stroke-linejoin="round"/>
        <!-- Rosy Cheeks -->
        <ellipse cx="42" cy="51" rx="4.2" ry="2.6" fill="#F99AA8" opacity="0.78"/>
        <ellipse cx="78" cy="51" rx="4.2" ry="2.6" fill="#F99AA8" opacity="0.78"/>
      `,
      silhouette: `
        <ellipse cx="45" cy="103" rx="12.5" ry="6.5" fill="${S}" stroke="${S}" stroke-width="2.2"/>
        <ellipse cx="75" cy="103" rx="12.5" ry="6.5" fill="${S}" stroke="${S}" stroke-width="2.2"/>
        <ellipse cx="26" cy="64" rx="9" ry="22" fill="${S}" stroke="${S}" stroke-width="2.5" transform="rotate(24 26 64)"/>
        <ellipse cx="94" cy="64" rx="9" ry="22" fill="${S}" stroke="${S}" stroke-width="2.5" transform="rotate(-24 94 64)"/>
        <ellipse cx="60" cy="62" rx="29" ry="39" fill="${S}" stroke="${S}" stroke-width="2.5"/>
      `
    },

    frog: {
      en: "Frog", ar: "ضفدع",
      full: `
        <!-- Bent Hind Legs & Webbed Feet -->
        <ellipse cx="25" cy="82" rx="13" ry="16" fill="#46B83C" stroke="#267A1E" stroke-width="2.5" transform="rotate(-18 25 82)"/>
        <ellipse cx="95" cy="82" rx="13" ry="16" fill="#46B83C" stroke="#267A1E" stroke-width="2.5" transform="rotate(18 95 82)"/>
        <ellipse cx="22" cy="99" rx="13" ry="6" fill="#46B83C" stroke="#267A1E" stroke-width="2.5"/>
        <ellipse cx="98" cy="99" rx="13" ry="6" fill="#46B83C" stroke="#267A1E" stroke-width="2.5"/>
        <!-- Raised Dome Eyes -->
        <circle cx="40" cy="34" r="14.5" fill="#59CC4E" stroke="#267A1E" stroke-width="2.5"/>
        <circle cx="80" cy="34" r="14.5" fill="#59CC4E" stroke="#267A1E" stroke-width="2.5"/>
        <!-- Wide Body & Head -->
        <ellipse cx="60" cy="68" rx="34" ry="28" fill="#59CC4E" stroke="#267A1E" stroke-width="2.5"/>
        <ellipse cx="60" cy="79" rx="23" ry="15" fill="#DDF7B5"/>
        <!-- Big Glossy Eye Pupils -->
        <circle cx="40" cy="34" r="9.5" fill="#FFFFFF"/>
        <circle cx="40" cy="34" r="5.5" fill="#1E1B18"/>
        <circle cx="38" cy="31.5" r="2.2" fill="#FFFFFF"/>
        <circle cx="80" cy="34" r="9.5" fill="#FFFFFF"/>
        <circle cx="80" cy="34" r="5.5" fill="#1E1B18"/>
        <circle cx="78" cy="31.5" r="2.2" fill="#FFFFFF"/>
        <!-- Wide Joyful Smile & Cheeks -->
        <path d="M40,58 Q60,72 80,58" fill="none" stroke="#1E5C17" stroke-width="3.2" stroke-linecap="round"/>
        <ellipse cx="34" cy="56" rx="5" ry="3" fill="#F99AA8" opacity="0.78"/>
        <ellipse cx="86" cy="56" rx="5" ry="3" fill="#F99AA8" opacity="0.78"/>
      `,
      silhouette: `
        <ellipse cx="25" cy="82" rx="13" ry="16" fill="${S}" stroke="${S}" stroke-width="2.5" transform="rotate(-18 25 82)"/>
        <ellipse cx="95" cy="82" rx="13" ry="16" fill="${S}" stroke="${S}" stroke-width="2.5" transform="rotate(18 95 82)"/>
        <ellipse cx="22" cy="99" rx="13" ry="6" fill="${S}" stroke="${S}" stroke-width="2.5"/>
        <ellipse cx="98" cy="99" rx="13" ry="6" fill="${S}" stroke="${S}" stroke-width="2.5"/>
        <circle cx="40" cy="34" r="14.5" fill="${S}" stroke="${S}" stroke-width="2.5"/>
        <circle cx="80" cy="34" r="14.5" fill="${S}" stroke="${S}" stroke-width="2.5"/>
        <ellipse cx="60" cy="68" rx="34" ry="28" fill="${S}" stroke="${S}" stroke-width="2.5"/>
      `
    },

    // =========================================================================
    // SET 4: Sweet Fruits (Pineapple, Banana, Apple)
    // =========================================================================
    pineapple: {
      en: "Pineapple", ar: "أناناس",
      full: `
        <path d="M60,38 L42,10 L54,25 L60,6 L66,25 L78,10 L60,38 Z" fill="#2E9E3B" stroke="#1E6E28" stroke-width="2.5" stroke-linejoin="round"/>
        <path d="M51,40 L31,20 L47,31 L60,12 L73,31 L89,20 L69,40 Z" fill="#52C44B" stroke="#1E6E28" stroke-width="2.5" stroke-linejoin="round"/>
        <ellipse cx="60" cy="78" rx="28" ry="34" fill="#FFBE2E" stroke="#C78008" stroke-width="2.8"/>
        <path d="M36,66 L82,94 M36,90 L82,62 M44,50 L84,76 M44,106 L84,80" stroke="#FFE89C" stroke-width="3" opacity="0.9" stroke-linecap="round"/>
        <ellipse cx="48" cy="66" rx="6" ry="13" fill="#FFF8D9" opacity="0.5" transform="rotate(-14 48 66)"/>
      `,
      silhouette: `
        <path d="M60,38 L42,10 L54,25 L60,6 L66,25 L78,10 L60,38 Z" fill="${S}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>
        <path d="M51,40 L31,20 L47,31 L60,12 L73,31 L89,20 L69,40 Z" fill="${S}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>
        <ellipse cx="60" cy="78" rx="28" ry="34" fill="${S}" stroke="${S}" stroke-width="2.8"/>
      `
    },

    banana: {
      en: "Banana", ar: "موزة",
      full: `
        <path d="M84,22 L92,26 L88,35 L78,31 Z" fill="#8A5E28" stroke="#593B16" stroke-width="2.2" stroke-linejoin="round"/>
        <path d="M83,29 C99,64 67,110 19,90 C14,88 12,83 17,79 C49,81 71,59 77,29 Z" fill="#FFD43B" stroke="#C99208" stroke-width="2.8" stroke-linejoin="round"/>
        <path d="M77,36 C87,62 64,95 27,86" fill="none" stroke="#FFF4BD" stroke-width="5.5" stroke-linecap="round" opacity="0.8"/>
      `,
      silhouette: `
        <path d="M84,22 L92,26 L88,35 L78,31 Z" fill="${S}" stroke="${S}" stroke-width="2.2" stroke-linejoin="round"/>
        <path d="M83,29 C99,64 67,110 19,90 C14,88 12,83 17,79 C49,81 71,59 77,29 Z" fill="${S}" stroke="${S}" stroke-width="2.8" stroke-linejoin="round"/>
      `
    },

    apple: {
      en: "Apple", ar: "تفاحة",
      full: `
        <path d="M60,30 Q64,14 69,12" fill="none" stroke="#7A4420" stroke-width="6" stroke-linecap="round"/>
        <ellipse cx="76" cy="24" rx="13" ry="6.5" fill="#52C44B" stroke="#227A20" stroke-width="2.2" transform="rotate(-24 76 24)"/>
        <path d="M60,34 C41,22 20,38 23,68 C26,96 45,109 60,103 C75,109 94,96 97,68 C100,38 79,22 60,34 Z" fill="#F2483E" stroke="#B3241C" stroke-width="2.8"/>
        <ellipse cx="43" cy="58" rx="8.5" ry="15" fill="#FFFFFF" opacity="0.4" transform="rotate(-18 43 58)"/>
      `,
      silhouette: `
        <path d="M60,30 Q64,14 69,12" fill="none" stroke="${S}" stroke-width="6" stroke-linecap="round"/>
        <ellipse cx="76" cy="24" rx="13" ry="6.5" fill="${S}" stroke="${S}" stroke-width="2.2" transform="rotate(-24 76 24)"/>
        <path d="M60,34 C41,22 20,38 23,68 C26,96 45,109 60,103 C75,109 94,96 97,68 C100,38 79,22 60,34 Z" fill="${S}" stroke="${S}" stroke-width="2.8"/>
      `
    },

    // =========================================================================
    // SET 5: Sky & Garden (Star, Crescent, Mushroom)
    // =========================================================================
    star: {
      en: "Star", ar: "نجمة",
      full: `
        <polygon points="60,12 74,44 108,46 81,69 89,103 60,84 31,103 39,69 12,46 46,44" fill="#FFD23F" stroke="#CC8E00" stroke-width="3" stroke-linejoin="round"/>
        <polygon points="60,25 69,48 92,50 74,66 80,88 60,76 40,88 46,66 28,50 51,48" fill="#FFF0A8" opacity="0.72"/>
      `,
      silhouette: `
        <polygon points="60,12 74,44 108,46 81,69 89,103 60,84 31,103 39,69 12,46 46,44" fill="${S}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>
      `
    },

    crescent: {
      en: "Moon", ar: "هلال",
      full: `
        <path d="M74,18 A40,40 0 1,0 94,86 A31,31 0 1,1 74,18 Z" fill="#FFD23F" stroke="#CC8E00" stroke-width="3" stroke-linejoin="round"/>
        <circle cx="44" cy="54" r="6.5" fill="#FFF0A8" opacity="0.75"/>
        <circle cx="52" cy="76" r="4.5" fill="#FFF0A8" opacity="0.65"/>
      `,
      silhouette: `
        <path d="M74,18 A40,40 0 1,0 94,86 A31,31 0 1,1 74,18 Z" fill="${S}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>
      `
    },

    mushroom: {
      en: "Mushroom", ar: "فطر",
      full: `
        <rect x="42" y="62" width="36" height="42" rx="14" fill="#FFF4DE" stroke="#C4A67C" stroke-width="2.8"/>
        <path d="M14,68 Q14,18 60,18 Q106,18 106,68 Z" fill="#E84135" stroke="#A32017" stroke-width="2.8" stroke-linejoin="round"/>
        <circle cx="38" cy="46" r="7.5" fill="#FFFFFF"/>
        <circle cx="72" cy="35" r="8.5" fill="#FFFFFF"/>
        <circle cx="88" cy="54" r="5.5" fill="#FFFFFF"/>
        <circle cx="54" cy="56" r="4.5" fill="#FFFFFF" opacity="0.9"/>
      `,
      silhouette: `
        <rect x="42" y="62" width="36" height="42" rx="14" fill="${S}" stroke="${S}" stroke-width="2.8"/>
        <path d="M14,68 Q14,18 60,18 Q106,18 106,68 Z" fill="${S}" stroke="${S}" stroke-width="2.8" stroke-linejoin="round"/>
      `
    }
  };

  window.KAWAII_SHADOW_SETS = [
    { id: "forest_friends", keys: ["wolf", "bear", "fox"], title_en: "Forest Friends", title_ar: "أصدقاء الغابة" },
    { id: "safari_pals", keys: ["elephant", "giraffe", "lion"], title_en: "Safari Pals", title_ar: "أصدقاء السفاري" },
    { id: "meadow_critters", keys: ["bunny", "penguin", "frog"], title_en: "Meadow Critters", title_ar: "حيوانات المرج" },
    { id: "sweet_fruits", keys: ["pineapple", "banana", "apple"], title_en: "Sweet Fruits", title_ar: "فواكه لذيذة" },
    { id: "sky_garden", keys: ["star", "crescent", "mushroom"], title_en: "Sky & Garden", title_ar: "السماء والحديقة" }
  ];

  window.renderKawaiiSVG = function (key, isSilhouette = false, size = 112) {
    const entry = ART[key] || ART.bear;
    return `<svg viewBox="0 0 120 120" width="${size}" height="${size}" xmlns="http://www.w3.org/2000/svg">${isSilhouette ? entry.silhouette : entry.full}</svg>`;
  };

  window.getKawaiiLabel = function (key, lang = "en") {
    const entry = ART[key] || ART.bear;
    return lang === "ar" ? entry.ar : entry.en;
  };
})();
