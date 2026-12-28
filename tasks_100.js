// 10 Progressive Levels × 10 Tasks Each = 100 Interactive Tasks for Little Omar (Ages 2–5).
// Unlock rule: Level N requires Level N-1 to be completed (all 10 tasks done).

window.LITTLE_OMAR_LEVELS = (function () {
  const specs = [
    {
      lvl: 1, title_en: "Level 1: Tidy Bookshelf", title_ar: "المستوى ١: رف الكتب",
      type: "sort", free: true,
      zones: [
        { id: "shelf", label_en: "📚 Top Bookshelf", label_ar: "📚 الرف العلوي" },
        { id: "toybox", label_en: "🧸 Toy Box", label_ar: "🧸 صندوق الألعاب" }
      ],
      items: [
        ["📘", "Story Book", "قصة", "shelf"], ["🚗", "Toy Car", "سيارة", "toybox"],
        ["📗", "Nature Book", "كتاب الطبيعة", "shelf"], ["🧱", "Block", "مكعب", "toybox"],
        ["📙", "Color Book", "تلوين", "shelf"], ["🧸", "Teddy", "دبدوب", "toybox"],
        ["📕", "ABC Book", "حروف", "shelf"], ["⚽", "Ball", "كرة", "toybox"],
        ["📓", "Notebook", "دفتر", "shelf"], ["🪀", "Yo-Yo", "يويو", "toybox"]
      ]
    },
    {
      lvl: 2, title_en: "Level 2: Clean After Play", title_ar: "المستوى ٢: الترتيب بعد اللعب",
      type: "sort", free: true,
      zones: [
        { id: "toybox", label_en: "📦 Toy Chest", label_ar: "📦 صندوق الألعاب" },
        { id: "laundry", label_en: "🧺 Laundry Basket", label_ar: "🧺 سلة الغسيل" }
      ],
      items: [
        ["🧦", "Socks", "جوارب", "laundry"], ["🚂", "Train", "قطار", "toybox"],
        ["👕", "T-Shirt", "قميص", "laundry"], ["🦖", "Dino Toy", "ديناصور", "toybox"],
        ["🩳", "Shorts", "شورت", "laundry"], ["🧩", "Puzzle", "أحجية", "toybox"],
        ["🧤", "Gloves", "قفازات", "laundry"], ["🥁", "Drum", "طبل", "toybox"],
        ["🧢", "Cap", "قبعة", "laundry"], ["🪁", "Kite", "طائرة ورقية", "toybox"]
      ]
    },
    {
      lvl: 3, title_en: "Level 3: Kind Heart Choices", title_ar: "المستوى ٣: اختيارات القلب الطيب",
      type: "sort", free: false,
      zones: [
        { id: "good", label_en: "💖 Kind Deed", label_ar: "💖 عمل طيب" },
        { id: "laundry", label_en: "✋ Wait & Fix", label_ar: "✋ انتظر وأصلح" }
      ],
      items: [
        ["😊", "Smile", "ابتسامة", "good"], ["😠", "Shout", "صراخ", "laundry"],
        ["🤝", "Share", "مشاركة", "good"], ["🗑️", "Litter", "رمي قمامة", "laundry"],
        ["🤗", "Hug Mom", "عناق أمي", "good"], ["🙅", "Grab Toy", "أخذ بالقوة", "laundry"],
        ["🌸", "Be Gentle", "لطف", "good"], ["😢", "Tease", "إزعاج", "laundry"],
        ["🫶", "Help Friend", "مساعدة", "good"], ["🚫", "Push", "دفع", "laundry"]
      ]
    },
    {
      lvl: 4, title_en: "Level 4: Bismillah & Alhamdulillah", title_ar: "المستوى ٤: بسم الله والحمد لله",
      type: "sort", free: false,
      zones: [
        { id: "shelf", label_en: "🍽️ Before: Bismillah", label_ar: "🍽️ قبل: بسم الله" },
        { id: "laundry", label_en: "🌟 After: Alhamdulillah", label_ar: "🌟 بعد: الحمد لله" }
      ],
      items: [
        ["🍎", "First bite", "بداية الأكل", "shelf"], ["🥛", "Cup finished", "انتهى الحليب", "laundry"],
        ["🥣", "Start soup", "بدء الحساء", "shelf"], ["🌞", "Sunny day", "يوم جميل", "laundry"],
        ["📖", "Open book", "فتح الكتاب", "shelf"], ["🎉", "Finished game", "انتهت اللعبة", "laundry"],
        ["🚗", "Start trip", "بداية الرحلة", "shelf"], ["😴", "Good sleep", "نوم هادئ", "laundry"],
        ["💧", "Drink water", "شرب الماء", "shelf"], ["🥳", "New gift", "هدية جديدة", "laundry"]
      ]
    },
    {
      lvl: 5, title_en: "Level 5: Kitchen Helpers", title_ar: "المستوى ٥: مساعد المطبخ",
      type: "sort", free: false,
      zones: [
        { id: "shelf", label_en: "🍎 Fruit Bowl", label_ar: "🍎 طبق الفواكه" },
        { id: "toybox", label_en: "🗑️ Compost Bin", label_ar: "🗑️ سلة المهملات" }
      ],
      items: [
        ["🍌", "Banana", "موزة", "shelf"], ["🍂", "Dry Leaf", "ورقة جافة", "toybox"],
        ["🍊", "Orange", "برتقالة", "shelf"], ["🍎", "Apple Core", "لبّ تفاحة", "toybox"],
        ["🍇", "Grapes", "عنب", "shelf"], ["🥚", "Eggshell", "قشر بيض", "toybox"],
        ["🍓", "Berry", "فراولة", "shelf"], ["🍊", "Orange Peel", "قشر برتقال", "toybox"],
        ["🍑", "Peach", "خوخ", "shelf"], ["🍌", "Banana Peel", "قشر موز", "toybox"]
      ]
    },
    {
      lvl: 6, title_en: "Level 6: Nature Care (Amanah)", title_ar: "المستوى ٦: حب الطبيعة والأمانة",
      type: "sort", free: false,
      zones: [
        { id: "good", label_en: "🌱 Helps Earth", label_ar: "🌱 يحمي الأرض" },
        { id: "laundry", label_en: "🧹 Pick Up!", label_ar: "🧹 نظّف!" }
      ],
      items: [
        ["🌳", "Water Tree", "سقي شجرة", "good"], ["🛍️", "Plastic Bag", "كيس بلاستيك", "laundry"],
        ["🐦", "Feed Bird", "إطعام طير", "good"], ["🥫", "Tin Can", "علبة فارغة", "laundry"],
        ["🌻", "Plant Seed", "زراعة بذرة", "good"], ["🍾", "Old Bottle", "قارورة", "laundry"],
        ["💧", "Save Water", "توفير الماء", "good"], ["🍬", "Wrapper", "غلاف حلوى", "laundry"],
        ["🐱", "Pet Cat Gently", "لطف بالقطة", "good"], ["📄", "Loose Paper", "ورقة مرمية", "laundry"]
      ]
    },
    {
      lvl: 7, title_en: "Level 7: Greeting & Manners", title_ar: "المستوى ٧: التحية والآداب",
      type: "sort", free: false,
      zones: [
        { id: "shelf", label_en: "👋 Salam / Hello", label_ar: "👋 السلام عليكم" },
        { id: "toybox", label_en: "🙏 JazakAllah / Thanks", label_ar: "🙏 جزاك الله خيراً" }
      ],
      items: [
        ["🚪", "Enter Home", "دخول البيت", "shelf"], ["🎁", "Get a Gift", "أخذ هدية", "toybox"],
        ["🏫", "Meet Teacher", "لقاء المعلم", "shelf"], ["🍪", "Snack Shared", "مشاركة كعكة", "toybox"],
        ["👴", "See Grandpa", "رؤية الجد", "shelf"], ["🤝", "Friend Helped", "مساعدة صديق", "toybox"],
        ["🧒", "New Friend", "صديق جديد", "shelf"], ["💧", "Mom Gave Water", "أمي أعطتني ماءً", "toybox"],
        ["☎️", "Answer Phone", "الرد على الهاتف", "shelf"], ["📖", "Read Me Story", "قراءة قصة لي", "toybox"]
      ]
    },
    {
      lvl: 8, title_en: "Level 8: Bedroom Night Routine", title_ar: "المستوى ٨: روتين النوم",
      type: "sort", free: false,
      zones: [
        { id: "shelf", label_en: "🌙 Bedtime Ready", label_ar: "🌙 وقت النوم" },
        { id: "toybox", label_en: "☀️ Daytime Play", label_ar: "☀️ وقت اللعب" }
      ],
      items: [
        ["🪥", "Brush Teeth", "تنظيف الأسنان", "shelf"], ["🛴", "Scooter", "سكوتر", "toybox"],
        ["😴", "Say Du'a", "دعاء النوم", "shelf"], ["⚽", "Outdoor Ball", "كرة الحديقة", "toybox"],
        ["🛏️", "Fluff Pillow", "ترتيب الوسادة", "shelf"], ["🚲", "Bike Ride", "دراجة", "toybox"],
        ["📖", "Bedtime Story", "قصة قبل النوم", "shelf"], ["🏖️", "Sand Bucket", "دلو الرمل", "toybox"],
        ["💡", "Dim Lights", "تخفيف النور", "shelf"], ["🎨", "Paint Brush", "فرشاة رسم", "toybox"]
      ]
    },
    {
      lvl: 9, title_en: "Level 9: Mosque & Prayer Ready", title_ar: "المستوى ٩: الاستعداد للصلاة",
      type: "sort", free: false,
      zones: [
        { id: "shelf", label_en: "🕌 Ready for Salah", label_ar: "🕌 مستعد للصلاة" },
        { id: "laundry", label_en: "🧼 Clean First", label_ar: "🧼 نظّف أولاً" }
      ],
      items: [
        ["🧼", "Make Wudu", "الوضوء", "shelf"], ["🥾", "Muddy Shoes", "حذاء متسخ", "laundry"],
        ["🤲", "Make Du'a", "الدعاء", "shelf"], ["🎨", "Paint Hands", "يدان ملوثتان", "laundry"],
        ["🤫", "Quiet Voice", "صوت هادئ", "shelf"], ["🏃", "Running Fast", "الجري", "laundry"],
        ["👕", "Clean Clothes", "ملابس نظيفة", "shelf"], ["🧃", "Sticky Juice", "عصير ملتصق", "laundry"],
        ["📖", "Read Quran", "قراءة القرآن", "shelf"], ["⚽", "Dirty Ball", "كرة متسخة", "laundry"]
      ]
    },
    {
      lvl: 10, title_en: "Level 10: Little Omar Champion", title_ar: "المستوى ١٠: بطل عمر الصغير",
      type: "sort", free: false,
      zones: [
        { id: "good", label_en: "🏆 Good Hero Habit", label_ar: "🏆 عادة البطل" },
        { id: "laundry", label_en: "💭 Try Again", label_ar: "💭 حاول مجدداً" }
      ],
      items: [
        ["🗣️", "Tell Truth", "قول الصدق", "good"], ["🤥", "Hide Mistake", "إخفاء الخطأ", "laundry"],
        ["⏳", "Be Patient", "الصبر", "good"], ["😤", "Stomp Feet", "الغضب", "laundry"],
        ["🙏", "Say Sorry", "الاعتذار", "good"], ["🙉", "Ignore Mom", "عدم السمع", "laundry"],
        ["💖", "Forgive", "التسامح", "good"], ["💢", "Stay Angry", "الزعل", "laundry"],
        ["🌟", "Share Dates", "مشاركة التمر", "good"], ["✋", "Keep All", "الأنانية", "laundry"]
      ]
    }
  ];

  return specs.map((s) => ({
    ...s,
    taskCount: s.items.length,
    tasks: s.items.map(([emoji, label_en, label_ar, target], i) => ({
      id: `l${s.lvl}_t${i + 1}`, emoji, label_en, label_ar, target
    }))
  }));
})();
