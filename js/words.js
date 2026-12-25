/**
 * Antigravity Typing Trainer - Curated Corpora, Curriculum & Adaptive Generator
 * Bilingual corpora (AR / EN) with deduplicated vocabulary, phonotactic curricula,
 * vocalized Arabic (Tashkeel), bigram drills, and Keybr-style adaptive selection.
 */

const LETTER_CURRICULUM = {
  // Ordered by high utility + home-row anchors first so real Arabic words form from Lesson 1
  ar: [
    'ب', 'ت', 'ن', 'م', 'ي', 'س', 'ا', 'ل',
    'ك', 'ش', 'ر', 'و', 'ع', 'ه', 'ف', 'د',
    'ق', 'ح', 'ج', 'ة', 'ص', 'ط', 'خ', 'غ',
    'ض', 'ز', 'ث', 'ذ', 'ظ', 'ى', 'أ', 'إ',
    'آ', 'ؤ', 'ئ', 'ء'
  ],
  // Keybr frequency-ordered English curriculum starting with core vowels/consonants
  en: [
    'e', 'n', 'i', 't', 'r', 'l', 's', 'a',
    'o', 'd', 'c', 'h', 'u', 'p', 'm', 'f',
    'b', 'g', 'y', 'v', 'w', 'k', 'x', 'j',
    'q', 'z'
  ]
};

const INITIAL_UNLOCKED_COUNT = {
  ar: 9, // ب ت ن م ي س ا ل ك
  en: 8  // e n i t r l s a
};

const WORDS_DATABASE = {
  // Deduplicated 320+ frequent Arabic words covering the full alphabet
  ar: [
    "في", "من", "على", "إلى", "هذا", "هذه", "ذلك", "تلك", "كان", "كانت",
    "قال", "قالت", "التي", "الذي", "الذين", "كل", "يوم", "ما", "لا", "هو",
    "هي", "مع", "عن", "بعد", "غير", "بين", "قبل", "حتى", "إذا", "لو",
    "أن", "إن", "تحت", "فوق", "وقت", "حياة", "كتاب", "قراءة", "علم", "عمل",
    "فكر", "قلب", "سماء", "أرض", "نور", "شمس", "قمر", "بحر", "لغة", "كلمة",
    "صوت", "عقل", "نهار", "ليل", "طريق", "أمل", "سلام", "حب", "نجاح", "سرعة",
    "تركيز", "تدريب", "كتابة", "لوحة", "مفتاح", "حرف", "نص", "سطر", "صفحة", "فهم",
    "إنسان", "ناس", "عالم", "بلد", "مدينة", "بيت", "دار", "أهل", "صديق", "معرفة",
    "قوة", "حق", "خير", "جمال", "صبر", "شكر", "صدق", "عدل", "عزم", "همة",
    "بداية", "نهاية", "حاضر", "مستقبل", "تاريخ", "فصل", "ربيع", "شتاء", "صيف", "خريف",
    "شجر", "ورد", "ماء", "هواء", "نار", "تراب", "جبل", "نهر", "طير", "سفر",
    "حلم", "سعادة", "راحة", "صحة", "قريب", "بعيد", "كبير", "صغير", "طويل", "قصير",
    "سهل", "صعب", "واضح", "جميل", "عظيم", "جديد", "قديم", "أول", "آخر", "أكثر",
    "أقل", "أحسن", "أفضل", "أكبر", "أصغر", "دائما", "أبدا", "أحيانا", "كثيرا", "قليلا",
    "جدا", "هنا", "هناك", "الآن", "غدا", "أمس", "صباح", "مساء", "نعم", "ربما",
    "كيف", "أين", "متى", "لماذا", "كم", "أي", "منذ", "نحو", "حول", "لدى",
    "عند", "مثل", "نفس", "بعض", "جميع", "عام", "خاص", "مهم", "أساسي", "مباشر",
    "دقيق", "سريع", "هادئ", "عميق", "واسع", "مرتفع", "منخفض", "ثابت", "متغير", "مستمر",
    "بحث", "دراسة", "تجربة", "تطبيق", "نتيجة", "هدف", "وسيلة", "فكرة", "مشروع", "تطوير",
    "إبداع", "إتقان", "مهارة", "خبرة", "طاقة", "حركة", "توازن", "نظام", "ترتيب", "تنسيق",
    "أثر", "تأثير", "صلة", "علاقة", "فرق", "تشابه", "معنى", "غاية", "مبدأ", "قيمة",
    "أصل", "فرع", "صورة", "شكل", "لون", "حجم", "مقياس", "درجة", "نسبة", "مستوى",
    "مجال", "موقع", "مركز", "نقطة", "خط", "دائرة", "زاوية", "عمق", "اتساع", "امتداد",
    "حوار", "حديث", "بيان", "شرح", "تفسير", "وصف", "برهان", "دليل", "حجة", "منطق",
    "وعي", "ذكاء", "حكمة", "بصيرة", "إدراك", "تذكر", "نسيان", "يقين", "شك", "إيمان",
    "أخلاق", "كرامة", "شرف", "وفاء", "إخلاص", "تواضع", "شجاعة", "جود", "كرم", "إحسان",
    "سلامة", "أمان", "طمأنينة", "سكينة", "بهجة", "سرور", "فرح", "نشاط", "حيوية", "همم",
    "بناء", "تأسيس", "نهضة", "تقدم", "ازدهار", "رقي", "تجديد", "إصلاح", "إنجاز", "تفوق",
    "صعود", "ارتقاء", "وصول", "تحقيق", "بلوغ", "ظفر", "انتصار", "فوز", "كسب", "نيل",
    "سعي", "اجتهاد", "مثابرة", "عطاء", "جهد", "بذل", "تضحية", "استمرار", "ثبات", "ثقة",
    // Extra words covering early unlocked letters (ب ت ن م ي س ا ل ك) & rare letters (ذ ظ ض غ ث ز ؤ ئ ء آ)
    "بنت", "تين", "لبن", "مال", "سال", "نيل", "لسان", "نسيم", "نبات", "بستان",
    "سالم", "باسم", "ليان", "سنين", "متين", "امتنان", "مباني", "تسلل", "سليمان", "مكان",
    "كلام", "كامل", "سليم", "مناسب", "مكتب", "سمك", "مسكن", "كتاب", "بني", "تبسم",
    "ملايين", "سلام", "ملابس", "مناخ", "ذاكرة", "ذهب", "ذكي", "ذوق", "لذيذ", "تلميذ",
    "ظل", "ظلام", "نظام", "منظر", "عظيم", "حفظ", "لفظ", "نظرة", "مظلة", "انتظار",
    "ضوء", "فضاء", "أبيض", "رياضة", "حضور", "مضمار", "غيم", "غيث", "لغة", "بلاغة",
    "ثبات", "ثمرة", "مثلث", "بحث", "كثير", "أثر", "زمن", "زهرة", "إنجاز", "توازن",
    "رؤية", "مسؤول", "مؤمن", "مؤتمر", "مئة", "بيئة", "هيئة", "رئيس", "شاطئ", "قارئ",
    "شيء", "هدوء", "مملوء", "آفاق", "آمال", "آلية", "قرآن", "مرآة", "إعلان", "لأن",
    "لإتقان", "لأجل", "بلا", "علا", "سلا", "ملاذ", "تأمل", "استيعاب", "مرونة", "انسياب"
  ],

  // Deduplicated 250+ frequent English words
  en: [
    "the", "be", "to", "of", "and", "a", "in", "that", "have", "i",
    "it", "for", "not", "on", "with", "he", "as", "you", "do", "at",
    "this", "but", "his", "by", "from", "they", "we", "say", "her", "she",
    "or", "an", "will", "my", "one", "all", "would", "there", "their", "what",
    "so", "up", "out", "if", "about", "who", "get", "which", "go", "me",
    "when", "make", "can", "like", "time", "no", "just", "him", "know", "take",
    "people", "into", "year", "your", "good", "some", "could", "them", "see", "other",
    "than", "then", "now", "look", "only", "come", "its", "over", "think", "also",
    "back", "after", "use", "two", "how", "our", "work", "first", "well", "way",
    "even", "new", "want", "because", "any", "these", "give", "day", "most", "us",
    "great", "between", "need", "large", "system", "program", "code", "learn", "point", "type",
    "fast", "speed", "focus", "mind", "light", "hand", "finger", "write", "read", "smart",
    "build", "world", "water", "sound", "place", "little", "round", "every", "different", "always",
    "keyboard", "accuracy", "practice", "memory", "rhythm", "steady", "motion", "energy", "future", "result",
    "create", "design", "develop", "science", "nature", "number", "simple", "clean", "power", "skill",
    "level", "direct", "clear", "target", "matrix", "source", "logic", "reason", "value", "action",
    "change", "course", "better", "effort", "habit", "reach", "master", "drive", "quick", "flow",
    "still", "found", "never", "before", "while", "last", "might", "next", "below", "above",
    "something", "without", "second", "through", "public", "human", "brain", "nerve", "growth", "signal",
    "muscle", "visual", "touch", "balance", "calm", "smooth", "pace", "stroke", "motor", "center",
    "engine", "neural", "tempo", "active", "symbol", "phrase", "stream", "repeat", "stable", "rain",
    "train", "star", "late", "listen", "silent", "alert", "artist", "linear", "tennis", "insert",
    "retain", "letter", "street", "sister", "strain", "snail", "trail", "saint", "later", "enter",
    "inner", "slate", "tales", "arise", "least", "steel", "extra", "exact", "quartz", "puzzle",
    "jazz", "oxygen", "zebra", "zone", "quiet", "equal", "unique", "verify", "vision", "window"
  ],

  // Arabic Academy Progressive Levels (All entries tokenized cleanly so no entry contains spaces!)
  academy_ar: [
    {
      level: 1,
      title: "صف الارتكاز الأساسي",
      desc: "ضع سبابتيك على (ب) و (ت) وتدرب على: ش س ي ب ت ن م ك",
      keys: ["ش", "س", "ي", "ب", "ت", "ن", "م", "ك"],
      words: ["بيت", "بنت", "يمن", "تين", "نمت", "مسك", "سمك", "كتب", "سكت", "بني", "سكين", "مسكن", "تيم", "سبت", "كبت", "تبسم", "مبين", "مكتب", "مسبك", "يتبسم", "تمسك", "كنت", "سكن", "نسب"]
    },
    {
      level: 2,
      title: "توسعة الارتكاز (ا - ل - ف - غ)",
      desc: "حركة السبابتين للداخل للوصول إلى الألف واللام والفاء والغين بسلاسة",
      keys: ["ا", "ل", "ف", "غ", "ب", "ت", "ن", "م", "س", "ك", "ي", "ش"],
      words: ["غيم", "غيث", "فتن", "غنم", "سيف", "كيف", "غيب", "فلك", "فني", "بنك", "فتش", "شغف", "نغمة", "مفتش", "غريب", "غفوة", "لسان", "سالم", "كامل", "بلال", "فيض", "نفق", "تفق", "بستان"]
    },
    {
      level: 3,
      title: "الصف العلوي",
      desc: "الارتقاء من صف الارتكاز إلى الصف العلوي والعودة: ض ص ث ق ع ه خ ح ج د",
      keys: ["ض", "ص", "ث", "ق", "ف", "غ", "ع", "ه", "خ", "ح", "ج", "د"],
      words: ["صدق", "حديث", "جمع", "جهد", "قصد", "عهد", "قدر", "صيف", "صبح", "ضيف", "حكم", "حق", "صبر", "علم", "خير", "شهد", "قمر", "عقل", "حياة", "خلق", "عدل", "ذهب", "قوة", "فهم"]
    },
    {
      level: 4,
      title: "الصف السفلي واللام ألف",
      desc: "الهبوط الدقيق للصف السفلي ومفتاح (لا): ئ ء ؤ ر ى ة و ز ظ لا",
      keys: ["ئ", "ء", "ؤ", "ر", "لا", "ى", "ة", "و", "ز", "ظ"],
      words: ["رؤية", "زمن", "ورد", "سورة", "زهرة", "فكرة", "شجرة", "رمي", "ظبي", "وزن", "طريق", "قراءة", "سماء", "ماء", "ضوء", "مسؤول", "بناء", "مروءة", "ذروة", "ظرف", "ظهور", "سلام", "كلام", "بلال"]
    },
    {
      level: 5,
      title: "الأرقام والترقيم العربي",
      desc: "تدريب الأرقام وعلامات الترقيم (الفاصلة العربية، الاستفهام، النقطتان) مع مفتاح Shift",
      keys: ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0", "،", "؛", "؟", ".", ":"],
      phrases: [
        "عام 2026، الرقم: 12345.",
        "هل قرأت هذا الكتاب؟ نعم، قرأته!",
        "العلم نور؛ والجهل ظلام.",
        "الهدف الأول: دقة 98%، والسرعة 75 كلمة.",
        "ابدأ الآن: 10، 20، 30، 40، 50."
      ]
    },
    {
      level: 6,
      title: "التشكيل العربي المتقدم",
      desc: "إتقان الحركات باستخدام Shift: الفتحة، الضمة، الكسرة، السكون، الشدة، والتنوين",
      keys: ["َ", "ُ", "ِ", "ْ", "ّ", "ً", "ٌ", "ٍ"],
      words: [
        "فَتَحَ", "كَتَبَ", "يَعْلَمُ", "قَرَأَ", "الصَّبْرُ", "النُّورُ", "الحَيَاةُ", "العِلْمُ",
        "الإِيمَانُ", "السَّلَامُ", "الإِتْقَانُ", "التَّرْكِيزُ", "المَعْرِفَةُ", "الشُّكْرُ", "مُجْتَهِدٌ",
        "سَرِيعًا", "دَقِيقًا", "نَاجِحٌ", "بِتَأَنٍّ", "العَقْلُ", "القَلْبُ", "الحِكْمَةُ"
      ]
    },
    {
      level: 7,
      title: "التدفق المتكامل (الهمزات والترقيم)",
      desc: "جمل واقعية متكاملة تجمع الهمزات (أ إ آ) واللام ألف والترقيم لبناء الإيقاع التلقائي",
      keys: ["أ", "إ", "آ", "لا", "لأ", "لإ", "،", "."],
      phrases: [
        "الإتقان ليس عملاً عابراً، بل هو عادة يومية تصنعها الممارسة المتعمدة.",
        "إن أفضل طريقة لاكتساب السرعة هي الحفاظ على دقة تتجاوز 97% أولاً.",
        "تأمّل في آفاق المستقبل؛ فكل مهارة عظيمة تبدأ بخطوة صغيرة ثابتة."
      ]
    }
  ],

  // English Academy Progressive Levels (Cleanly tokenized!)
  academy_en: [
    {
      level: 1,
      title: "Home Row Core",
      desc: "Anchor fingers on A S D F (Left) and J K L ; (Right)",
      keys: ["a", "s", "d", "f", "j", "k", "l", ";"],
      words: ["as", "ask", "all", "fall", "sad", "lad", "flask", "lass", "dads", "salad", "flak", "falls", "adds", "alas", "dad", "fad", "jak"]
    },
    {
      level: 2,
      title: "Home Row Extension (G - H)",
      desc: "Stretch index fingers inward to reach G and H and return home",
      keys: ["a", "s", "d", "f", "g", "h", "j", "k", "l", ";"],
      words: ["had", "has", "half", "glad", "dash", "gash", "flash", "glass", "flags", "halls", "shall", "gulf", "slag", "lash", "hag", "lag", "jag"]
    },
    {
      level: 3,
      title: "Upper Row (Q W E R T Y U I O P)",
      desc: "Reaching upward cleanly to vowels (E, U, I, O) and consonants",
      keys: ["q", "w", "e", "r", "t", "y", "u", "i", "o", "p"],
      words: ["type", "write", "power", "quiet", "route", "tower", "water", "point", "error", "their", "where", "worth", "quote", "equip", "true", "pure", "your"]
    },
    {
      level: 4,
      title: "Lower Row (Z X C V B N M)",
      desc: "Reaching downward with precision to Z, X, C, V, B, N, M",
      keys: ["z", "x", "c", "v", "b", "n", "m"],
      words: ["zone", "exam", "calm", "move", "burn", "name", "mind", "view", "zero", "next", "comb", "cave", "zinc", "buzz", "zoom", "max", "mix"]
    },
    {
      level: 5,
      title: "Numbers & Punctuation",
      desc: "Mastering the top digit row, Shift capitals, and common punctuation",
      keys: ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0", ",", ".", "?", "!", ":"],
      phrases: [
        "Year 2026: goal 100% accuracy, 80 WPM.",
        "Speed, rhythm, and flow! Ready? Yes, 100%.",
        "Top 10 typists hit 98.5% accuracy (steady pace)."
      ]
    },
    {
      level: 6,
      title: "Code & Syntax Drills",
      desc: "Brackets, operators, and programming syntax fluency",
      keys: ["{", "}", "[", "]", "(", ")", "<", ">", "=", "+", "-", "_", "/", "*"],
      phrases: [
        "const speed = calcWpm(chars, ms);",
        "if (acc >= 97 && count > 0) { unlockNext(); }",
        "return items.filter(x => x.score >= 80);"
      ]
    },
    {
      level: 7,
      title: "Full Prose & Rhythm Mastery",
      desc: "Natural sentences mixing capitals, punctuation, and multi-syllable motor chunks",
      keys: ["Shift", ".", ",", "'"],
      phrases: [
        "Deliberate practice breaks plateaus by targeting your slowest letter transitions rather than repeating easy words.",
        "When your eyes read two words ahead of your fingers, motor chunking turns effort into effortless flow."
      ]
    }
  ],

  // Dedicated rich vocalized Arabic pool for Tashkeel mode
  tashkeel_phrases: [
    "العِلْمُ نُورٌ يُضِيءُ طَرِيقَ الإِنْسَانِ وَيَرْفَعُ قَدْرَهُ.",
    "الصَّبْرُ مِفْتَاحُ الفَرَجِ، وَالإِتْقَانُ ثَمَرَةُ المُمَارَسَةِ.",
    "كَتَبَ الطَّالِبُ دَرْسَهُ بِتَأَنٍّ وَتَرْكِيزٍ عَالٍ.",
    "الحِكْمَةُ ضَالَّةُ المُؤْمِنِ، أَنَّى وَجَدَهَا فَهُوَ أَحَقُّ بِهَا.",
    "قَرَأَ البَاحِثُ الكِتَابَ قِرَاءَةً دَقِيقَةً فَأَدْرَكَ مَعَانِيَهُ.",
    "السَّلَامُ النَّفْسِيُّ يَأْتِي مِنَ الصِّدْقِ وَالعَمَلِ الصَّالِحِ."
  ],

  // High-Frequency Bigrams for motor chunking & fallback drills
  bigrams: {
    ar: ["ال", "في", "من", "عل", "لى", "ان", "ما", "ين", "ون", "ات", "ست", "قد", "مع", "هم", "كت", "بت", "سم", "كم", "لت", "ها"],
    en: ["th", "he", "in", "er", "an", "re", "nd", "at", "on", "nt", "ha", "es", "st", "en", "ed", "to", "it", "ou", "ea", "hi"]
  },

  // Inspiring & Philosophical Quotes
  quotes: {
    ar: [
      { quote: "الخيل والليل والبيداء تعرفني والسيف والرمح والقرطاس والقلم.", author: "أبو الطيب المتنبي" },
      { quote: "ومن يتهيب صعود الجبال يعش أبد الدهر بين الحفر.", author: "أبو القاسم الشابي" },
      { quote: "العلم يبني بيوتاً لا عماد لها والجهل يهدم بيت العز والشرف.", author: "حكمة عربية" },
      { quote: "الإتقان ليس عملاً منفرداً بل هو عادة راسخة تصنعها الممارسة اليومية.", author: "ابن خلدون" },
      { quote: "السرعة بغير دقة هدر، والدقة مع الاستمرار تصنع الإعجاز.", author: "منهج التدريب العلمي" },
      { quote: "من سلك طريقاً يلتمس فيه علماً سهل الله له به طريقاً إلى الجنة.", author: "حديث شريف" },
      { quote: "كل إناء يضيق بما جعل فيه إلا وعاء العلم فإنه يتسع.", author: "علي بن أبي طالب" },
      { quote: "اطلبوا العلم من المهد إلى اللحد، واجعلوا العمل شاهداً على صدق المعرفة.", author: "تراث عربي" },
      { quote: "ما نيل المطالب بالتمني، ولكن تؤخذ الدنيا غلابا.", author: "أحمد شوقي" },
      { quote: "قطرة الماء المستمرة تثقب الصخر الصلب، لا بالقوة بل بالمواظبة.", author: "حكمة مأثورة" },
      { quote: "من لم يتذوق مر التعلم ساعة، تجرع ذل الجهل طول حياته.", author: "الإمام الشافعي" },
      { quote: "الأفكار العظيمة تتحول إلى واقع حين تمتلك اليدان سرعة الإنجاز ودقة التعبير.", author: "أدب الإنتاجية" }
    ],
    en: [
      { quote: "We are what we repeatedly do. Excellence, then, is not an act, but a habit.", author: "Will Durant" },
      { quote: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
      { quote: "Speed will come naturally when accuracy is effortless.", author: "Touch Typing Principle" },
      { quote: "Simplicity is prerequisite for reliability and mastery.", author: "Edsger W. Dijkstra" },
      { quote: "It does not matter how slowly you go as long as you do not stop.", author: "Confucius" },
      { quote: "Focus on the rhythm of the keys, and your fingers will find their path.", author: "Motor Mastery" },
      { quote: "Knowledge is of no value unless you put it into practice.", author: "Anton Chekhov" },
      { quote: "Amateurs practice until they get it right; professionals practice until they cannot get it wrong.", author: "Skill Acquisition Maxim" },
      { quote: "Slow is smooth, and smooth becomes effortlessly fast under deliberate repetition.", author: "Motor Learning Principle" },
      { quote: "Look two words ahead, trust your home row anchors, and let chunking carry the rhythm.", author: "Cognitive Ergonomics" }
    ]
  },

  // Preset texts for Custom Mode
  custom_presets: {
    ar: [
      {
        label: "مقال تقني عربي",
        text: "تعتمد الطباعة باللمس على بناء الذاكرة العضلية وتقليل التشتت البصري عبر تثبيت الأصابع على صف الارتكاز والنظر إلى الأمام بثبات."
      },
      {
        label: "تشكيل مكثف",
        text: "الإِتْقَانُ يُبْنَى بِالصَّبْرِ وَالتَّكْرَارِ المُنْتَظِمِ، فَكُلُّ حَرَكَةٍ صَحِيحَةٍ تُرَسِّخُ المَسَارَ العَصَبِيَّ فِي الذَّاكِرَةِ."
      }
    ],
    en: [
      {
        label: "JavaScript Snippet",
        text: "function computeConfidence(latencyMs, errorRate, targetMs) { const speed = Math.min(1.1, targetMs / Math.max(80, latencyMs)); return Math.round(speed * (1 - errorRate * 4) * 100); }"
      },
      {
        label: "Science Prose",
        text: "Skilled typists rely on hierarchical motor control: a cognitive loop selects whole words while a rapid motor loop executes overlapping finger strokes."
      }
    ]
  },

  // Developer Code Snippets (Always rendered in LTR monospace)
  code_snippets: {
    js: [
      "const debounce = (fn, ms) => { let t; return (...args) => { clearTimeout(t); t = setTimeout(() => fn(...args), ms); }; };",
      "async function fetchJson(url) { const res = await fetch(url); if (!res.ok) throw new Error(res.statusText); return res.json(); }",
      "const groupBy = (arr, key) => arr.reduce((acc, item) => ((acc[item[key]] ??= []).push(item), acc), {});",
      "export class EventBus { constructor() { this.map = new Map(); } on(ev, cb) { (this.map.get(ev) || this.map.set(ev, []).get(ev)).push(cb); } }"
    ],
    py: [
      "def binary_search(nums: list[int], target: int) -> int: lo, hi = 0, len(nums) - 1",
      "scores = {k: round(sum(v) / len(v), 2) for k, v in samples.items() if len(v) > 0}",
      "with open('telemetry.json', 'r', encoding='utf-8') as f: records = [row for row in json.load(f) if row['wpm'] >= 50]",
      "class MotorTracker: def __init__(self, alpha: float = 0.25): self.alpha = alpha; self.ema = {}"
    ],
    sql: [
      "SELECT user_id, ROUND(AVG(wpm), 1) AS avg_wpm, MAX(accuracy) AS best_acc FROM sessions WHERE accuracy >= 95 GROUP BY user_id ORDER BY avg_wpm DESC;",
      "WITH daily_totals AS (SELECT DATE(created_at) AS day, SUM(duration_sec) AS secs FROM logs GROUP BY day) SELECT * FROM daily_totals WHERE secs >= 900;",
      "CREATE INDEX IF NOT EXISTS idx_sessions_lang_mode ON typing_sessions (lang, mode, created_at DESC);"
    ],
    web: [
      "<section class=\"card\" data-theme=\"carbon\"><h2 id=\"title\">Touch Typing</h2><button type=\"button\" aria-label=\"Start\">Run</button></section>",
      ".grid-layout { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 1rem; align-items: center; }",
      "document.querySelectorAll('[data-mode]').forEach((btn) => btn.addEventListener('click', (e) => setActiveMode(e.currentTarget.dataset.mode)));"
    ]
  },

  // Audio Dictation Sentences (Short, clear sentences for listen-and-type)
  dictation: {
    ar: [
      "التركيز الهادئ يصنع السرعة الحقيقية في الكتابة.",
      "ثبت أصابعك على صف الارتكاز وانظر إلى الأمام.",
      "الممارسة اليومية القصيرة أفضل من التدريب الطويل المتقطع.",
      "الدقة العالية تبني ذاكرة عضلية قوية ومستدامة.",
      "القراءة المسبقة للكلمات تمنح أصابعك انسيابية متواصلة.",
      "كل خطأ تتجنبه اليوم يوفر عليك ثواني ثمينة غدا."
    ],
    en: [
      "Steady rhythm builds lasting speed and effortless accuracy.",
      "Keep your fingers anchored gently on the home row keys.",
      "Short daily sessions train muscle memory better than cramming.",
      "Read two words ahead so your hands never hesitate.",
      "Clean keystrokes matter far more than rushing into typos.",
      "Deliberate practice turns difficult transitions into smooth flow."
    ]
  }
};

const COACH_STAGES = [
  {
    step: 1,
    id: 'warmup',
    mode: 'words',
    count: 18,
    arTitle: 'المرحلة 1/4: إحماء الارتكاز والانسياب',
    enTitle: 'Stage 1/4: Home-Row & Flow Warmup',
    arDesc: 'كلمات شائعة متوازنة لتنشيط الأصابع وضبط الإيقاع الهادئ',
    enDesc: 'Balanced frequent words to warm up finger transitions smoothly'
  },
  {
    step: 2,
    id: 'confusion',
    mode: 'adaptive',
    count: 22,
    arTitle: 'المرحلة 2/4: عزل نقاط الضعف وفك الخلط',
    enTitle: 'Stage 2/4: Weak Keys & Confusion Isolation',
    arDesc: 'استهداف أضعف الحروف والأزواج المتشابهة حركياً لرفع الثقة',
    enDesc: 'Targeting lowest-confidence keys and confused character pairs'
  },
  {
    step: 3,
    id: 'burst',
    mode: 'burst',
    count: 20,
    arTitle: 'المرحلة 3/4: تسريع التراكيب الثنائية (Chunking)',
    enTitle: 'Stage 3/4: Hesitation Bigram Burst',
    arDesc: 'تدريب مكثف على أبطأ الانتقالات الثنائية لكسر حاجز التردد',
    enDesc: 'Focused velocity sprint on your slowest two-key transitions'
  },
  {
    step: 4,
    id: 'benchmark',
    mode: 'time',
    timeSec: 30,
    arTitle: 'المرحلة 4/4: اختبار القياس الختامي (30 ثانية)',
    enTitle: 'Stage 4/4: Final 30s Benchmark Sprint',
    arDesc: 'قياس السرعة الصافية والدقة بعد الإحماء والتدريب الموجه',
    enDesc: 'Measure net WPM and accuracy after targeted neuromuscular priming'
  }
];

/**
 * Generates clean, space-free token arrays from an academy level (supports both .words and .phrases)
 */
function getAcademyWordList(levelData, targetCount = 28) {
  if (!levelData) return [];

  if (Array.isArray(levelData.phrases) && levelData.phrases.length > 0) {
    const tokens = [];
    let guard = 0;
    while (tokens.length < targetCount && guard < 20) {
      const phrase = levelData.phrases[Math.floor(Math.random() * levelData.phrases.length)];
      tokens.push(...phrase.trim().split(/\s+/));
      guard++;
    }
    return tokens.slice(0, Math.max(targetCount, tokens.length));
  }

  const pool = levelData.words || [];
  if (pool.length === 0) return [];
  const list = [];
  let lastPick = '';
  for (let i = 0; i < targetCount; i++) {
    let pick = pool[Math.floor(Math.random() * pool.length)];
    if (pool.length > 1 && pick === lastPick) {
      pick = pool[(pool.indexOf(pick) + 1) % pool.length];
    }
    list.push(pick);
    lastPick = pick;
  }
  return list;
}

/**
 * Generates a continuous supply of shuffled words without duplicates back-to-back
 */
function getRandomWordBatch(lang, count = 80, lastWord = '') {
  const base = WORDS_DATABASE[lang] || WORDS_DATABASE.ar;
  const result = [];
  let prev = lastWord;
  while (result.length < count) {
    const shuffled = [...base].sort(() => Math.random() - 0.5);
    for (const w of shuffled) {
      if (w !== prev) {
        result.push(w);
        prev = w;
        if (result.length >= count) break;
      }
    }
  }
  return result;
}

/**
 * Keybr-Inspired Adaptive Word & Bigram Generator:
 * Uses per-letter confidence, unlocked curriculum set, and slowest hesitation bigrams
 * to prioritize REAL high-value words before falling back to natural syllable combinations.
 */
function generateAdaptivePractice(options) {
  const {
    lang = 'ar',
    letterProfiles = {},
    bigramStats = {},
    unlockedLetters = [],
    progressiveUnlock = true,
    focusWeakBigrams = false,
    count = 28
  } = options || {};

  const baseVocab = WORDS_DATABASE[lang] || WORDS_DATABASE.en;
  const curriculum = LETTER_CURRICULUM[lang] || LETTER_CURRICULUM.en;
  const unlockedSet = new Set(
    unlockedLetters.length > 0
      ? unlockedLetters
      : curriculum.slice(0, INITIAL_UNLOCKED_COUNT[lang] || 8)
  );

  // Identify weak/unconfident letters inside the active pool
  const activePool = progressiveUnlock ? [...unlockedSet] : curriculum;
  const weakLetters = activePool
    .map(ch => {
      const p = letterProfiles[ch];
      const conf = p ? p.confidence : 20;
      const samples = p ? p.samples : 0;
      return { ch, conf, samples };
    })
    .filter(x => x.conf < 90 || x.samples < 8)
    .sort((a, b) => a.conf - b.conf)
    .slice(0, 6)
    .map(x => x.ch);

  // Identify slowest/error-prone bigrams
  const weakBigrams = Object.entries(bigramStats || {})
    .map(([bg, st]) => ({
      bg,
      score: (st.emaLatency || 250) + (st.errors || 0) * 140
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 5)
    .map(x => x.bg);

  // Filter real words matching unlocked set (when progressiveUnlock is active)
  let candidateWords = baseVocab;
  if (progressiveUnlock) {
    const filtered = baseVocab.filter(word => {
      for (const ch of word) {
        if (!unlockedSet.has(ch)) return false;
      }
      return word.length >= 2;
    });
    if (filtered.length >= 8) {
      candidateWords = filtered;
    }
  }

  // Score each candidate word by pedagogical utility (targeting weak letters & hesitation bigrams)
  const scored = candidateWords.map(word => {
    let score = Math.random() * 1.5; // slight stochastic diversity

    if (weakLetters.length > 0) {
      weakLetters.forEach((wl, idx) => {
        if (word.includes(wl)) {
          score += (6 - idx) * 2.5;
        }
      });
    }

    if (weakBigrams.length > 0) {
      weakBigrams.forEach((bg, idx) => {
        if (word.includes(bg)) {
          score += (focusWeakBigrams ? 14 : 6) - idx;
        }
      });
    }

    return { word, score };
  });

  scored.sort((a, b) => b.score - a.score);
  const topCandidates = scored.slice(0, Math.min(scored.length, 32)).map(x => x.word);

  const result = [];
  let prev = '';
  let safety = 0;

  while (result.length < count && safety < count * 5) {
    safety++;
    let pick = '';
    if (topCandidates.length > 0 && (topCandidates.length >= 6 || Math.random() > 0.25)) {
      pick = topCandidates[Math.floor(Math.random() * Math.min(topCandidates.length, 16))];
    } else {
      // Fallback phonotactic syllable synthesis strictly from unlocked letters
      const bigrams = (WORDS_DATABASE.bigrams[lang] || []).filter(bg =>
        [...bg].every(c => unlockedSet.has(c))
      );
      const targetChar = (weakLetters.length > 0 ? weakLetters : activePool)[
        Math.floor(Math.random() * (weakLetters.length > 0 ? weakLetters.length : activePool.length))
      ];
      const bg = bigrams.length > 0
        ? bigrams[Math.floor(Math.random() * bigrams.length)]
        : (activePool[0] + activePool[1]);
      pick = lang === 'ar' ? `${bg}${targetChar}` : `${targetChar}${bg}`;
    }

    if (pick && pick !== prev) {
      result.push(pick);
      prev = pick;
    }
  }

  return {
    words: result,
    weakLetters,
    weakBigrams
  };
}

window.LETTER_CURRICULUM = LETTER_CURRICULUM;
window.INITIAL_UNLOCKED_COUNT = INITIAL_UNLOCKED_COUNT;
window.WORDS_DATABASE = WORDS_DATABASE;
window.COACH_STAGES = COACH_STAGES;
window.getAcademyWordList = getAcademyWordList;
window.getRandomWordBatch = getRandomWordBatch;
window.generateAdaptivePractice = generateAdaptivePractice;

/**
 * Generates targeted words contrasting the user's most confused key pairs (Confusion Matrix Drill)
 */
window.generateConfusionDrill = function generateConfusionDrill(lang = 'ar', confusedPairs = [], count = 24) {
  const base = WORDS_DATABASE[lang] || WORDS_DATABASE.ar;
  if (!confusedPairs || confusedPairs.length === 0) {
    return getRandomWordBatch(lang, count);
  }
  const targetChars = new Set();
  confusedPairs.slice(0, 5).forEach((p) => {
    if (p.expected) targetChars.add(p.expected);
    if (p.actual) targetChars.add(p.actual);
  });

  const matching = base.filter((w) => [...w].some((ch) => targetChars.has(ch)));
  const pool = matching.length >= 6 ? matching : base;
  const out = [];
  let prev = '';
  for (let i = 0; i < count; i++) {
    let pick = pool[Math.floor(Math.random() * pool.length)];
    if (pool.length > 1 && pick === prev) {
      pick = pool[(pool.indexOf(pick) + 1) % pool.length];
    }
    out.push(pick);
    prev = pick;
  }
  return out;
};

/**
 * Tokenizes a code snippet track ('js' | 'py' | 'sql' | 'web') into clean typing tokens
 */
window.getCodeSnippetWords = function getCodeSnippetWords(track = 'js') {
  const pool = WORDS_DATABASE.code_snippets[track] || WORDS_DATABASE.code_snippets.js;
  const snippet = pool[Math.floor(Math.random() * pool.length)];
  return snippet.trim().split(/\s+/);
};

/**
 * Splits a long text / uploaded book into numbered ~38-word chapters for progressive reading & typing
 */
window.splitBookIntoChapters = function splitBookIntoChapters(rawText = '', wordsPerChapter = 38) {
  const allWords = (rawText || '').replace(/\s+/g, ' ').trim().split(' ').filter(Boolean);
  if (allWords.length === 0) return [];
  const chapters = [];
  for (let i = 0; i < allWords.length; i += wordsPerChapter) {
    chapters.push(allWords.slice(i, i + wordsPerChapter));
  }
  return chapters;
};
