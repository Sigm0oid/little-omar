// Monthly Cartoon Room & Ethics Packs for Little Explorers (Ages 2-5).
// Pack #1 is free; Pack #2+ represent monthly paid subscription drops.
window.MONTHLY_PACKS = [
  {
    id: "2026-12_tidy-room",
    month: "December 2026",
    title_en: "Tidy Bedroom & Kindness Pack",
    title_ar: "حقيبة ترتيب الغرفة واللطف",
    free: true,
    activities: [
      {
        id: "book-top-shelf",
        type: "sort",
        room: true,
        title_en: "Put Books on the Top Shelf!",
        title_ar: "ضع الكتب على الرف العلوي!",
        prompt_en: "Drag each book to the Top Shelf and each toy into the Toy Box!",
        prompt_ar: "اسحب الكتب إلى الرف العلوي والألعاب إلى صندوق الألعاب!",
        zones: [
          { id: "shelf", style: "zone-shelf shelf-plank", label_en: "📚 Top Bookshelf", label_ar: "📚 الرف العلوي للكتب" },
          { id: "toybox", style: "zone-toybox", label_en: "🧸 Toy Box", label_ar: "🧸 صندوق الألعاب" }
        ],
        items: [
          { id: "b1", emoji: "📘", label_en: "Story Book", label_ar: "قصة جميلة", target: "shelf" },
          { id: "t1", emoji: "🚗", label_en: "Toy Car", label_ar: "سيارة لعبة", target: "toybox" },
          { id: "b2", emoji: "📗", label_en: "Quran Book", label_ar: "كتاب القرآن", target: "shelf" },
          { id: "t2", emoji: "🧱", label_en: "Play Blocks", label_ar: "مكعبات", target: "toybox" }
        ]
      },
      {
        id: "arrange-after-play",
        type: "sort",
        room: true,
        title_en: "Clean Up After Playing!",
        title_ar: "رتّب الغرفة بعد اللعب!",
        prompt_en: "Help clean up! Put toys in the box & socks in the laundry hamper!",
        prompt_ar: "ساعد في التنظيف! ضع الألعاب في الصندوق والملابس في السلة!",
        zones: [
          { id: "toys", style: "zone-toybox", label_en: "📦 Toy Chest", label_ar: "📦 صندوق الألعاب" },
          { id: "laundry", style: "zone-hamper", label_en: "🧺 Laundry Basket", label_ar: "🧺 سلة الغسيل" }
        ],
        items: [
          { id: "c1", emoji: "🧸", label_en: "Teddy Bear", label_ar: "دمية دبدوب", target: "toys" },
          { id: "c2", emoji: "🧦", label_en: "Fuzzy Socks", label_ar: "جوارب", target: "laundry" },
          { id: "c3", emoji: "⚽", label_en: "Soccer Ball", label_ar: "كرة قدم", target: "toys" },
          { id: "c4", emoji: "👕", label_en: "T-Shirt", label_ar: "قميص", target: "laundry" }
        ]
      },
      {
        id: "wudu-order",
        type: "order",
        title_en: "Simple Wudu Order!",
        title_ar: "ترتيب الوضوء البسيط!",
        prompt_en: "Tap the steps in order: 1 → 2 → 3 → 4!",
        prompt_ar: "رتّب خطوات الوضوء بالترتيب: ١ ← ٢ ← ٣ ← ٤!",
        steps: [
          { id: "w1", emoji: "💧", label_en: "Wash Hands", label_ar: "غسل اليدين", order: 1 },
          { id: "w2", emoji: "😮", label_en: "Rinse Mouth", label_ar: "المضمضة", order: 2 },
          { id: "w3", emoji: "🧼", label_en: "Wash Face", label_ar: "غسل الوجه", order: 3 },
          { id: "w4", emoji: "🦶", label_en: "Wash Feet", label_ar: "غسل القدمين", order: 4 }
        ]
      },
      {
        id: "share-dates",
        type: "share",
        title_en: "Share the Dates Fairly!",
        title_ar: "شارك التمرات بعدل!",
        prompt_en: "Give Tariq and Nora the same number of yummy dates!",
        prompt_ar: "أعطِ طارق ونورا نفس العدد من التمرات!",
        totalItems: 4,
        emoji: "🫐"
      }
    ]
  },
  {
    id: "2027-01_gratitude",
    month: "January 2027",
    title_en: "Gratitude & Helper Pack",
    title_ar: "حقيبة الشكر والمساعدة",
    free: false,
    activities: [
      {
        id: "magic-words",
        type: "sort",
        room: true,
        title_en: "When Do We Say It?",
        title_ar: "متى نقولها؟",
        prompt_en: "Drag each moment to Bismillah (before) or Alhamdulillah (after)!",
        prompt_ar: "اسحب كل موقف إلى بسم الله (قبل) أو الحمد لله (بعد)!",
        zones: [
          { id: "bismillah", style: "zone-shelf", label_en: "🍽️ Before: Bismillah", label_ar: "🍽️ قبل: بسم الله" },
          { id: "alhamd", style: "zone-hamper", label_en: "🌟 After: Alhamdulillah", label_ar: "🌟 بعد: الحمد لله" }
        ],
        items: [
          { id: "m1", emoji: "🍎", label_en: "Start eating apple", label_ar: "بدء أكل التفاحة", target: "bismillah" },
          { id: "m2", emoji: "🥛", label_en: "Finished milk!", label_ar: "انتهيت من الحليب!", target: "alhamd" },
          { id: "m3", emoji: "🥣", label_en: "First spoon of soup", label_ar: "أول ملعقة حساء", target: "bismillah" },
          { id: "m4", emoji: "🌞", label_en: "Happy sunny day!", label_ar: "يوم مشمس سعيد!", target: "alhamd" }
        ]
      },
      {
        id: "sort-kind",
        type: "sort",
        room: true,
        title_en: "Kind Heart Sorting!",
        title_ar: "صنّف الأفعال الطيبة!",
        prompt_en: "Drag each picture to Happy Heart or Wait & Fix!",
        prompt_ar: "اسحب كل بطاقة إلى القلب السعيد أو انتظر وأصلح!",
        zones: [
          { id: "good", style: "zone-toybox", label_en: "💖 Kind Deed", label_ar: "💖 عمل طيب" },
          { id: "wait", style: "zone-hamper", label_en: "✋ Wait & Fix", label_ar: "✋ انتظر وأصلح" }
        ],
        items: [
          { id: "i1", emoji: "😊", label_en: "Smile at a friend", label_ar: "ابتسم لصديقك", target: "good" },
          { id: "i2", emoji: "🗑️", label_en: "Trash in bin", label_ar: "ارمِ القمامة بالسلة", target: "good" },
          { id: "i3", emoji: "🤝", label_en: "Share a toy", label_ar: "شارك لعبتك", target: "good" },
          { id: "i4", emoji: "😠", label_en: "Grab a toy", label_ar: "أخذ اللعبة بقوة", target: "wait" }
        ]
      }
    ]
  }
];
