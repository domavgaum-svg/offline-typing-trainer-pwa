/**
 * Antigravity Typing Trainer - Master Application Controller (Integrated Pro Suite)
 * Features:
 *  - Modes: Daily Coach (4 stages), Time, Words, Quotes, Academy, Adaptive, Bigram Burst,
 *           Tashkeel, Developer Code (JS/Py/SQL/Web), Audio Dictation (TTS), Custom & Book Chapters
 *  - Ergonomics: Animated 10-Finger SVG Hands, Multi-Layout Arabic (101/102/Mac + Auto-Detect),
 *                Real PB Ghost Pacer, Blind Occlusion, Web Audio Switches + Metronome, Caret & Font customization
 *  - Analytics: Confusion Matrix + Drill, 10-Finger & Hand Balance, Session Replay Player,
 *               Historical Trend Chart, Full JSON Backup Export/Import, Command Palette (Ctrl+K), Offline PWA
 */

const I18N = {
  ar: {
    titlePrefix: 'كاتب النخبة',
    tagline: 'المدرب العلمي للطباعة باللمس باللغتين العربية والإنجليزية',
    dailyGoal: (mins, goal, streak) => `هدف اليوم: ${mins}/${goal} د${streak > 0 ? ` 🔥 ${streak}` : ''}`,
    lblToggleKb: 'اللوحة',
    lblHistory: 'السجل',
    diffLabels: { normal: 'عادي', strict: 'صارم', sudden_death: 'الموت المفاجئ' },
    modeCoach: 'المدرب اليومي',
    modeTime: 'الوقت',
    modeWords: 'الكلمات',
    modeQuote: 'اقتباسات',
    modeAcademy: 'الأكاديمية',
    modeAdaptive: 'تدريب ذكي',
    modeBurst: 'تراكيب سريعة',
    modeTashkeel: 'تشكيل',
    modeCode: 'برمجة',
    modeDictation: 'إملاء صوتي',
    modeCustom: 'نص / كتاب',
    lblTargetWpm: 'السرعة المستهدفة:',
    lblGhostPacer: (hasPb) => hasPb ? 'الشبح (رقمك القياسي PB)' : 'مؤشر الشبح (Goal)',
    lblBlindMode: 'تحدي عدم النظر',
    lblMetronome: 'مترونوم',
    lblAccuracyGuard: 'حارس الدقة (96%+)',
    soundOptions: {
      blue: 'سويتش كليكي (Blue)',
      thock: 'سويتش ثوك (Thock)',
      typewriter: 'آلة كاتبة (Typewriter)',
      silent: 'سويتش هادئ (Silent)',
      off: 'كتم الصوت'
    },
    themeOptions: {
      carbon: 'كربون داكن (Carbon)',
      cyberpunk: 'سايبربانك (Cyberpunk)',
      sepia: 'ورق كلاسيكي (Parchment)',
      emerald: 'زمردي (Emerald)',
      contrast: 'تباين عالٍ (Accessible)'
    },
    arLayoutOptions: {
      ar_101: 'عربي 101 (Win)',
      ar_102: 'عربي 102',
      ar_mac: 'عربي Mac'
    },
    caretOptions: {
      line: 'مؤشر خط |',
      block: 'مؤشر بلوك █',
      underline: 'مؤشر سفلي _'
    },
    fontOptions: {
      md: 'خط متوسط (M)',
      lg: 'خط كبير (L)',
      xl: 'خط ضخم (XL)'
    },
    histFilterOptions: {
      all: 'كل اللغات',
      ar: 'العربية (AR)',
      en: 'الإنجليزية (EN)'
    },
    aria: {
      dailyGoal: 'هدف التدريب اليومي',
      arLayout: 'تخطيط الكيبورد العربي',
      sound: 'صوت المفاتيح',
      theme: 'سمة التصميم',
      difficulty: 'مستوى الصرامة',
      toggleKb: 'إظهار أو إخفاء اللوحة',
      cmdPalette: 'لوحة الأوامر السريعة (Ctrl+K)',
      history: 'السجل والنسخ الاحتياطي',
      caretStyle: 'شكل المؤشر',
      fontSize: 'حجم الخط',
      targetWpm: 'السرعة المستهدفة',
      metronomeBpm: 'سرعة المترونوم',
      histFilter: 'تصفية اللغة',
      typingInput: 'حقل الكتابة'
    },
    lblLiveAcc: 'الدقة',
    timeLabel: 'الوقت',
    wordsLeftLabel: 'المتبقي',
    elapsedLabel: 'المنقضي',
    focusReminder: 'انقر هنا أو اضغط أي مفتاح للتركيز والبدء بالكتابة',
    restartHint: 'اضغط <span class="key-hint">Tab</span> ثم <span class="key-hint">Enter</span> لإعادة البدء | <span class="key-hint">Ctrl+K</span> لوحة الأوامر | <span class="key-hint">Esc</span> للإلغاء',
    tabArmed: 'تم تفعيل الاختصار — اضغط Enter الآن لإعادة الاختبار فوراً',
    accWarn: (acc) => `⚠️ الدقة الحالية ${acc}% — أبطئ قليلاً للبقاء فوق 96% وترسيخ الذاكرة العضلية`,
    layoutDetected: (name) => `⌨️ تم اكتشاف تخطيط لوحتك تلقائياً والتبديل إلى: ${name}`,
    dictationSpeakBtn: '🔊 نطق الجملة (Alt+R)',
    dictationMaskOn: '👁️ إخفاء النص (إملاء غيبي)',
    dictationMaskOff: '👁️ إظهار النص المساعد',
    dictationUnsupported: 'ميزة النطق الصوتي غير متوفرة في هذا المتصفح',
    dictationBanner: '🎧 استمع للجملة واكتبها بدقة (Alt+R لإعادة السماع)',
    bookChapterInfo: (cur, total, title) => `📖 ${title || 'الكتاب'}: الفصل ${cur} / ${total}`,
    bookPrev: '◀ السابق',
    bookNext: 'التالي ▶',
    bookEditBtn: '✍️ تغيير النص / رفع كتاب',
    resultsTitle: 'ملخص الأداء والتحليل الحركي',
    resPb: '🏆 رقم قياسي جديد!',
    resAccGood: 'أداء دقيق ممتاز — مساراتك الحركية تُبنى بشكل سليم.',
    resAccLow: 'الدقة أقل من 95% — تقليل السرعة قليلاً سيزيد سرعتك الصافية أسرع.',
    suddenDeathFail: '💥 توقف تحدي الموت المفاجئ عند أول خطأ! أعد المحاولة بتركيز هادئ.',
    coachCompleteMsg: '🎉 أحسنت! أكملت جميع مراحل المدرب اليومي الأربع بنجاح!',
    unlockedMsg: (ch) => `🎉 تم إتقان الحروف الحالية وفتح الحرف الجديد: ( ${ch} ) في التدريب الذكي!`,
    lblResWpm: 'السرعة الصافية (WPM)',
    subResWpm: 'كلمة بالدقيقة',
    lblResRaw: 'السرعة الخام (Raw)',
    subResRaw: 'شاملة كل الضربات',
    lblResAcc: 'نسبة الدقة (Accuracy)',
    subResAcc: 'الهدف العلمي 97%+',
    lblResConsistency: 'الاتزان والإيقاع',
    subResConsistency: 'ثبات التدفق الزمني',
    lblResKeystrokes: 'الضربات (صحيح / خطأ)',
    subResKeystrokes: 'تفصيل نقرات المفاتيح',
    lblResRecovery: 'تعافي ما بعد الخطأ',
    subResRecovery: 'متوسط التوقف بعد الخطأ',
    lblReplayTitle: 'إعادة عرض إيقاع كتابتك الفعلي:',
    btnWatchReplay: '▶️ تشغيل الإعادة',
    btnStopReplay: '⏹️ إيقاف الإعادة',
    lblWeakKeysTitle: 'الحروف الأضعف (خطأ / بطء):',
    lblWeakBigramsTitle: 'التراكيب المترددة (Chunking):',
    lblConfusionsTitle: 'مصفوفة الخلط الحركي (المتوقع ← المكتوب):',
    lblFingerStatsTitle: 'تحليل سرعة الأصابع وتوازن اليدين:',
    handBalance: (r, l) => `اليد اليمنى ${r}% | اليد اليسرى ${l}%`,
    lblMasteryTitle: 'خريطة إتقان الحروف (Keybr Confidence Map):',
    noWeakKeys: '🎉 دقة رائعة! لا توجد أخطاء متكررة.',
    noWeakBigrams: '⚡ إيقاع سلس بين التراكيب.',
    noConfusions: '✨ لا يوجد خلط متكرر بين الحروف.',
    btnRestart: '🔄 إعادة الاختبار (Tab + Enter)',
    btnNextCoachStage: (next, total) => `⏭️ الانتقال للمرحلة ${next}/${total}`,
    btnNextBookChapter: '📖 الفصل التالي من الكتاب',
    btnPracticeMissed: '🎯 تدريب الكلمات الخاطئة',
    btnTrainConfusions: '🧩 تدريب فك الخلط',
    btnTrainWeakBigrams: '⚡ تدريب التراكيب البطيئة',
    btnNextLevel: '⭐ المستوى التالي',
    kbHeader: 'لوحة التوجيه الذكية:',
    kbFingers: 'توزيع الأصابع',
    kbHeatmap: 'خريطة الإتقان الحرارية',
    kbHands: '🖐️ الأيدي التفاعلية',
    leftHand: 'اليسرى:',
    rightHand: 'اليمنى:',
    pinkyL: 'خنصر', ringL: 'بنصر', middleL: 'وسطى', indexL: 'سبابة',
    thumb: 'مسافة',
    indexR: 'سبابة', middleR: 'وسطى', ringR: 'بنصر', pinkyR: 'خنصر',
    fingerShort: {
      'l-pinky': 'خنصر ي', 'l-ring': 'بنصر ي', 'l-middle': 'وسطى ي', 'l-index': 'سبابة ي',
      'r-index': 'سبابة م', 'r-middle': 'وسطى م', 'r-ring': 'بنصر م', 'r-pinky': 'خنصر م'
    },
    heatMastered: 'متقن (80%+)', heatLearning: 'قيد التثبيت', heatWeak: 'يحتاج تدريب',
    footerNote: 'كاتب النخبة | مصمم وفق أبحاث اكتساب الذاكرة العضلية والتعلم الحركي الفعال.',
    linkPedagogy: 'الأساس العلمي للتدريب',
    footerShortcuts: 'اختصارات: Tab+Enter (إعادة)، Ctrl+K (الأوامر)، Esc (إلغاء)',
    customTitle: 'إدخال نص مخصص أو رفع كتاب',
    customDesc: 'الصق أي نص أو مقال، أو ارفع ملف كتاب (.txt / .md) لتقسيمه إلى فصول وحفظ تقدمك تلقائياً:',
    lblUploadBook: '📂 رفع ملف كتاب (.txt / .md)',
    bookLoadedMsg: (name, count) => `تم تحميل "${name}" (${count} فصل)`,
    customPlaceholder: 'الصق النص هنا...',
    customSubmit: 'بدء التدريب على النص',
    historyTitle: 'سجل الاختبارات، منحنى التطور والنسخ الاحتياطي',
    lblHistBest: 'أفضل سرعة',
    lblHistAvgWpm: 'متوسط السرعة',
    lblHistAvgAcc: 'متوسط الدقة',
    lblHistStreak: 'سلسلة الأيام',
    lblDailyGoalTitle: 'هدف الجلسات الموزعة اليومي (15 دقيقة)',
    btnExportBackup: '💾 تصدير JSON',
    lblImportBackup: '📥 استيراد JSON',
    importSuccess: 'تم استيراد النسخة الاحتياطية بنجاح!',
    importError: 'ملف النسخة الاحتياطية غير صالح.',
    btnClearHistory: 'مسح السجل',
    confirmClear: 'هل أنت متأكد من مسح جميع نتائج الاختبارات؟',
    emptyHistory: 'لا توجد اختبارات مسجلة بعد — أكمل اختباراً ليظهر تقدمك هنا.',
    thDate: 'التاريخ', thLang: 'اللغة', thMode: 'الوضع', thWpm: 'WPM', thAcc: 'الدقة', thCons: 'الاتزان',
    progUnlockOn: 'فتح تدريجي للحروف: مفعل',
    progUnlockOff: 'كل الحروف مفعلة',
    burstInfo: 'تدريب مكثف على أبطأ التراكيب الثنائية لديك لتعزيز الدمج الحركي (Chunking)',
    nextKeyCue: 'المفتاح القادم:',
    cmdPlaceholder: 'ابحث عن أمر، وضع، ثيم، أو أداة...',
    pedagogyTitle: 'الأساس العلمي لاكتساب سرعة الكتابة باللمس',
    pedagogyCards: [
      {
        title: '1. الدمج الحركي وفترات الضربات (IKI & Chunking)',
        body: 'يقيس المحرك الزمن الفاصل بين كل حرفين لعزل التراكيب البطيئة وتدريب اليد على تنفيذ المقاطع كوحدة حركية واحدة.'
      },
      {
        title: '2. مصفوفة الخلط والفتح التدريجي (Keybr + Confusion Matrix)',
        body: 'يرصد النظام الأزواج التي تخلط بينها باستمرار ويولّد تمارين تفريق مخصصة، مع فتح الحروف تدريجياً لتقليل الحمل المعرفي.'
      },
      {
        title: '3. قاعدة الدقة أولاً (97% Accuracy Floor)',
        body: 'الأخطاء المتكررة ترسخ مسارات عضلية خاطئة وتسبّب توقفاً معرفياً بعد الخطأ. التزم بدقة 96%+ أولاً، والسرعة ستتضاعف تلقائياً.'
      },
      {
        title: '4. الأيدي التفاعلية وتحدي عدم النظر',
        body: 'توضح الأيدي التفاعلية الإصبع الصحيح ومفتاح Shift المعاكس، بينما يخفي وضع عدم النظر اللوحة أثناء الكتابة لترسيخ الإحساس المكاني.'
      },
      {
        title: '5. سباق رقمك القياسي الفعلي (Real PB Ghost & Replay)',
        body: 'يسجل المحرك توقيت كل ضغطة في أفضل جلسة لك لتتسابق مع إيقاعك الحقيقي لحظة بلحظة وتشاهد إعادة حية لكتابتك.'
      },
      {
        title: '6. المدرب اليومي الموجه والتدريب الموزّع',
        body: 'جلسة علمية من 4 مراحل (إحماء ← فك الخلط ← التراكيب ← قياس السرعة) لمدة 15 دقيقة يومياً تضمن أفضل ترسيخ عصبي.'
      }
    ]
  },

  en: {
    titlePrefix: 'Antigravity',
    tagline: 'Scientific Touch-Typing Trainer for Arabic & English',
    dailyGoal: (mins, goal, streak) => `Today: ${mins}/${goal}m${streak > 0 ? ` 🔥 ${streak}d` : ''}`,
    lblToggleKb: 'Keyboard',
    lblHistory: 'History',
    diffLabels: { normal: 'Normal', strict: 'Strict', sudden_death: 'Sudden Death' },
    modeCoach: 'Daily Coach',
    modeTime: 'Time',
    modeWords: 'Words',
    modeQuote: 'Quotes',
    modeAcademy: 'Academy',
    modeAdaptive: 'Adaptive',
    modeBurst: 'Bigram Burst',
    modeTashkeel: 'Tashkeel',
    modeCode: 'Code',
    modeDictation: 'Dictation',
    modeCustom: 'Custom / Book',
    lblTargetWpm: 'Target WPM:',
    lblGhostPacer: (hasPb) => hasPb ? 'Ghost (Real PB)' : 'Ghost (Goal)',
    lblBlindMode: 'Blind Occlusion',
    lblMetronome: 'Metronome',
    lblAccuracyGuard: 'Accuracy Guard (96%+)',
    soundOptions: {
      blue: 'Clicky (Blue)',
      thock: 'Cream Thock',
      typewriter: 'Typewriter',
      silent: 'Silent',
      off: 'Sound Off'
    },
    themeOptions: {
      carbon: 'Carbon Dark',
      cyberpunk: 'Cyberpunk Neon',
      sepia: 'Parchment (Sepia)',
      emerald: 'Emerald Matrix',
      contrast: 'High Contrast (Accessible)'
    },
    arLayoutOptions: {
      ar_101: 'Arabic 101 (Win)',
      ar_102: 'Arabic 102',
      ar_mac: 'Arabic Mac'
    },
    caretOptions: {
      line: 'Caret: Line |',
      block: 'Caret: Block █',
      underline: 'Caret: Underline _'
    },
    fontOptions: {
      md: 'Font: Medium (M)',
      lg: 'Font: Large (L)',
      xl: 'Font: Extra Large (XL)'
    },
    histFilterOptions: {
      all: 'All Languages',
      ar: 'Arabic (AR)',
      en: 'English (EN)'
    },
    aria: {
      dailyGoal: 'Daily Practice Goal',
      arLayout: 'Arabic Keyboard Layout',
      sound: 'Key Switch Sound',
      theme: 'Visual Theme',
      difficulty: 'Difficulty Mode',
      toggleKb: 'Show or Hide Virtual Keyboard',
      cmdPalette: 'Quick Command Palette (Ctrl+K)',
      history: 'Session History & Backup',
      caretStyle: 'Caret Style',
      fontSize: 'Text Size',
      targetWpm: 'Target WPM',
      metronomeBpm: 'Metronome BPM',
      histFilter: 'Language Filter',
      typingInput: 'Typing Input'
    },
    lblLiveAcc: 'ACCURACY',
    timeLabel: 'TIME',
    wordsLeftLabel: 'LEFT',
    elapsedLabel: 'ELAPSED',
    focusReminder: 'Click here or press any key to focus and start typing',
    restartHint: 'Press <span class="key-hint">Tab</span>+<span class="key-hint">Enter</span> to restart | <span class="key-hint">Ctrl+K</span> Commands | <span class="key-hint">Esc</span> reset',
    tabArmed: 'Restart armed — press Enter now to restart test',
    accWarn: (acc) => `⚠️ Accuracy ${acc}% — slow slightly to stay above 96% and encode clean muscle memory`,
    layoutDetected: (name) => `⌨️ Auto-detected keyboard layout: ${name}`,
    dictationSpeakBtn: '🔊 Speak Sentence (Alt+R)',
    dictationMaskOn: '👁️ Mask Text (Blind Audio)',
    dictationMaskOff: '👁️ Show Prompt Text',
    dictationUnsupported: 'Speech Synthesis is not supported in this browser',
    dictationBanner: '🎧 Listen carefully and type what you hear (Alt+R to replay)',
    bookChapterInfo: (cur, total, title) => `📖 ${title || 'Book'}: Chapter ${cur} / ${total}`,
    bookPrev: '◀ Prev',
    bookNext: 'Next ▶',
    bookEditBtn: '✍️ Edit Text / Load Book',
    resultsTitle: 'Performance & Motor Diagnostics',
    resPb: '🏆 New Personal Best!',
    resAccGood: 'Clean precision — strong procedural pathways built.',
    resAccLow: 'Accuracy below 95% — pacing slightly slower will boost net WPM faster.',
    suddenDeathFail: '💥 Sudden Death ended on the first mistake! Stay calm and retry.',
    coachCompleteMsg: '🎉 Awesome work! You completed all 4 Daily Coach stages!',
    unlockedMsg: (ch) => `🎉 Mastery milestone reached! Unlocked new letter: ( ${ch} ) in Adaptive mode.`,
    lblResWpm: 'Net Speed (WPM)',
    subResWpm: 'Words per minute',
    lblResRaw: 'Raw Speed (Raw)',
    subResRaw: 'All keystrokes included',
    lblResAcc: 'Accuracy',
    subResAcc: 'Scientific floor: 97%+',
    lblResConsistency: 'Rhythm Consistency',
    subResConsistency: 'Temporal stability',
    lblResKeystrokes: 'Keystrokes (OK / Err)',
    subResKeystrokes: 'Character breakdown',
    lblResRecovery: 'Post-Error Recovery',
    subResRecovery: 'Avg pause after typo',
    lblReplayTitle: 'Live Session Keystroke Replay:',
    btnWatchReplay: '▶️ Watch Replay',
    btnStopReplay: '⏹️ Stop Replay',
    lblWeakKeysTitle: 'Weak Keys (Errors / Latency):',
    lblWeakBigramsTitle: 'Hesitation Bigrams (Chunking):',
    lblConfusionsTitle: 'Confusion Matrix (Expected → Typed):',
    lblFingerStatsTitle: '10-Finger Speed & Hand Balance:',
    handBalance: (r, l) => `Right Hand ${r}% | Left Hand ${l}%`,
    lblMasteryTitle: 'Letter Mastery Map (Keybr Confidence):',
    noWeakKeys: '🎉 Exceptional accuracy — no recurring error keys.',
    noWeakBigrams: '⚡ Smooth motor chunking across transitions.',
    noConfusions: '✨ Zero recurring character confusions.',
    btnRestart: '🔄 Restart (Tab + Enter)',
    btnNextCoachStage: (next, total) => `⏭️ Start Stage ${next}/${total}`,
    btnNextBookChapter: '📖 Next Book Chapter',
    btnPracticeMissed: '🎯 Practice Missed Words',
    btnTrainConfusions: '🧩 Confusion Drill',
    btnTrainWeakBigrams: '⚡ Drill Slow Bigrams',
    btnNextLevel: '⭐ Next Level',
    kbHeader: 'Smart Guide:',
    kbFingers: 'Finger Zones',
    kbHeatmap: 'Mastery Heatmap',
    kbHands: '🖐️ Interactive Hands',
    leftHand: 'Left:',
    rightHand: 'Right:',
    pinkyL: 'Pinky', ringL: 'Ring', middleL: 'Middle', indexL: 'Index',
    thumb: 'Space',
    indexR: 'Index', middleR: 'Middle', ringR: 'Ring', pinkyR: 'Pinky',
    fingerShort: {
      'l-pinky': 'L-Pinky', 'l-ring': 'L-Ring', 'l-middle': 'L-Mid', 'l-index': 'L-Idx',
      'r-index': 'R-Idx', 'r-middle': 'R-Mid', 'r-ring': 'R-Ring', 'r-pinky': 'R-Pinky'
    },
    heatMastered: 'Mastered (80%+)', heatLearning: 'Consolidating', heatWeak: 'Needs Drill',
    footerNote: 'Antigravity Type | Engineered around motor learning, IKI chunking & deliberate practice research.',
    linkPedagogy: 'Scientific Method',
    footerShortcuts: 'Shortcuts: Tab+Enter (Restart), Ctrl+K (Commands), Esc (Reset)',
    customTitle: 'Custom Text & Book Mode',
    customDesc: 'Paste any text, or upload a (.txt / .md) book file to split into chapters with saved progress:',
    lblUploadBook: '📂 Upload Book File (.txt / .md)',
    bookLoadedMsg: (name, count) => `Loaded "${name}" (${count} chapters)`,
    customPlaceholder: 'Paste your custom text here...',
    customSubmit: 'Start Practice',
    historyTitle: 'Session History, Trend & Backup',
    lblHistBest: 'Best WPM',
    lblHistAvgWpm: 'Avg WPM',
    lblHistAvgAcc: 'Avg Accuracy',
    lblHistStreak: 'Day Streak',
    lblDailyGoalTitle: 'Daily Spaced-Practice Goal (15 min)',
    btnExportBackup: '💾 Export JSON',
    lblImportBackup: '📥 Import JSON',
    importSuccess: 'Backup imported successfully!',
    importError: 'Invalid backup JSON file.',
    btnClearHistory: 'Clear History',
    confirmClear: 'Clear all saved test history?',
    emptyHistory: 'No recorded tests yet — complete a session to track progress.',
    thDate: 'Date', thLang: 'Lang', thMode: 'Mode', thWpm: 'WPM', thAcc: 'Acc', thCons: 'Rhythm',
    progUnlockOn: 'Progressive Unlock: ON',
    progUnlockOff: 'All Letters Unlocked',
    burstInfo: 'Targeted velocity bursts on your slowest motor bigrams to build chunking fluency',
    nextKeyCue: 'Next Key:',
    cmdPlaceholder: 'Type a command, mode, theme, or tool...',
    pedagogyTitle: 'The Motor Science Behind Effective Touch Typing',
    pedagogyCards: [
      {
        title: '1. Inter-Keystroke Intervals & Motor Chunking',
        body: 'Measuring transition times (IKI) isolates hesitation bigrams where hierarchical motor chunking stalls, allowing targeted bigram bursts to automate multi-key sequences.'
      },
      {
        title: '2. Confusion Matrix & Progressive Unlocking',
        body: 'Tracks exact mistyped character pairs (Expected → Typed) for contrastive drills while gating new keys behind 78% EMA confidence.'
      },
      {
        title: '3. The 97% Accuracy Floor',
        body: 'Errors trigger cognitive halts (Post-Error Recovery delay) and reinforce wrong motor maps. Maintaining 96–98% accuracy produces faster long-term WPM gains.'
      },
      {
        title: '4. Interactive Hands & Blind Occlusion',
        body: '10-finger SVG hands cue exact finger + opposite-hand Shift placement, while Blind Occlusion dims the keyboard during typing to build proprioception.'
      },
      {
        title: '5. Real PB Ghost Pacer & Live Replay',
        body: 'Race against your actual recorded Personal Best keystroke timeline rather than a flat line, and watch an exact replay of your typing rhythm.'
      },
      {
        title: '6. Guided 4-Stage Daily Coach',
        body: 'Structured 4-stage workout (Warmup → Confusion Isolation → Bigram Burst → 30s Benchmark) designed for 15-minute daily spaced consolidation.'
      }
    ]
  }
};

document.addEventListener('DOMContentLoaded', () => {
  // Register Offline PWA Service Worker on http/https
  if ('serviceWorker' in navigator && (location.protocol === 'http:' || location.protocol === 'https:')) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }

  const analytics = window.analyticsManager;
  const savedSettings = analytics.getSettings();

  const state = {
    lang: savedSettings.lang || 'ar',
    arLayout: savedSettings.arLayout || 'ar_101',
    mode: savedSettings.mode || 'time',
    subConfig: savedSettings.subConfig || 30,
    codeTrack: savedSettings.codeTrack || 'js',
    coachStage: savedSettings.coachStage || 1,
    dictationMasked: !!savedSettings.dictationMasked,
    academyLevel: savedSettings.academyLevel || 1,
    soundType: savedSettings.soundType || 'blue',
    theme: savedSettings.theme || 'carbon',
    caretStyle: savedSettings.caretStyle || 'line',
    fontSize: savedSettings.fontSize || 'md',
    showKeyboard: savedSettings.showKeyboard !== undefined ? savedSettings.showKeyboard : true,
    showHands: savedSettings.showHands !== undefined ? savedSettings.showHands : true,
    keyboardView: savedSettings.keyboardView || 'fingers',
    difficulty: savedSettings.difficulty || (savedSettings.strictMode ? 'strict' : 'normal'),
    accuracyGuard: savedSettings.accuracyGuard !== undefined ? savedSettings.accuracyGuard : true,
    targetWpm: savedSettings.targetWpm || 45,
    ghostPacer: !!savedSettings.ghostPacer,
    blindMode: !!savedSettings.blindMode,
    metronomeEnabled: !!savedSettings.metronomeEnabled,
    metronomeBpm: savedSettings.metronomeBpm || 200,
    progressiveUnlock: savedSettings.progressiveUnlock !== undefined ? savedSettings.progressiveUnlock : true,
    customText: savedSettings.customText || ''
  };

  function persistSettings() {
    analytics.saveSettings(state);
  }

  const engine = new TypingEngine();
  const keyboard = new VirtualKeyboard('keyboardContainer', 'handsContainer');

  // Core DOM refs
  const wordsContainer = document.getElementById('wordsContainer');
  const caret = document.getElementById('caret');
  const ghostCaret = document.getElementById('ghostCaret');
  const typingWrapper = document.getElementById('typingWrapper');
  const hiddenInput = document.getElementById('hiddenInput');
  const handsContainer = document.getElementById('handsContainer');

  const liveWpm = document.getElementById('liveWpm');
  const liveAcc = document.getElementById('liveAcc');
  const liveTime = document.getElementById('liveTime');
  const liveTimeLabel = document.getElementById('liveTimeLabel');
  const quoteAuthorBanner = document.getElementById('quoteAuthorBanner');
  const accuracyGuardPill = document.getElementById('accuracyGuardPill');
  const layoutDetectBanner = document.getElementById('layoutDetectBanner');
  const fingerCueStrip = document.getElementById('fingerCueStrip');
  const tabEnterToast = document.getElementById('tabEnterToast');

  const testSection = document.getElementById('testSection');
  const resultsSection = document.getElementById('resultsSection');
  const academyBar = document.getElementById('academyBar');
  const coachBar = document.getElementById('coachBar');
  const keyboardSection = document.getElementById('keyboardSection');

  // Results DOM
  const resWpm = document.getElementById('resWpm');
  const resRaw = document.getElementById('resRaw');
  const resAcc = document.getElementById('resAcc');
  const resConsistency = document.getElementById('resConsistency');
  const resKeystrokes = document.getElementById('resKeystrokes');
  const resRecovery = document.getElementById('resRecovery');
  const resPersonalBestBadge = document.getElementById('resPersonalBestBadge');
  const resModeBadge = document.getElementById('resModeBadge');
  const resAccuracyBanner = document.getElementById('resAccuracyBanner');
  const resUnlockBanner = document.getElementById('resUnlockBanner');
  const weakKeysContainer = document.getElementById('weakKeysList');
  const weakBigramsContainer = document.getElementById('weakBigramsList');
  const confusionPairsContainer = document.getElementById('confusionPairsList');
  const fingerStatsGrid = document.getElementById('fingerStatsGrid');
  const handBalanceLabel = document.getElementById('handBalanceLabel');
  const masteryGrid = document.getElementById('masteryGrid');
  const wpmChartCanvas = document.getElementById('wpmChart');

  const btnRestart = document.getElementById('btnRestart');
  const btnNextCoachStage = document.getElementById('btnNextCoachStage');
  const btnNextBookChapter = document.getElementById('btnNextBookChapter');
  const btnPracticeMissed = document.getElementById('btnPracticeMissed');
  const btnTrainConfusions = document.getElementById('btnTrainConfusions');
  const btnTrainWeakBigrams = document.getElementById('btnTrainWeakBigrams');
  const btnNextLevel = document.getElementById('btnNextLevel');

  // Replay DOM
  const btnWatchReplay = document.getElementById('btnWatchReplay');
  const btnReplaySpeed = document.getElementById('btnReplaySpeed');
  const replayViewer = document.getElementById('replayViewer');

  // Controls
  const btnLangAr = document.getElementById('btnLangAr');
  const btnLangEn = document.getElementById('btnLangEn');
  const arLayoutSelector = document.getElementById('arLayoutSelector');
  const soundSelector = document.getElementById('soundSelector');
  const themeSelector = document.getElementById('themeSelector');
  const caretStyleSelect = document.getElementById('caretStyleSelect');
  const fontSizeSelect = document.getElementById('fontSizeSelect');
  const btnDifficulty = document.getElementById('btnDifficulty');
  const btnToggleKeyboard = document.getElementById('btnToggleKeyboard');
  const btnToggleHands = document.getElementById('btnToggleHands');
  const btnBlindMode = document.getElementById('btnBlindMode');
  const btnGhostPacer = document.getElementById('btnGhostPacer');
  const targetWpmSelect = document.getElementById('targetWpmSelect');
  const btnMetronome = document.getElementById('btnMetronome');
  const metronomeBpmSelect = document.getElementById('metronomeBpmSelect');
  const btnAccuracyGuard = document.getElementById('btnAccuracyGuard');
  const btnKbViewFingers = document.getElementById('btnKbViewFingers');
  const btnKbViewHeatmap = document.getElementById('btnKbViewHeatmap');
  const fingerLegend = document.getElementById('fingerLegend');
  const heatmapLegend = document.getElementById('heatmapLegend');

  // Modals
  const customTextModal = document.getElementById('customTextModal');
  const historyModal = document.getElementById('historyModal');
  const pedagogyModal = document.getElementById('pedagogyModal');
  const cmdPaletteModal = document.getElementById('cmdPaletteModal');
  const cmdSearchInput = document.getElementById('cmdSearchInput');
  const cmdList = document.getElementById('cmdList');
  const customPresets = document.getElementById('customPresets');
  const customTextInput = document.getElementById('customTextInput');
  const bookFileInput = document.getElementById('bookFileInput');
  const bookStatusLabel = document.getElementById('bookStatusLabel');

  let tabArmed = false;
  let tabTimer = null;
  let isComposing = false;
  let lastSessionSummary = null;
  let lastKeyDownCode = '';
  let currentDictationSentence = '';
  let replayTimers = [];
  let isReplaying = false;
  let replaySpeed = 1;
  let cmdSelectedIndex = 0;
  let filteredCommands = [];

  // Apply persisted preferences
  document.documentElement.setAttribute('data-theme', state.theme);
  themeSelector.value = state.theme;
  soundSelector.value = state.soundType;
  arLayoutSelector.value = state.arLayout;
  keyboard.arLayoutVariant = state.arLayout;
  caretStyleSelect.value = state.caretStyle;
  caret.dataset.caretStyle = state.caretStyle;
  fontSizeSelect.value = state.fontSize;
  wordsContainer.dataset.size = state.fontSize;

  window.soundEngine.setSoundType(state.soundType);
  targetWpmSelect.value = String(state.targetWpm);
  metronomeBpmSelect.value = String(state.metronomeBpm);
  window.soundEngine.setMetronome(state.metronomeEnabled, state.metronomeBpm);

  btnBlindMode.classList.toggle('active', state.blindMode);
  btnGhostPacer.classList.toggle('active', state.ghostPacer);
  btnMetronome.classList.toggle('active', state.metronomeEnabled);
  btnAccuracyGuard.classList.toggle('active', state.accuracyGuard);
  btnToggleKeyboard.classList.toggle('active', state.showKeyboard);
  btnToggleHands.classList.toggle('active', state.showHands);
  keyboardSection.classList.toggle('hidden', !state.showKeyboard);
  handsContainer.classList.toggle('hidden', !state.showHands);
  document.body.classList.toggle('blind-active', state.blindMode);

  engine.init(wordsContainer, caret, ghostCaret);

  // -------------------------------------------------------------
  // Speech Synthesis Helper (Offline Browser Dictation)
  // -------------------------------------------------------------
  function speakDictation(text) {
    if (!('speechSynthesis' in window) || !text) return false;
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = state.lang === 'ar' ? 'ar-SA' : 'en-US';
      utter.rate = 0.92;
      const voices = window.speechSynthesis.getVoices ? window.speechSynthesis.getVoices() : [];
      const langPrefix = state.lang === 'ar' ? 'ar' : 'en';
      const match = voices.find(v => v.lang && v.lang.toLowerCase().startsWith(langPrefix));
      if (match) utter.voice = match;
      window.speechSynthesis.speak(utter);
      return true;
    } catch {
      return false;
    }
  }

  function stopSpeech() {
    if ('speechSynthesis' in window) {
      try { window.speechSynthesis.cancel(); } catch {}
    }
  }

  // -------------------------------------------------------------
  // Localization (Full AR / EN including aria-labels & titles)
  // -------------------------------------------------------------
  function syncDifficultyUI() {
    const t = I18N[state.lang] || I18N.ar;
    document.getElementById('lblDifficulty').textContent = t.diffLabels[state.difficulty] || t.diffLabels.normal;
    btnDifficulty.classList.toggle('active', state.difficulty === 'strict');
    btnDifficulty.classList.toggle('danger-active', state.difficulty === 'sudden_death');
    engine.difficulty = state.difficulty;
    engine.strictMode = state.difficulty === 'strict';
  }

  function updateGhostButtonLabel() {
    const t = I18N[state.lang] || I18N.ar;
    const hasPb = !!analytics.getPbGhostTimeline(state.lang, state.mode);
    document.getElementById('lblGhostPacer').textContent = t.lblGhostPacer(hasPb);
  }

  function applyLocalization() {
    const t = I18N[state.lang] || I18N.ar;
    const dir = state.lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = state.lang;
    document.documentElement.setAttribute('dir', dir);
    document.body.setAttribute('dir', dir);

    // Localize all <select> options
    Array.from(soundSelector.options).forEach(opt => {
      if (t.soundOptions[opt.value]) opt.textContent = t.soundOptions[opt.value];
    });
    Array.from(themeSelector.options).forEach(opt => {
      if (t.themeOptions[opt.value]) opt.textContent = t.themeOptions[opt.value];
    });
    Array.from(arLayoutSelector.options).forEach(opt => {
      if (t.arLayoutOptions[opt.value]) opt.textContent = t.arLayoutOptions[opt.value];
    });
    Array.from(caretStyleSelect.options).forEach(opt => {
      if (t.caretOptions[opt.value]) opt.textContent = t.caretOptions[opt.value];
    });
    Array.from(fontSizeSelect.options).forEach(opt => {
      if (t.fontOptions[opt.value]) opt.textContent = t.fontOptions[opt.value];
    });
    const histFilterEl = document.getElementById('histFilterLang');
    Array.from(histFilterEl.options).forEach(opt => {
      if (t.histFilterOptions[opt.value]) opt.textContent = t.histFilterOptions[opt.value];
    });

    // Localize aria-labels & titles
    document.getElementById('dailyGoalBadge').title = t.aria.dailyGoal;
    arLayoutSelector.setAttribute('aria-label', t.aria.arLayout);
    arLayoutSelector.title = t.aria.arLayout;
    soundSelector.setAttribute('aria-label', t.aria.sound);
    soundSelector.title = t.aria.sound;
    themeSelector.setAttribute('aria-label', t.aria.theme);
    themeSelector.title = t.aria.theme;
    btnDifficulty.title = t.aria.difficulty;
    btnToggleKeyboard.title = t.aria.toggleKb;
    document.getElementById('btnOpenCmdPalette').title = t.aria.cmdPalette;
    document.getElementById('btnOpenHistory').title = t.aria.history;
    caretStyleSelect.setAttribute('aria-label', t.aria.caretStyle);
    caretStyleSelect.title = t.aria.caretStyle;
    fontSizeSelect.setAttribute('aria-label', t.aria.fontSize);
    fontSizeSelect.title = t.aria.fontSize;
    targetWpmSelect.setAttribute('aria-label', t.aria.targetWpm);
    metronomeBpmSelect.setAttribute('aria-label', t.aria.metronomeBpm);
    histFilterEl.setAttribute('aria-label', t.aria.histFilter);
    hiddenInput.setAttribute('aria-label', t.aria.typingInput);

    // Show Arabic layout selector & Tashkeel only in Arabic
    arLayoutSelector.style.display = state.lang === 'ar' ? 'inline-flex' : 'none';
    const tashkeelBtn = document.querySelector('[data-mode="tashkeel"]');
    if (tashkeelBtn) {
      tashkeelBtn.style.display = state.lang === 'ar' ? 'inline-flex' : 'none';
    }

    document.getElementById('logoTitle').innerHTML = `${t.titlePrefix} <span>Type</span>`;
    document.getElementById('logoTagline').textContent = t.tagline;
    document.getElementById('lblToggleKb').textContent = t.lblToggleKb;
    document.getElementById('lblHistory').textContent = t.lblHistory;
    syncDifficultyUI();

    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (typeof t[key] === 'string') el.textContent = t[key];
    });

    document.getElementById('lblTargetWpm').textContent = t.lblTargetWpm;
    updateGhostButtonLabel();
    document.getElementById('lblBlindMode').textContent = t.lblBlindMode;
    document.getElementById('lblMetronome').textContent = t.lblMetronome;
    document.getElementById('lblAccuracyGuard').textContent = t.lblAccuracyGuard;
    document.getElementById('lblLiveAcc').textContent = t.lblLiveAcc;
    document.getElementById('focusReminder').textContent = t.focusReminder;
    document.getElementById('restartHint').innerHTML = t.restartHint;

    document.getElementById('resultsTitle').textContent = t.resultsTitle;
    document.getElementById('resPersonalBestBadge').textContent = t.resPb;
    document.getElementById('lblResWpm').textContent = t.lblResWpm;
    document.getElementById('subResWpm').textContent = t.subResWpm;
    document.getElementById('lblResRaw').textContent = t.lblResRaw;
    document.getElementById('subResRaw').textContent = t.subResRaw;
    document.getElementById('lblResAcc').textContent = t.lblResAcc;
    document.getElementById('subResAcc').textContent = t.subResAcc;
    document.getElementById('lblResConsistency').textContent = t.lblResConsistency;
    document.getElementById('subResConsistency').textContent = t.subResConsistency;
    document.getElementById('lblResKeystrokes').textContent = t.lblResKeystrokes;
    document.getElementById('subResKeystrokes').textContent = t.subResKeystrokes;
    document.getElementById('lblResRecovery').textContent = t.lblResRecovery;
    document.getElementById('subResRecovery').textContent = t.subResRecovery;
    document.getElementById('lblReplayTitle').textContent = t.lblReplayTitle;
    if (!isReplaying) btnWatchReplay.textContent = t.btnWatchReplay;
    document.getElementById('lblWeakKeysTitle').textContent = t.lblWeakKeysTitle;
    document.getElementById('lblWeakBigramsTitle').textContent = t.lblWeakBigramsTitle;
    document.getElementById('lblConfusionsTitle').textContent = t.lblConfusionsTitle;
    document.getElementById('lblFingerStatsTitle').textContent = t.lblFingerStatsTitle;
    document.getElementById('lblMasteryTitle').textContent = t.lblMasteryTitle;

    btnRestart.textContent = t.btnRestart;
    btnNextBookChapter.textContent = t.btnNextBookChapter;
    btnPracticeMissed.textContent = t.btnPracticeMissed;
    btnTrainConfusions.textContent = t.btnTrainConfusions;
    btnTrainWeakBigrams.textContent = t.btnTrainWeakBigrams;
    btnNextLevel.textContent = t.btnNextLevel;

    document.getElementById('keyboardHeaderTitle').textContent = t.kbHeader;
    btnKbViewFingers.textContent = t.kbFingers;
    btnKbViewHeatmap.textContent = t.kbHeatmap;
    btnToggleHands.textContent = t.kbHands;

    document.getElementById('footerNote').textContent = t.footerNote;
    document.getElementById('linkPedagogy').textContent = t.linkPedagogy;
    document.getElementById('footerShortcuts').textContent = t.footerShortcuts;

    document.getElementById('customModalTitle').textContent = t.customTitle;
    document.getElementById('customModalDesc').textContent = t.customDesc;
    document.getElementById('lblUploadBook').textContent = t.lblUploadBook;
    customTextInput.placeholder = t.customPlaceholder;
    document.getElementById('btnCustomTextSubmit').textContent = t.customSubmit;

    document.getElementById('historyModalTitle').textContent = t.historyTitle;
    document.getElementById('lblHistBest').textContent = t.lblHistBest;
    document.getElementById('lblHistAvgWpm').textContent = t.lblHistAvgWpm;
    document.getElementById('lblHistAvgAcc').textContent = t.lblHistAvgAcc;
    document.getElementById('lblHistStreak').textContent = t.lblHistStreak;
    document.getElementById('lblDailyGoalTitle').textContent = t.lblDailyGoalTitle;
    document.getElementById('btnExportBackup').textContent = t.btnExportBackup;
    document.getElementById('lblImportBackup').textContent = t.lblImportBackup;
    document.getElementById('btnClearHistory').textContent = t.btnClearHistory;
    document.getElementById('thDate').textContent = t.thDate;
    document.getElementById('thLang').textContent = t.thLang;
    document.getElementById('thMode').textContent = t.thMode;
    document.getElementById('thWpm').textContent = t.thWpm;
    document.getElementById('thAcc').textContent = t.thAcc;
    document.getElementById('thCons').textContent = t.thCons;

    cmdSearchInput.placeholder = t.cmdPlaceholder;
    document.getElementById('pedagogyModalTitle').textContent = t.pedagogyTitle;

    renderPedagogyCards();
    renderCustomPresets();
    renderCoachStagesBar();
    updateDailyGoalBadge();
  }

  function updateDailyGoalBadge() {
    const t = I18N[state.lang] || I18N.ar;
    const daily = analytics.getDailyStats();
    const secs = daily.todaySeconds || 0;
    const mins = secs > 0 && secs < 60 ? '<1' : Math.floor(secs / 60);
    const goalMins = Math.round((daily.goalSeconds || 900) / 60);
    document.getElementById('dailyGoalText').textContent = t.dailyGoal(mins, goalMins, daily.streakDays || 0);
  }

  function renderPedagogyCards() {
    const t = I18N[state.lang] || I18N.ar;
    const container = document.getElementById('pedagogyContent');
    container.innerHTML = '';
    t.pedagogyCards.forEach(c => {
      const div = document.createElement('div');
      div.className = 'pedagogy-card';
      div.innerHTML = `<h4>${c.title}</h4><p>${c.body}</p>`;
      container.appendChild(div);
    });
  }

  function renderCustomPresets() {
    const presets = WORDS_DATABASE.custom_presets[state.lang] || [];
    customPresets.innerHTML = '';
    presets.forEach(p => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'sub-pill';
      btn.textContent = p.label;
      btn.addEventListener('click', () => {
        customTextInput.value = p.text;
      });
      customPresets.appendChild(btn);
    });
  }

  function renderCoachStagesBar() {
    const container = document.getElementById('coachStages');
    if (!container) return;
    container.innerHTML = '';
    const stages = window.COACH_STAGES || [];
    const active = stages.find(s => s.step === state.coachStage) || stages[0];
    if (active) {
      document.getElementById('coachTitle').textContent = state.lang === 'ar' ? active.arTitle : active.enTitle;
      document.getElementById('coachDesc').textContent = state.lang === 'ar' ? active.arDesc : active.enDesc;
    }
    stages.forEach(st => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `level-btn ${state.coachStage === st.step ? 'active' : ''}`;
      btn.textContent = state.lang === 'ar' ? st.arTitle : st.enTitle;
      btn.addEventListener('click', () => {
        state.coachStage = st.step;
        persistSettings();
        renderCoachStagesBar();
        startNewTest();
      });
      container.appendChild(btn);
    });
  }

  // -------------------------------------------------------------
  // Word Generation & Test Lifecycle
  // -------------------------------------------------------------
  function generateWordList() {
    const t = I18N[state.lang] || I18N.ar;
    quoteAuthorBanner.style.display = 'none';
    wordsContainer.classList.remove('force-ltr', 'dictation-masked');
    currentDictationSentence = '';

    // Ensure keyboard matches active mode (Code mode uses EN QWERTY symbols)
    const desiredKbLang = state.mode === 'code' ? 'en' : state.lang;
    if (keyboard.currentLang !== desiredKbLang) {
      keyboard.render(desiredKbLang);
    }

    let wordList = [];

    if (state.mode === 'coach') {
      const stages = window.COACH_STAGES || [];
      const stage = stages.find(s => s.step === state.coachStage) || stages[0];
      renderCoachStagesBar();
      if (stage.id === 'warmup') {
        engine.mode = 'words';
        wordList = getRandomWordBatch(state.lang, stage.count || 18);
        liveTimeLabel.textContent = t.wordsLeftLabel;
      } else if (stage.id === 'confusion') {
        engine.mode = 'words';
        const topConf = analytics.getTopConfusions(state.lang);
        if (topConf.length > 0) {
          wordList = window.generateConfusionDrill(state.lang, topConf, stage.count || 22);
        } else {
          const lp = analytics.getLanguageProfile(state.lang);
          wordList = generateAdaptivePractice({
            lang: state.lang,
            letterProfiles: lp.letters,
            bigramStats: lp.bigrams,
            unlockedLetters: analytics.getUnlockedLetters(state.lang),
            progressiveUnlock: state.progressiveUnlock,
            count: stage.count || 22
          }).words;
        }
        liveTimeLabel.textContent = t.wordsLeftLabel;
      } else if (stage.id === 'burst') {
        engine.mode = 'words';
        const lp = analytics.getLanguageProfile(state.lang);
        wordList = generateAdaptivePractice({
          lang: state.lang,
          letterProfiles: lp.letters,
          bigramStats: lp.bigrams,
          unlockedLetters: analytics.getUnlockedLetters(state.lang),
          progressiveUnlock: false,
          focusWeakBigrams: true,
          count: stage.count || 20
        }).words;
        liveTimeLabel.textContent = t.wordsLeftLabel;
      } else {
        engine.mode = 'time';
        engine.timeLimit = stage.timeSec || 30;
        wordList = getRandomWordBatch(state.lang, 90);
        liveTimeLabel.textContent = t.timeLabel;
      }
      return wordList;
    }

    if (state.mode === 'time') {
      const secs = [15, 30, 60, 120].includes(Number(state.subConfig)) ? Number(state.subConfig) : 30;
      state.subConfig = secs;
      engine.timeLimit = secs;
      wordList = getRandomWordBatch(state.lang, 100);
      liveTimeLabel.textContent = t.timeLabel;
    } else if (state.mode === 'words') {
      const count = [10, 25, 50, 100].includes(Number(state.subConfig)) ? Number(state.subConfig) : 25;
      state.subConfig = count;
      wordList = getRandomWordBatch(state.lang, count);
      liveTimeLabel.textContent = t.wordsLeftLabel;
    } else if (state.mode === 'quote') {
      const quotePool = WORDS_DATABASE.quotes[state.lang] || WORDS_DATABASE.quotes.ar;
      const selected = quotePool[Math.floor(Math.random() * quotePool.length)];
      wordList = selected.quote.trim().split(/\s+/);
      quoteAuthorBanner.textContent = `— ${selected.author}`;
      quoteAuthorBanner.style.display = 'inline-block';
      liveTimeLabel.textContent = t.elapsedLabel;
    } else if (state.mode === 'academy') {
      const academyData = state.lang === 'ar' ? WORDS_DATABASE.academy_ar : WORDS_DATABASE.academy_en;
      const levelData = academyData.find(l => l.level === state.academyLevel) || academyData[0];
      const prefix = state.lang === 'ar' ? 'المستوى' : 'Level';
      document.getElementById('academyTitle').textContent = `${prefix} ${levelData.level}: ${levelData.title}`;
      document.getElementById('academyDesc').textContent = levelData.desc;
      wordList = getAcademyWordList(levelData, 28);
      liveTimeLabel.textContent = t.wordsLeftLabel;
    } else if (state.mode === 'adaptive' || state.mode === 'burst') {
      const langProfile = analytics.getLanguageProfile(state.lang);
      const unlocked = analytics.getUnlockedLetters(state.lang);
      const generated = generateAdaptivePractice({
        lang: state.lang,
        letterProfiles: langProfile.letters,
        bigramStats: langProfile.bigrams,
        unlockedLetters: unlocked,
        progressiveUnlock: state.mode === 'adaptive' ? state.progressiveUnlock : false,
        focusWeakBigrams: state.mode === 'burst',
        count: 26
      });
      wordList = generated.words;
      liveTimeLabel.textContent = t.wordsLeftLabel;
    } else if (state.mode === 'tashkeel') {
      const pool = WORDS_DATABASE.tashkeel_phrases;
      const phrase = pool[Math.floor(Math.random() * pool.length)];
      wordList = phrase.trim().split(/\s+/);
      liveTimeLabel.textContent = t.wordsLeftLabel;
    } else if (state.mode === 'code') {
      wordsContainer.classList.add('force-ltr');
      wordList = window.getCodeSnippetWords(state.codeTrack);
      liveTimeLabel.textContent = t.wordsLeftLabel;
    } else if (state.mode === 'dictation') {
      const dictPool = WORDS_DATABASE.dictation[state.lang] || WORDS_DATABASE.dictation.ar;
      currentDictationSentence = dictPool[Math.floor(Math.random() * dictPool.length)];
      wordList = currentDictationSentence.trim().split(/\s+/);
      if (state.dictationMasked) wordsContainer.classList.add('dictation-masked');
      quoteAuthorBanner.textContent = t.dictationBanner;
      quoteAuthorBanner.style.display = 'inline-block';
      liveTimeLabel.textContent = t.wordsLeftLabel;
      setTimeout(() => speakDictation(currentDictationSentence), 120);
    } else if (state.mode === 'custom') {
      const book = analytics.getBookState();
      if (book && Array.isArray(book.chapters) && book.chapters.length > 0) {
        const idx = Math.max(0, Math.min(book.chapters.length - 1, book.currentChapter || 0));
        wordList = book.chapters[idx];
      } else {
        if (!state.customText || state.customText.trim() === '') {
          state.customText = state.lang === 'ar'
            ? WORDS_DATABASE.custom_presets.ar[0].text
            : WORDS_DATABASE.custom_presets.en[1].text;
        }
        wordList = state.customText.trim().split(/\s+/);
      }
      liveTimeLabel.textContent = t.wordsLeftLabel;
    }

    return wordList;
  }

  function stopReplayPlayback() {
    replayTimers.forEach(id => clearTimeout(id));
    replayTimers = [];
    isReplaying = false;
    const t = I18N[state.lang] || I18N.ar;
    btnWatchReplay.textContent = t.btnWatchReplay;
  }

  function startNewTest(overrideWords = null, overrideMode = null) {
    stopSpeech();
    stopReplayPlayback();
    replayViewer.style.display = 'none';
    window.soundEngine.stopMetronome();
    document.body.classList.remove('is-typing');
    accuracyGuardPill.style.display = 'none';
    tabArmed = false;
    tabEnterToast.textContent = '';

    testSection.style.display = 'block';
    resultsSection.classList.remove('visible');

    const activeMode = overrideMode || state.mode;
    engine.mode = activeMode;
    syncDifficultyUI();

    const words = overrideWords || generateWordList();
    if (overrideWords) {
      wordsContainer.classList.remove('force-ltr', 'dictation-masked');
    }

    // Load Real PB Ghost timeline if available
    if (state.ghostPacer) {
      const pbTimeline = analytics.getPbGhostTimeline(state.lang, engine.mode);
      engine.pbGhostTimeline = pbTimeline;
      engine.ghostWpm = state.targetWpm;
    } else {
      engine.pbGhostTimeline = null;
      engine.ghostWpm = 0;
    }
    updateGhostButtonLabel();

    engine.setWords(words);

    refreshKeyboardHeatmap();
    requestAnimationFrame(() => engine.recalculateCaret());
    updateTargetKeyAndCue();
    focusTypingArea();
  }

  function refreshKeyboardHeatmap() {
    const langProfile = analytics.getLanguageProfile(state.lang);
    keyboard.applyHeatmap(state.keyboardView === 'heatmap', langProfile.letters);
  }

  function updateTargetKeyAndCue() {
    const { char, nextPair } = engine.getNextTargetInfo();
    if (state.showKeyboard) {
      keyboard.highlightTargetKey(char, nextPair);
    }

    const t = I18N[state.lang] || I18N.ar;
    const guide = keyboard.getFingerGuideInfo(char, nextPair);
    if (!guide || (state.mode === 'dictation' && state.dictationMasked)) {
      fingerCueStrip.innerHTML = '';
      return;
    }

    let keyText = `<strong>${guide.targetChar}</strong>`;
    if (guide.tashkeelName) {
      keyText += ` (${guide.tashkeelName})`;
    }
    const shiftBadge = guide.needsShift ? `<span class="cue-chip">${guide.shiftSide} + ${guide.keyLabel}</span>` : '';
    const ligBadge = guide.isLigature && state.lang === 'ar' && state.mode !== 'code'
      ? `<span class="cue-chip">${guide.targetChar} ← (${guide.keyLabel})</span>`
      : '';

    fingerCueStrip.innerHTML = `
      <span class="cue-chip">${t.nextKeyCue} ${keyText}</span>
      <span class="cue-chip">${guide.fingerName}</span>
      ${shiftBadge}
      ${ligBadge}
    `;
  }

  function focusTypingArea() {
    hiddenInput.focus();
  }

  engine.onNeedMoreWords = () => {
    const last = engine.words[engine.words.length - 1] || '';
    const more = getRandomWordBatch(state.lang, 50, last);
    engine.appendWords(more);
  };

  engine.onTick = (metrics) => {
    const t = I18N[state.lang] || I18N.ar;
    liveWpm.textContent = metrics.wpm;
    liveAcc.textContent = `${metrics.accuracy}%`;

    if (engine.mode === 'time') {
      liveTime.textContent = metrics.timeRemaining;
    } else if (engine.mode === 'quote') {
      liveTime.textContent = `${metrics.timeElapsed}s`;
    } else {
      liveTime.textContent = Math.max(0, engine.words.length - engine.currentWordIndex);
    }

    if (state.accuracyGuard && engine.isTestRunning && metrics.totalKeystrokes >= 10 && metrics.accuracy < 96) {
      accuracyGuardPill.textContent = t.accWarn(metrics.accuracy);
      accuracyGuardPill.style.display = 'inline-block';
    } else {
      accuracyGuardPill.style.display = 'none';
    }
  };

  // -------------------------------------------------------------
  // Session Completion, Confusion Matrix, 10-Finger & Replay
  // -------------------------------------------------------------
  engine.onComplete = (summary) => {
    const t = I18N[state.lang] || I18N.ar;
    stopSpeech();
    window.soundEngine.stopMetronome();
    document.body.classList.remove('is-typing');
    lastSessionSummary = summary;

    testSection.style.display = 'none';
    resultsSection.classList.add('visible');

    const prevBestWpm = analytics.getBestWpm(state.lang);
    const isPersonalBest = !summary.failedSuddenDeath && summary.wpm > 0 && summary.wpm > prevBestWpm;

    resWpm.textContent = summary.wpm;
    resRaw.textContent = summary.rawWpm;
    resAcc.textContent = `${summary.accuracy}%`;
    resConsistency.textContent = `${summary.consistency}%`;
    resKeystrokes.textContent = `${summary.correctKeystrokes} / ${summary.errorKeystrokes}`;
    resRecovery.textContent = summary.postErrorAvgMs > 0 ? `${summary.postErrorAvgMs}ms` : '—';

    resPersonalBestBadge.style.display = isPersonalBest ? 'inline-block' : 'none';
    resModeBadge.textContent = `${state.lang.toUpperCase()} · ${state.mode}`;
    resAccuracyBanner.textContent = summary.accuracy >= 95 ? t.resAccGood : t.resAccLow;

    const weakKeys = analytics.getWeakKeys(
      summary.characterErrors,
      summary.characterLatencies,
      summary.characterAttempts
    );
    const weakBigrams = analytics.getWeakBigrams(summary.bigramLatencies, summary.bigramErrors);

    // Update persistent telemetry & PB Ghost
    const telemetryResult = analytics.recordSessionTelemetry(
      state.lang,
      summary,
      state.targetWpm,
      state.progressiveUnlock
    );
    if (!summary.failedSuddenDeath) {
      analytics.maybeSavePbGhost(state.lang, engine.mode, summary);
    }
    updateDailyGoalBadge();
    updateGhostButtonLabel();

    // Banner priority: Sudden Death fail > Coach stage 4 complete > Newly Unlocked letter
    resUnlockBanner.classList.remove('danger');
    if (summary.failedSuddenDeath) {
      resUnlockBanner.textContent = t.suddenDeathFail;
      resUnlockBanner.classList.add('danger');
      resUnlockBanner.style.display = 'block';
    } else if (state.mode === 'coach' && state.coachStage === 4) {
      resUnlockBanner.textContent = t.coachCompleteMsg;
      resUnlockBanner.style.display = 'block';
      window.soundEngine.playUnlockChime();
    } else if (telemetryResult.newlyUnlocked) {
      resUnlockBanner.textContent = t.unlockedMsg(telemetryResult.newlyUnlocked);
      resUnlockBanner.style.display = 'block';
      window.soundEngine.playUnlockChime();
    } else {
      resUnlockBanner.style.display = 'none';
    }

    // Weak Keys Chips
    weakKeysContainer.innerHTML = '';
    if (weakKeys.length > 0) {
      weakKeys.forEach(wk => {
        const chip = document.createElement('div');
        chip.className = 'weak-key-chip';
        chip.innerHTML = `
          <span class="key-name">${wk.char === ' ' ? 'Space' : wk.char}</span>
          <span class="key-stat">${state.lang === 'ar' ? 'خطأ' : 'Err'}: ${wk.errors} · ${wk.avgLatency}ms</span>
        `;
        weakKeysContainer.appendChild(chip);
      });
    } else {
      weakKeysContainer.innerHTML = `<span style="color:var(--main-color); font-size:0.8rem;">${t.noWeakKeys}</span>`;
    }

    // Weak Bigrams Chips
    weakBigramsContainer.innerHTML = '';
    if (weakBigrams.length > 0) {
      weakBigrams.forEach(wb => {
        const chip = document.createElement('div');
        chip.className = 'weak-key-chip';
        chip.innerHTML = `
          <span class="key-name">${wb.bigram}</span>
          <span class="key-stat">${wb.avgLatency}ms${wb.errors > 0 ? ` · ${wb.errors} err` : ''}</span>
        `;
        weakBigramsContainer.appendChild(chip);
      });
    } else {
      weakBigramsContainer.innerHTML = `<span style="color:var(--main-color); font-size:0.8rem;">${t.noWeakBigrams}</span>`;
    }

    // Confusion Matrix Chips
    const confusions = analytics.getTopConfusions(state.lang, summary.confusionErrors);
    confusionPairsContainer.innerHTML = '';
    if (confusions.length > 0) {
      confusions.forEach(cf => {
        const chip = document.createElement('div');
        chip.className = 'weak-key-chip';
        chip.innerHTML = `
          <span class="key-name">${cf.expected} → ${cf.actual}</span>
          <span class="key-stat">×${cf.count}</span>
        `;
        confusionPairsContainer.appendChild(chip);
      });
      btnTrainConfusions.style.display = 'inline-flex';
    } else {
      confusionPairsContainer.innerHTML = `<span style="color:var(--main-color); font-size:0.8rem;">${t.noConfusions}</span>`;
      btnTrainConfusions.style.display = 'none';
    }

    renderFingerAnalytics();
    renderMasteryGrid();

    // Contextual Action Buttons
    if (state.mode === 'coach' && !summary.failedSuddenDeath && state.coachStage < 4) {
      btnNextCoachStage.textContent = t.btnNextCoachStage(state.coachStage + 1, 4);
      btnNextCoachStage.style.display = 'inline-flex';
    } else {
      btnNextCoachStage.style.display = 'none';
    }

    const book = analytics.getBookState();
    if (state.mode === 'custom' && book && book.chapters && book.currentChapter < book.chapters.length - 1) {
      btnNextBookChapter.style.display = 'inline-flex';
    } else {
      btnNextBookChapter.style.display = 'none';
    }

    btnPracticeMissed.style.display = (summary.missedWords && summary.missedWords.length > 0)
      ? 'inline-flex'
      : 'none';
    const maxLevels = state.lang === 'ar' ? WORDS_DATABASE.academy_ar.length : WORDS_DATABASE.academy_en.length;
    btnNextLevel.style.display = (state.mode === 'academy' && summary.accuracy >= 92 && state.academyLevel < maxLevels)
      ? 'inline-flex'
      : 'none';

    summary.lang = state.lang;
    summary.mode = state.mode;
    summary.subConfig = state.subConfig;
    summary.weakKeys = weakKeys.map(w => w.char);
    summary.weakBigrams = weakBigrams.map(b => b.bigram);
    analytics.saveSession(summary);

    refreshKeyboardHeatmap();

    requestAnimationFrame(() => {
      analytics.renderChart(wpmChartCanvas, summary.timelineSamples, {
        targetWpm: state.targetWpm,
        lang: state.lang
      });
    });
  };

  function renderFingerAnalytics() {
    const t = I18N[state.lang] || I18N.ar;
    // Ensure keyboard map matches current language for accurate char->finger resolution
    if (keyboard.currentLang !== state.lang) keyboard.render(state.lang);
    const data = analytics.computeFingerAnalytics(state.lang, (ch) => keyboard.getFingerForChar(ch));
    handBalanceLabel.textContent = t.handBalance(data.rightShare, data.leftShare);
    fingerStatsGrid.innerHTML = '';
    data.fingers.forEach(f => {
      const card = document.createElement('div');
      card.className = 'finger-stat-card';
      card.innerHTML = `
        <span class="f-name">${t.fingerShort[f.finger] || f.finger}</span>
        <span class="f-wpm">${f.samples > 0 ? `${f.wpm} WPM` : '—'}</span>
        <span class="f-acc">${f.samples > 0 ? `${f.accuracy}%` : ''}</span>
      `;
      fingerStatsGrid.appendChild(card);
    });
  }

  function renderMasteryGrid() {
    const curriculum = LETTER_CURRICULUM[state.lang] || [];
    const profile = analytics.getLanguageProfile(state.lang);
    masteryGrid.innerHTML = '';

    curriculum.forEach(ch => {
      const entry = profile.letters[ch] || { confidence: 0, unlocked: true, samples: 0 };
      const cell = document.createElement('div');
      const isLocked = state.progressiveUnlock && !entry.unlocked;
      cell.className = `mastery-cell${isLocked ? ' locked' : ''}`;
      const barColor = entry.confidence >= 80
        ? '#10b981'
        : (entry.confidence >= 50 ? '#f59e0b' : '#ef4444');
      cell.title = `${ch}: ${entry.confidence}% (${entry.samples} samples)`;
      cell.innerHTML = `
        <span class="m-char">${ch}</span>
        <div class="m-bar"><div class="m-fill" style="width:${entry.confidence}%; background:${barColor};"></div></div>
      `;
      masteryGrid.appendChild(cell);
    });
  }

  // -------------------------------------------------------------
  // Interactive Live Session Replay Player
  // -------------------------------------------------------------
  btnReplaySpeed.addEventListener('click', () => {
    replaySpeed = replaySpeed === 1 ? 2 : 1;
    btnReplaySpeed.textContent = `${replaySpeed}x`;
  });

  btnWatchReplay.addEventListener('click', () => {
    const t = I18N[state.lang] || I18N.ar;
    if (isReplaying) {
      stopReplayPlayback();
      return;
    }
    if (!lastSessionSummary || !lastSessionSummary.replayData || !lastSessionSummary.replayData.events.length) {
      return;
    }

    isReplaying = true;
    btnWatchReplay.textContent = t.btnStopReplay;
    replayViewer.style.display = 'block';
    replayViewer.style.direction = state.mode === 'code' ? 'ltr' : (state.lang === 'ar' ? 'rtl' : 'ltr');
    replayViewer.innerHTML = '';

    const words = lastSessionSummary.replayData.words || [];
    const wordEls = words.map(w => {
      const wSpan = document.createElement('span');
      wSpan.className = 'word';
      for (const ch of w) {
        const lSpan = document.createElement('span');
        lSpan.className = 'letter';
        lSpan.textContent = ch;
        wSpan.appendChild(lSpan);
      }
      replayViewer.appendChild(wSpan);
      return wSpan;
    });

    let rwIdx = 0;
    let rlIdx = 0;

    const events = lastSessionSummary.replayData.events;
    events.forEach((ev, idx) => {
      const [ms, type, val] = ev;
      const timerId = setTimeout(() => {
        const curWord = words[rwIdx] || '';
        const curEl = wordEls[rwIdx];
        if (!curEl) return;

        if (type === 'i') {
          if (val === ' ') {
            rwIdx = Math.min(wordEls.length - 1, rwIdx + 1);
            rlIdx = 0;
          } else {
            for (const ch of String(val)) {
              if (rlIdx < curWord.length) {
                const span = curEl.children[rlIdx];
                if (span) {
                  span.className = ch === curWord[rlIdx] ? 'letter correct' : 'letter incorrect';
                }
                rlIdx++;
              }
            }
          }
        } else if (type === 'b') {
          const steps = val === 2 ? rlIdx : 1;
          for (let s = 0; s < steps; s++) {
            if (rlIdx > 0) {
              rlIdx--;
              const span = curEl.children[rlIdx];
              if (span) span.className = 'letter';
            }
          }
        }

        if (idx === events.length - 1) {
          stopReplayPlayback();
        }
      }, Math.max(10, Math.round(ms / replaySpeed)));
      replayTimers.push(timerId);
    });
  });

  // -------------------------------------------------------------
  // Unified Keystroke, Auto-Layout Detect & Shortcuts Pipeline
  // -------------------------------------------------------------
  function processTypedInput(inputText, keyCode = '') {
    if (!inputText || engine.isTestFinished) return;

    // Auto-detect Arabic keyboard layout variant (101 vs 102 vs Mac)
    if (state.lang === 'ar' && state.mode !== 'code' && keyCode && inputText.length === 1) {
      const detected = keyboard.detectArabicVariant(keyCode, inputText);
      if (detected) {
        state.arLayout = detected;
        arLayoutSelector.value = detected;
        keyboard.setArabicVariant(detected);
        persistSettings();
        const t = I18N[state.lang] || I18N.ar;
        layoutDetectBanner.textContent = t.layoutDetected(t.arLayoutOptions[detected] || detected);
        layoutDetectBanner.style.display = 'inline-block';
        setTimeout(() => { layoutDetectBanner.style.display = 'none'; }, 4000);
      }
    }

    const wasRunning = engine.isTestRunning;
    const feedback = engine.handleInput(inputText);

    if (!wasRunning && engine.isTestRunning) {
      document.body.classList.add('is-typing');
      if (state.metronomeEnabled) {
        window.soundEngine.startMetronome();
      }
    }

    if (feedback.isCorrect) {
      window.soundEngine.playKeyPress(feedback.isSpace);
    } else {
      window.soundEngine.playError();
      if (keyCode) keyboard.flashError(keyCode);
    }

    updateTargetKeyAndCue();
  }

  window.addEventListener('keydown', (e) => {
    const t = I18N[state.lang] || I18N.ar;

    // Global Command Palette Shortcut: Ctrl+K or Cmd+K
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (cmdPaletteModal.classList.contains('open')) {
        cmdPaletteModal.classList.remove('open');
        focusTypingArea();
      } else {
        openCommandPalette();
      }
      return;
    }

    // Dictation Replay Shortcut: Alt+R
    if (e.altKey && e.code === 'KeyR' && state.mode === 'dictation' && currentDictationSentence) {
      e.preventDefault();
      speakDictation(currentDictationSentence);
      return;
    }

    // Command Palette Keyboard Navigation
    if (cmdPaletteModal.classList.contains('open')) {
      if (e.key === 'Escape') {
        e.preventDefault();
        cmdPaletteModal.classList.remove('open');
        focusTypingArea();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        cmdSelectedIndex = Math.min(filteredCommands.length - 1, cmdSelectedIndex + 1);
        highlightSelectedCommand();
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        cmdSelectedIndex = Math.max(0, cmdSelectedIndex - 1);
        highlightSelectedCommand();
      } else if (e.key === 'Enter' && filteredCommands[cmdSelectedIndex]) {
        e.preventDefault();
        filteredCommands[cmdSelectedIndex].run();
        cmdPaletteModal.classList.remove('open');
      }
      return;
    }

    const openModalEl = document.querySelector('.modal-backdrop.open');
    if (e.key === 'Escape') {
      e.preventDefault();
      if (openModalEl) {
        openModalEl.classList.remove('open');
        focusTypingArea();
      } else {
        startNewTest();
      }
      return;
    }

    if (openModalEl) return;

    if (e.key === 'Tab') {
      e.preventDefault();
      tabArmed = true;
      tabEnterToast.textContent = t.tabArmed;
      clearTimeout(tabTimer);
      tabTimer = setTimeout(() => {
        tabArmed = false;
        tabEnterToast.textContent = '';
      }, 2500);
      return;
    }

    if (e.key === 'Enter' && tabArmed) {
      e.preventDefault();
      tabArmed = false;
      tabEnterToast.textContent = '';
      startNewTest();
      return;
    }

    if (tabArmed) {
      tabArmed = false;
      tabEnterToast.textContent = '';
    }

    if (e.ctrlKey || e.altKey || e.metaKey) {
      if (e.ctrlKey && e.key === 'Backspace') {
        e.preventDefault();
        engine.handleBackspace(true);
        updateTargetKeyAndCue();
      }
      return;
    }

    keyboard.handleKeyDown(e.code);

    if (e.key === 'Backspace') {
      e.preventDefault();
      engine.handleBackspace(false);
      updateTargetKeyAndCue();
      window.soundEngine.playKeyPress();
      return;
    }

    lastKeyDownCode = e.code || '';

    const activeTag = document.activeElement ? document.activeElement.tagName : '';
    if (
      document.activeElement !== hiddenInput &&
      activeTag !== 'SELECT' &&
      activeTag !== 'TEXTAREA' &&
      activeTag !== 'INPUT' &&
      (e.key.length === 1 || ARABIC_LIGATURES.has(e.key))
    ) {
      focusTypingArea();
    }
  });

  window.addEventListener('keyup', (e) => {
    keyboard.handleKeyUp(e.code);
  });

  hiddenInput.addEventListener('compositionstart', () => {
    isComposing = true;
  });

  hiddenInput.addEventListener('compositionend', () => {
    isComposing = false;
    const val = hiddenInput.value;
    hiddenInput.value = '';
    const code = lastKeyDownCode;
    lastKeyDownCode = '';
    if (val) processTypedInput(val, code);
  });

  hiddenInput.addEventListener('input', (e) => {
    if (isComposing || e.isComposing) return;
    const val = hiddenInput.value;
    hiddenInput.value = '';
    const code = lastKeyDownCode;
    lastKeyDownCode = '';
    if (val) processTypedInput(val, code);
  });

  hiddenInput.addEventListener('paste', (e) => e.preventDefault());
  typingWrapper.addEventListener('click', focusTypingArea);
  window.addEventListener('resize', () => engine.recalculateCaret());

  // -------------------------------------------------------------
  // Language, Modes, Sub-Configs & Book Chapters
  // -------------------------------------------------------------
  const modeButtons = document.querySelectorAll('[data-mode]');
  const subConfigBar = document.getElementById('subConfigBar');

  function syncModeButtons() {
    modeButtons.forEach(b => b.classList.toggle('active', b.dataset.mode === state.mode));
    academyBar.classList.toggle('visible', state.mode === 'academy');
    coachBar.classList.toggle('visible', state.mode === 'coach');
  }

  function setLanguage(lang, skipTestReset = false) {
    state.lang = lang;
    if (lang === 'en' && state.mode === 'tashkeel') {
      state.mode = 'words';
      state.subConfig = 25;
      syncModeButtons();
    }
    persistSettings();

    btnLangAr.classList.toggle('active', lang === 'ar');
    btnLangEn.classList.toggle('active', lang === 'en');

    applyLocalization();
    keyboard.render(state.mode === 'code' ? 'en' : lang);
    renderSubConfigPills();
    renderAcademyLevels();
    if (!skipTestReset) startNewTest();
  }

  btnLangAr.addEventListener('click', () => setLanguage('ar'));
  btnLangEn.addEventListener('click', () => setLanguage('en'));

  function selectMode(mode, openCustomDialog = true) {
    state.mode = mode;
    if (state.mode === 'time' && ![15, 30, 60, 120].includes(Number(state.subConfig))) {
      state.subConfig = 30;
    } else if (state.mode === 'words' && ![10, 25, 50, 100].includes(Number(state.subConfig))) {
      state.subConfig = 25;
    }
    persistSettings();
    syncModeButtons();
    renderSubConfigPills();

    const book = analytics.getBookState();
    if (state.mode === 'custom' && openCustomDialog && (!book || !book.chapters || !book.chapters.length)) {
      customTextInput.value = state.customText;
      openModal(customTextModal);
    } else {
      startNewTest();
    }
  }

  modeButtons.forEach(btn => {
    btn.addEventListener('click', () => selectMode(btn.dataset.mode, true));
  });

  function renderSubConfigPills() {
    const t = I18N[state.lang] || I18N.ar;
    subConfigBar.innerHTML = '';

    if (state.mode === 'time') {
      [15, 30, 60, 120].forEach(timeVal => {
        const pill = document.createElement('button');
        pill.type = 'button';
        pill.className = `sub-pill ${Number(state.subConfig) === timeVal ? 'active' : ''}`;
        pill.textContent = `${timeVal}s`;
        pill.addEventListener('click', () => {
          state.subConfig = timeVal;
          persistSettings();
          renderSubConfigPills();
          startNewTest();
        });
        subConfigBar.appendChild(pill);
      });
    } else if (state.mode === 'words') {
      [10, 25, 50, 100].forEach(countVal => {
        const pill = document.createElement('button');
        pill.type = 'button';
        pill.className = `sub-pill ${Number(state.subConfig) === countVal ? 'active' : ''}`;
        pill.textContent = String(countVal);
        pill.addEventListener('click', () => {
          state.subConfig = countVal;
          persistSettings();
          renderSubConfigPills();
          startNewTest();
        });
        subConfigBar.appendChild(pill);
      });
    } else if (state.mode === 'adaptive') {
      const unlockPill = document.createElement('button');
      unlockPill.type = 'button';
      unlockPill.className = `sub-pill ${state.progressiveUnlock ? 'active' : ''}`;
      unlockPill.textContent = state.progressiveUnlock ? t.progUnlockOn : t.progUnlockOff;
      unlockPill.addEventListener('click', () => {
        state.progressiveUnlock = !state.progressiveUnlock;
        persistSettings();
        renderSubConfigPills();
        startNewTest();
      });
      subConfigBar.appendChild(unlockPill);

      const unlocked = analytics.getUnlockedLetters(state.lang);
      const badge = document.createElement('span');
      badge.className = 'sub-pill';
      badge.style.cursor = 'default';
      badge.textContent = `${unlocked.length}/${(LETTER_CURRICULUM[state.lang] || []).length}`;
      subConfigBar.appendChild(badge);
    } else if (state.mode === 'burst') {
      const info = document.createElement('span');
      info.style.fontSize = '0.76rem';
      info.style.color = 'var(--sub-color)';
      info.textContent = t.burstInfo;
      subConfigBar.appendChild(info);
    } else if (state.mode === 'code') {
      [
        { id: 'js', label: 'JavaScript' },
        { id: 'py', label: 'Python' },
        { id: 'sql', label: 'SQL' },
        { id: 'web', label: 'HTML / CSS' }
      ].forEach(tr => {
        const pill = document.createElement('button');
        pill.type = 'button';
        pill.className = `sub-pill ${state.codeTrack === tr.id ? 'active' : ''}`;
        pill.textContent = tr.label;
        pill.addEventListener('click', () => {
          state.codeTrack = tr.id;
          persistSettings();
          renderSubConfigPills();
          startNewTest();
        });
        subConfigBar.appendChild(pill);
      });
    } else if (state.mode === 'dictation') {
      const speakBtn = document.createElement('button');
      speakBtn.type = 'button';
      speakBtn.className = 'sub-pill active';
      speakBtn.textContent = t.dictationSpeakBtn;
      speakBtn.addEventListener('click', () => {
        const ok = speakDictation(currentDictationSentence);
        if (!ok) alert(t.dictationUnsupported);
        focusTypingArea();
      });
      subConfigBar.appendChild(speakBtn);

      const maskBtn = document.createElement('button');
      maskBtn.type = 'button';
      maskBtn.className = `sub-pill ${state.dictationMasked ? 'active' : ''}`;
      maskBtn.textContent = state.dictationMasked ? t.dictationMaskOff : t.dictationMaskOn;
      maskBtn.addEventListener('click', () => {
        state.dictationMasked = !state.dictationMasked;
        wordsContainer.classList.toggle('dictation-masked', state.dictationMasked);
        persistSettings();
        renderSubConfigPills();
        updateTargetKeyAndCue();
        focusTypingArea();
      });
      subConfigBar.appendChild(maskBtn);
    } else if (state.mode === 'custom') {
      const book = analytics.getBookState();
      if (book && Array.isArray(book.chapters) && book.chapters.length > 0) {
        const prevBtn = document.createElement('button');
        prevBtn.type = 'button';
        prevBtn.className = 'sub-pill';
        prevBtn.textContent = t.bookPrev;
        prevBtn.disabled = book.currentChapter <= 0;
        prevBtn.addEventListener('click', () => {
          if (book.currentChapter > 0) {
            book.currentChapter--;
            analytics.saveBookState(book);
            renderSubConfigPills();
            startNewTest();
          }
        });

        const label = document.createElement('span');
        label.className = 'sub-pill active';
        label.style.cursor = 'default';
        label.textContent = t.bookChapterInfo(book.currentChapter + 1, book.chapters.length, book.title);

        const nextBtn = document.createElement('button');
        nextBtn.type = 'button';
        nextBtn.className = 'sub-pill';
        nextBtn.textContent = t.bookNext;
        nextBtn.disabled = book.currentChapter >= book.chapters.length - 1;
        nextBtn.addEventListener('click', () => {
          if (book.currentChapter < book.chapters.length - 1) {
            book.currentChapter++;
            analytics.saveBookState(book);
            renderSubConfigPills();
            startNewTest();
          }
        });

        subConfigBar.append(prevBtn, label, nextBtn);
      }

      const editBtn = document.createElement('button');
      editBtn.type = 'button';
      editBtn.className = 'sub-pill';
      editBtn.textContent = t.bookEditBtn;
      editBtn.addEventListener('click', () => {
        customTextInput.value = state.customText;
        openModal(customTextModal);
      });
      subConfigBar.appendChild(editBtn);
    }
  }

  const academyLevelsContainer = document.getElementById('academyLevels');
  function renderAcademyLevels() {
    academyLevelsContainer.innerHTML = '';
    const academyData = state.lang === 'ar' ? WORDS_DATABASE.academy_ar : WORDS_DATABASE.academy_en;
    academyData.forEach(lvl => {
      const lvlBtn = document.createElement('button');
      lvlBtn.type = 'button';
      lvlBtn.className = `level-btn ${state.academyLevel === lvl.level ? 'active' : ''}`;
      lvlBtn.textContent = `${lvl.level}. ${lvl.title}`;
      lvlBtn.addEventListener('click', () => {
        state.academyLevel = lvl.level;
        persistSettings();
        renderAcademyLevels();
        startNewTest();
      });
      academyLevelsContainer.appendChild(lvlBtn);
    });
  }

  // -------------------------------------------------------------
  // Settings, Customization & Ergonomic Controls
  // -------------------------------------------------------------
  arLayoutSelector.addEventListener('change', (e) => {
    state.arLayout = e.target.value;
    keyboard.setArabicVariant(state.arLayout);
    persistSettings();
    updateTargetKeyAndCue();
    if (!resultsSection.classList.contains('visible')) focusTypingArea();
  });

  themeSelector.addEventListener('change', (e) => {
    state.theme = e.target.value;
    document.documentElement.setAttribute('data-theme', state.theme);
    persistSettings();
    if (resultsSection.classList.contains('visible') && lastSessionSummary) {
      analytics.renderChart(wpmChartCanvas, lastSessionSummary.timelineSamples, {
        targetWpm: state.targetWpm,
        lang: state.lang
      });
    }
    if (!resultsSection.classList.contains('visible')) focusTypingArea();
  });

  soundSelector.addEventListener('change', (e) => {
    state.soundType = e.target.value;
    window.soundEngine.setSoundType(state.soundType);
    window.soundEngine.playKeyPress(false);
    persistSettings();
    if (!resultsSection.classList.contains('visible')) focusTypingArea();
  });

  caretStyleSelect.addEventListener('change', (e) => {
    state.caretStyle = e.target.value;
    caret.dataset.caretStyle = state.caretStyle;
    persistSettings();
    engine.recalculateCaret();
    if (!resultsSection.classList.contains('visible')) focusTypingArea();
  });

  fontSizeSelect.addEventListener('change', (e) => {
    state.fontSize = e.target.value;
    wordsContainer.dataset.size = state.fontSize;
    persistSettings();
    requestAnimationFrame(() => engine.recalculateCaret());
    if (!resultsSection.classList.contains('visible')) focusTypingArea();
  });

  btnDifficulty.addEventListener('click', () => {
    const order = ['normal', 'strict', 'sudden_death'];
    state.difficulty = order[(order.indexOf(state.difficulty) + 1) % order.length];
    syncDifficultyUI();
    persistSettings();
    if (!resultsSection.classList.contains('visible')) focusTypingArea();
  });

  targetWpmSelect.addEventListener('change', (e) => {
    state.targetWpm = parseInt(e.target.value, 10) || 45;
    analytics.recomputeAllConfidences(state.lang, state.targetWpm);
    engine.ghostWpm = state.ghostPacer ? state.targetWpm : 0;
    persistSettings();
    refreshKeyboardHeatmap();
    if (!resultsSection.classList.contains('visible')) focusTypingArea();
  });

  btnGhostPacer.addEventListener('click', () => {
    state.ghostPacer = !state.ghostPacer;
    btnGhostPacer.classList.toggle('active', state.ghostPacer);
    engine.pbGhostTimeline = state.ghostPacer ? analytics.getPbGhostTimeline(state.lang, engine.mode) : null;
    engine.ghostWpm = state.ghostPacer ? state.targetWpm : 0;
    updateGhostButtonLabel();
    persistSettings();
    if (!resultsSection.classList.contains('visible')) focusTypingArea();
  });

  btnBlindMode.addEventListener('click', () => {
    state.blindMode = !state.blindMode;
    btnBlindMode.classList.toggle('active', state.blindMode);
    document.body.classList.toggle('blind-active', state.blindMode);
    persistSettings();
    if (!resultsSection.classList.contains('visible')) focusTypingArea();
  });

  btnMetronome.addEventListener('click', () => {
    state.metronomeEnabled = !state.metronomeEnabled;
    btnMetronome.classList.toggle('active', state.metronomeEnabled);
    window.soundEngine.setMetronome(state.metronomeEnabled, state.metronomeBpm);
    if (state.metronomeEnabled && engine.isTestRunning) {
      window.soundEngine.startMetronome();
    }
    persistSettings();
    if (!resultsSection.classList.contains('visible')) focusTypingArea();
  });

  metronomeBpmSelect.addEventListener('change', (e) => {
    state.metronomeBpm = parseInt(e.target.value, 10) || 200;
    window.soundEngine.setMetronome(state.metronomeEnabled, state.metronomeBpm);
    if (state.metronomeEnabled && engine.isTestRunning) {
      window.soundEngine.startMetronome();
    }
    persistSettings();
    if (!resultsSection.classList.contains('visible')) focusTypingArea();
  });

  btnAccuracyGuard.addEventListener('click', () => {
    state.accuracyGuard = !state.accuracyGuard;
    btnAccuracyGuard.classList.toggle('active', state.accuracyGuard);
    persistSettings();
    if (!resultsSection.classList.contains('visible')) focusTypingArea();
  });

  btnToggleKeyboard.addEventListener('click', () => {
    state.showKeyboard = !state.showKeyboard;
    keyboardSection.classList.toggle('hidden', !state.showKeyboard);
    btnToggleKeyboard.classList.toggle('active', state.showKeyboard);
    persistSettings();
    if (state.showKeyboard) updateTargetKeyAndCue();
    if (!resultsSection.classList.contains('visible')) focusTypingArea();
  });

  btnToggleHands.addEventListener('click', () => {
    state.showHands = !state.showHands;
    handsContainer.classList.toggle('hidden', !state.showHands);
    btnToggleHands.classList.toggle('active', state.showHands);
    persistSettings();
    if (!resultsSection.classList.contains('visible')) focusTypingArea();
  });

  function setKeyboardView(view) {
    state.keyboardView = view;
    btnKbViewFingers.classList.toggle('active', view === 'fingers');
    btnKbViewHeatmap.classList.toggle('active', view === 'heatmap');
    fingerLegend.style.display = view === 'fingers' ? 'flex' : 'none';
    heatmapLegend.style.display = view === 'heatmap' ? 'flex' : 'none';
    persistSettings();
    refreshKeyboardHeatmap();
    if (!resultsSection.classList.contains('visible')) focusTypingArea();
  }

  btnKbViewFingers.addEventListener('click', () => setKeyboardView('fingers'));
  btnKbViewHeatmap.addEventListener('click', () => setKeyboardView('heatmap'));

  // -------------------------------------------------------------
  // Results Action Handlers
  // -------------------------------------------------------------
  btnRestart.addEventListener('click', () => startNewTest());

  btnNextCoachStage.addEventListener('click', () => {
    if (state.coachStage < 4) {
      state.coachStage++;
      persistSettings();
      renderCoachStagesBar();
      startNewTest();
    }
  });

  btnNextBookChapter.addEventListener('click', () => {
    const book = analytics.getBookState();
    if (book && book.chapters && book.currentChapter < book.chapters.length - 1) {
      book.currentChapter++;
      analytics.saveBookState(book);
      renderSubConfigPills();
      startNewTest();
    }
  });

  btnPracticeMissed.addEventListener('click', () => {
    if (engine.missedWords && engine.missedWords.length > 0) {
      const repeated = [];
      while (repeated.length < 24) repeated.push(...engine.missedWords);
      const t = I18N[state.lang] || I18N.ar;
      liveTimeLabel.textContent = t.wordsLeftLabel;
      startNewTest(repeated.slice(0, 24), 'words');
    }
  });

  btnTrainConfusions.addEventListener('click', () => {
    const pairs = analytics.getTopConfusions(state.lang, lastSessionSummary ? lastSessionSummary.confusionErrors : {});
    const drillWords = window.generateConfusionDrill(state.lang, pairs, 24);
    const t = I18N[state.lang] || I18N.ar;
    liveTimeLabel.textContent = t.wordsLeftLabel;
    startNewTest(drillWords, 'words');
  });

  btnTrainWeakBigrams.addEventListener('click', () => selectMode('burst', false));

  btnNextLevel.addEventListener('click', () => {
    const maxLevels = state.lang === 'ar' ? WORDS_DATABASE.academy_ar.length : WORDS_DATABASE.academy_en.length;
    if (state.academyLevel < maxLevels) {
      state.academyLevel++;
      persistSettings();
      renderAcademyLevels();
      startNewTest();
    }
  });

  // -------------------------------------------------------------
  // Modals: Custom/Book, History/Backup, Pedagogy & Command Palette
  // -------------------------------------------------------------
  function openModal(modal) {
    modal.classList.add('open');
  }

  document.querySelectorAll('.modal-close, .modal-backdrop').forEach(el => {
    el.addEventListener('click', (e) => {
      if (e.target === el) {
        el.closest('.modal-backdrop').classList.remove('open');
        focusTypingArea();
      }
    });
  });

  // Book File Upload (.txt / .md)
  bookFileInput.addEventListener('change', (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const text = String(reader.result || '').trim();
      const chapters = window.splitBookIntoChapters(text, 38);
      if (chapters.length > 0) {
        const cleanTitle = file.name.replace(/\.[^.]+$/, '');
        analytics.saveBookState({
          title: cleanTitle,
          chapters,
          currentChapter: 0
        });
        const t = I18N[state.lang] || I18N.ar;
        bookStatusLabel.textContent = t.bookLoadedMsg(cleanTitle, chapters.length);
        customTextModal.classList.remove('open');
        state.mode = 'custom';
        persistSettings();
        syncModeButtons();
        renderSubConfigPills();
        startNewTest();
      }
    };
    reader.readAsText(file, 'UTF-8');
    bookFileInput.value = '';
  });

  document.getElementById('btnCustomTextSubmit').addEventListener('click', () => {
    const txt = customTextInput.value.trim();
    if (txt) {
      state.customText = txt;
      // Clear book state if user pasted direct custom text
      analytics.saveBookState(null);
      persistSettings();
      customTextModal.classList.remove('open');
      renderSubConfigPills();
      startNewTest();
    }
  });

  // History, Trend Chart & Backup Export/Import
  const histFilterLang = document.getElementById('histFilterLang');
  const historyTableBody = document.getElementById('historyTableBody');
  const historyTrendChart = document.getElementById('historyTrendChart');

  function renderHistoryModalContents() {
    const t = I18N[state.lang] || I18N.ar;
    const filter = histFilterLang.value;
    const allRecords = analytics.getHistory();
    const records = filter === 'all' ? allRecords : allRecords.filter(r => r.lang === filter);
    const stats = analytics.getSummaryStats(filter);
    const daily = analytics.getDailyStats();

    document.getElementById('histBestWpm').textContent = stats.bestWpm;
    document.getElementById('histAvgWpm').textContent = stats.avgWpm;
    document.getElementById('histAvgAcc').textContent = `${stats.avgAcc}%`;
    document.getElementById('histStreak').textContent = daily.streakDays || 0;

    const mins = Math.round((daily.todaySeconds || 0) / 60);
    const goalMins = Math.round((daily.goalSeconds || 900) / 60);
    const pct = Math.min(100, Math.round(((daily.todaySeconds || 0) / (daily.goalSeconds || 900)) * 100));
    document.getElementById('histDailyProgressText').textContent = state.lang === 'ar'
      ? `${mins} / ${goalMins} د`
      : `${mins} / ${goalMins} min`;
    document.getElementById('histDailyProgressBar').style.width = `${pct}%`;

    requestAnimationFrame(() => {
      analytics.renderHistoryTrendChart(historyTrendChart, records, state.lang);
    });

    historyTableBody.innerHTML = '';
    if (records.length === 0) {
      historyTableBody.innerHTML = `<tr><td colspan="6" style="text-align:center; color:var(--sub-color);">${t.emptyHistory}</td></tr>`;
    } else {
      records.forEach(r => {
        const tr = document.createElement('tr');
        const formattedDate = new Date(r.date).toLocaleDateString(state.lang === 'ar' ? 'ar-EG' : 'en-US');
        tr.innerHTML = `
          <td>${formattedDate}</td>
          <td>${(r.lang || 'ar').toUpperCase()}</td>
          <td>${r.mode}</td>
          <td style="color:var(--main-color); font-weight:700;">${r.wpm}</td>
          <td>${r.accuracy}%</td>
          <td>${r.consistency || 100}%</td>
        `;
        historyTableBody.appendChild(tr);
      });
    }
  }

  function openHistoryModal() {
    openModal(historyModal);
    renderHistoryModalContents();
  }

  document.getElementById('btnOpenHistory').addEventListener('click', openHistoryModal);
  document.getElementById('dailyGoalBadge').addEventListener('click', openHistoryModal);
  histFilterLang.addEventListener('change', renderHistoryModalContents);

  document.getElementById('btnExportBackup').addEventListener('click', () => {
    const json = analytics.exportBackupJson();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `antigravity-type-backup-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  });

  document.getElementById('backupFileInput').addEventListener('change', (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const t = I18N[state.lang] || I18N.ar;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        analytics.importBackupJson(String(reader.result || ''));
        alert(t.importSuccess);
        location.reload();
      } catch {
        alert(t.importError);
      }
    };
    reader.readAsText(file, 'UTF-8');
    e.target.value = '';
  });

  document.getElementById('btnClearHistory').addEventListener('click', () => {
    const t = I18N[state.lang] || I18N.ar;
    if (confirm(t.confirmClear)) {
      analytics.clearHistory();
      renderHistoryModalContents();
    }
  });

  // Command Palette (Ctrl + K)
  function getPaletteCommands() {
    const isAr = state.lang === 'ar';
    return [
      { label: isAr ? '⭐ بدء المدرب اليومي الموجه (4 مراحل)' : '⭐ Start Guided Daily Coach (4 Stages)', tag: 'Mode', run: () => { state.coachStage = 1; selectMode('coach', false); } },
      { label: isAr ? '⏱️ وضع الوقت (30 ثانية)' : '⏱️ Time Mode (30s)', tag: 'Mode', run: () => { state.subConfig = 30; selectMode('time', false); } },
      { label: isAr ? '📝 وضع الكلمات (25 كلمة)' : '📝 Words Mode (25)', tag: 'Mode', run: () => { state.subConfig = 25; selectMode('words', false); } },
      { label: isAr ? '🧠 وضع التدريب الذكي التكيفي (Keybr)' : '🧠 Adaptive Smart Practice (Keybr)', tag: 'Mode', run: () => selectMode('adaptive', false) },
      { label: isAr ? '⚡ وضع التراكيب السريعة (Bigram Burst)' : '⚡ Bigram Velocity Burst', tag: 'Mode', run: () => selectMode('burst', false) },
      { label: isAr ? '💻 وضع البرمجة (Code Mode)' : '💻 Developer Code Mode', tag: 'Mode', run: () => selectMode('code', false) },
      { label: isAr ? '🎧 وضع الإملاء الصوتي (Dictation)' : '🎧 Audio Dictation Mode', tag: 'Mode', run: () => selectMode('dictation', false) },
      { label: isAr ? '📖 فتح النص المخصص / رفع كتاب' : '📖 Open Custom Text / Upload Book', tag: 'Book', run: () => { selectMode('custom', true); openModal(customTextModal); } },
      { label: isAr ? '🌐 التبديل إلى اللغة العربية' : '🌐 Switch Language to Arabic', tag: 'Lang', run: () => setLanguage('ar') },
      { label: isAr ? '🌐 التبديل إلى اللغة الإنجليزية' : '🌐 Switch Language to English', tag: 'Lang', run: () => setLanguage('en') },
      { label: isAr ? '🎨 ثيم: كربون داكن (Carbon)' : '🎨 Theme: Carbon Dark', tag: 'Theme', run: () => { themeSelector.value = 'carbon'; themeSelector.dispatchEvent(new Event('change')); } },
      { label: isAr ? '🎨 ثيم: ورق كلاسيكي (Parchment)' : '🎨 Theme: Parchment Sepia', tag: 'Theme', run: () => { themeSelector.value = 'sepia'; themeSelector.dispatchEvent(new Event('change')); } },
      { label: isAr ? '🎨 ثيم: سايبربانك (Cyberpunk)' : '🎨 Theme: Cyberpunk Neon', tag: 'Theme', run: () => { themeSelector.value = 'cyberpunk'; themeSelector.dispatchEvent(new Event('change')); } },
      { label: isAr ? '🎨 ثيم: تباين عالٍ (مناسب لعمى الألوان)' : '🎨 Theme: High Contrast (Colorblind Safe)', tag: 'Theme', run: () => { themeSelector.value = 'contrast'; themeSelector.dispatchEvent(new Event('change')); } },
      { label: isAr ? '🎯 تفعيل / إيقاف تحدي الموت المفاجئ' : '🎯 Toggle Sudden Death Mode', tag: 'Challenge', run: () => { state.difficulty = state.difficulty === 'sudden_death' ? 'normal' : 'sudden_death'; syncDifficultyUI(); persistSettings(); startNewTest(); } },
      { label: isAr ? '👻 تفعيل / إيقاف مؤشر الشبح (PB Ghost)' : '👻 Toggle Ghost Pacer', tag: 'Tool', run: () => btnGhostPacer.click() },
      { label: isAr ? '🙈 تفعيل / إيقاف تحدي عدم النظر' : '🙈 Toggle Blind Occlusion', tag: 'Tool', run: () => btnBlindMode.click() },
      { label: isAr ? '📊 فتح السجل والنسخ الاحتياطي' : '📊 Open History & JSON Backup', tag: 'Data', run: () => openHistoryModal() },
      { label: isAr ? '🔬 عرض الأساس العلمي للتدريب' : '🔬 View Scientific Methodology', tag: 'Guide', run: () => openModal(pedagogyModal) }
    ];
  }

  function renderCommandList(query = '') {
    const q = query.trim().toLowerCase();
    const all = getPaletteCommands();
    filteredCommands = q ? all.filter(c => c.label.toLowerCase().includes(q) || c.tag.toLowerCase().includes(q)) : all;
    cmdSelectedIndex = 0;
    cmdList.innerHTML = '';

    filteredCommands.forEach((cmd, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `cmd-item ${idx === 0 ? 'selected' : ''}`;
      btn.innerHTML = `<span>${cmd.label}</span><small>${cmd.tag}</small>`;
      btn.addEventListener('click', () => {
        cmdPaletteModal.classList.remove('open');
        cmd.run();
      });
      cmdList.appendChild(btn);
    });
  }

  function highlightSelectedCommand() {
    Array.from(cmdList.children).forEach((el, idx) => {
      el.classList.toggle('selected', idx === cmdSelectedIndex);
      if (idx === cmdSelectedIndex) el.scrollIntoView({ block: 'nearest' });
    });
  }

  function openCommandPalette() {
    cmdSearchInput.value = '';
    renderCommandList('');
    openModal(cmdPaletteModal);
    setTimeout(() => cmdSearchInput.focus(), 30);
  }

  document.getElementById('btnOpenCmdPalette').addEventListener('click', openCommandPalette);
  cmdSearchInput.addEventListener('input', () => renderCommandList(cmdSearchInput.value));

  // Scientific Pedagogy Modal Trigger
  const linkPedagogy = document.getElementById('linkPedagogy');
  linkPedagogy.addEventListener('click', () => openModal(pedagogyModal));
  linkPedagogy.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openModal(pedagogyModal);
    }
  });

  // Initial Startup
  syncModeButtons();
  setKeyboardView(state.keyboardView);
  setLanguage(state.lang, true);
  startNewTest();
});
