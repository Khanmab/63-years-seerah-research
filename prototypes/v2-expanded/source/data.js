// Sīrah Press expanded content model. All public-facing strings are localization-ready.
const L = (en, ur = '') => ({ en, ur });

window.SEERAH_DATA = {
  title: L("Sīrah Press", "سیرہ پریس"),
  version: "2.0",
  storageKey: "seerah-press-v2",
  legacyStorageKeys: [
    "seerah-press-v1"
  ],
  defaultLocale: "en",
  availableLocales: [
    "en"
  ],
  locales: {
    en: {
      label: "English",
      dir: "ltr",
      speechLang: "en-US"
    },
    ur: {
      label: "اردو",
      dir: "rtl",
      speechLang: "ur-PK"
    }
  },
  ui: {
    en: {
      brandSub: "MEMORY ARCHIVE · VOL. 02",
      heroEyebrow: "A living journey through the Sīrah",
      heroTitle: "Every era leaves a trace.",
      heroLede: "Choose a moment. Turn the press. Let a story emerge—then keep the lesson it leaves behind.",
      startJourney: "Begin the journey",
      continueJourney: "Continue the journey",
      exploreFreely: "Explore freely",
      journeyMode: "Journey mode",
      exitJourney: "Exit journey",
      previous: "Previous",
      next: "Next",
      memoryOf: "Memory {current} of {total}",
      phaseOf: "Phase {current} of {total}",
      sources: "Sources",
      help: "How to explore",
      soundOn: "Turn sound on",
      soundOff: "Turn sound off",
      characterLens: "Character lens",
      all: "All",
      wholeJourney: "The whole journey, in chronological order.",
      threadFinder: "Story threads",
      allThreads: "All threads",
      people: "People",
      allPeople: "Everyone",
      quran: "قرآن",
      allQuran: "All passages",
      memoryRibbon: "Memory ribbon",
      memories: "memories",
      memory: "memory",
      readingDepth: "Reading depth",
      printMemory: "Print this memory",
      printing: "Printing",
      ready: "Ready",
      waiting: "Ready to tear",
      torn: "Ready to keep",
      collected: "Kept in folio",
      dragging: "Placing memory",
      tearHint: "Hold the perforation · drag right to tear",
      collectHint: "Drag the receipt into your folio, or use the keep button.",
      folio: "Your keepsake folio",
      folioSub: "Memories you have carried",
      memoriesCarried: "Memories carried",
      characterMarks: "Character marks",
      resetFolio: "Reset folio",
      noResults: "No memory matches these threads.",
      noResultsHint: "Clear a filter or return to the whole journey.",
      fullStory: "Full story",
      openFullStory: "Open the full story",
      theMoment: "The moment",
      whatHappened: "What happened",
      whyItMatters: "Why it matters",
      theLesson: "The lesson",
      characterThread: "Character thread",
      quranicEcho: "قرآنic echo",
      reflectionQuestion: "A question to carry",
      connectedThreads: "Connected threads",
      relatedMemories: "Related memories",
      sourceTrail: "Source trail",
      clearFilters: "Clear filters",
      activeFilters: "Active threads",
      direct: "Direct event",
      context: "Context",
      ethical: "Ethical theme",
      review: "Under review",
      sourceNote: "Grounded in the journey",
      sourceIntro: "A transparent foundation for the stories.",
      primarySource: "PRIMARY SOURCE",
      quranNoteTitle: "Related passages, not invented quotations",
      visualNoteTitle: "No faces. No depiction. No invented dialogue.",
      journeyComplete: "Journey complete",
      journeyCompleteCopy: "You have travelled through all 32 memories. Your folio holds the lessons you chose to keep.",
      viewFolio: "View folio",
      restartJourney: "Begin again",
      autoAdvance: "Continue after keeping",
      listen: "Listen",
      stopListening: "Stop",
      voiceGuide: "Voice guide",
      voiceGuideSoon: "Voice-guided conversation is being prepared.",
      close: "Close",
      removeFromFolio: "Remove from folio",
      printThisMemory: "Print this memory",
      kept: "KEPT",
      localOnly: "Your folio is saved only in this browser. Nothing is uploaded.",
      helpTitle: "How to explore",
      helpIntro: "The press is designed to be touched, tried, and carried.",
      helpJourney: "Begin the journey for a continuous chronological path. The next memory appears after you keep a receipt.",
      helpFilters: "Explore freely with phases, story threads, people, character lenses and قرآنic references. Every connection opens another part of the journey.",
      helpPrint: "Print the memory. The receipt emerges from the press.",
      helpTear: "Tear and keep. Drag the perforation right, then place the receipt in your folio. Buttons offer the same flow for keyboard users.",
      helpStory: "Open any kept memory to revisit its full story, connections and source.",
      researchStatus: "Research note",
      researchStatusCopy: "This expanded edition uses the consolidated research as a source map. Chronology is qualified where disputed, and قرآنic connections are labelled by relationship type.",
      comparison: "Original edition preserved separately",
      progress: "{count} of {total} memories kept",
      filterResults: "{count} memories found",
      phase: "Phase",
      date: "Date",
      place: "Place",
      carried: "carried",
      lensIntro: "Re-thread the journey through a virtue.",
      stampsIntro: "Each kept memory leaves a mark.",
      helpJourneyTitle: "Travel continuously",
      helpFiltersTitle: "Follow the connections",
      helpDepthTitle: "Choose a reading depth",
      helpDepth: "Essence is brief; Story adds context; Reflection adds a character thread and a question to carry.",
      helpPrintTitle: "Print the memory",
      helpTearTitle: "Tear and keep",
      helpStoryTitle: "Reopen a memory",
      finishJourney: "Finish",
      cancelPrint: "Cancel print",
      tearReceipt: "Tear the receipt",
      placeInFolio: "Place in folio",
      dropIntoFolio: "Drop into folio",
      printAgain: "Print again",
      turnPress: "TURN THE PRESS",
      tearPaper: "TEAR THE PAPER",
      keepMemory: "KEEP THE MEMORY",
      almostHome: "ALMOST HOME",
      chooseDepth: "Choose a depth, then print the story.",
      pressWorking: "The press is working. You can cancel at any time.",
      dragPerforation: "Drag the perforation—or use the button—to tear.",
      placeReceipt: "Place the receipt in your keepsake folio.",
      releaseOverFolio: "Release over the folio to keep this memory.",
      lessonSafe: "The lesson is safe in your folio.",
      tearReady: "Ready · drag to tear",
      printCancelled: "Print cancelled. This memory was not added to your folio.",
      receiptTorn: "Receipt torn. Place it in your keepsake folio.",
      allMemoriesKept: "Every memory is already in your folio.",
      alreadyKept: "This memory is already safe in your folio.",
      memoryKept: "Memory kept. {count} of {total} carried.",
      notYetInFolio: "Not yet in the folio. Try dragging it again.",
      speechUnsupported: "Read-aloud is not available in this browser.",
      memoryRemoved: "Memory removed from your folio.",
      confirmClearFolio: "Clear every kept memory from this browser?",
      folioReset: "Your folio has been reset.",
      journeyStarted: "Journey mode began. Keep each receipt to continue, or use Previous and Next."
    },
    ur: {
      brandSub: "میموری آرکائیو · جلد 02",
      heroEyebrow: "سیرت کا ایک زندہ سفر",
      heroTitle: "ہر دور ایک نشان چھوڑتا ہے۔",
      heroLede: "ایک لمحہ منتخب کریں۔ پریس چلائیں۔ کہانی کو باہر آنے دیں—پھر اس کا سبق اپنے ساتھ رکھیں۔",
      startJourney: "سفر شروع کریں",
      continueJourney: "سفر جاری رکھیں",
      exploreFreely: "آزادانہ تلاش",
      journeyMode: "سفر کا انداز",
      exitJourney: "سفر سے باہر",
      previous: "پچھلا",
      next: "اگلا",
      memoryOf: "یاد {total} میں سے {current}",
      phaseOf: "مرحلہ {total} میں سے {current}",
      sources: "حوالے",
      help: "کیسے دیکھیں",
      soundOn: "آواز چلائیں",
      soundOff: "آواز بند کریں",
      characterLens: "کردار کی عدسی",
      all: "سب",
      wholeJourney: "پورا سفر، تاریخی ترتیب میں۔",
      threadFinder: "کہانی کے دھاگے",
      allThreads: "تمام دھاگے",
      people: "لوگ",
      allPeople: "سب لوگ",
      quran: "قرآن",
      allQuran: "تمام آیات",
      memoryRibbon: "یاد کی پٹی",
      memories: "یادیں",
      memory: "یاد",
      readingDepth: "پڑھنے کی گہرائی",
      printMemory: "یہ یاد چھاپیں",
      printing: "چھپ رہی ہے",
      ready: "تیار",
      waiting: "پھاڑنے کے لیے تیار",
      torn: "محفوظ کرنے کے لیے تیار",
      collected: "محفوظ ہو گئی",
      dragging: "رکھا جا رہا ہے",
      tearHint: "سوراخ کو پکڑیں · پھاڑنے کے لیے دائیں کھینچیں",
      collectHint: "پرچی کو اپنی فولیو میں گھسیٹیں یا محفوظ کرنے کا بٹن استعمال کریں۔",
      folio: "آپ کی یادگار فولیو",
      folioSub: "وہ یادیں جو آپ ساتھ رکھتے ہیں",
      memoriesCarried: "ساتھ رکھی گئی یادیں",
      characterMarks: "کردار کے نشان",
      resetFolio: "فولیو ری سیٹ کریں",
      noResults: "ان دھاگوں سے کوئی یاد نہیں ملی۔",
      noResultsHint: "فلٹر ہٹائیں یا پورے سفر پر لوٹیں۔",
      fullStory: "مکمل کہانی",
      openFullStory: "مکمل کہانی کھولیں",
      theMoment: "لمحہ",
      whatHappened: "کیا ہوا",
      whyItMatters: "یہ کیوں اہم ہے",
      theLesson: "سبق",
      characterThread: "کردار کا دھاگہ",
      quranicEcho: "قرآنی جوڑ",
      reflectionQuestion: "ساتھ رکھنے کا سوال",
      connectedThreads: "جڑے ہوئے دھاگے",
      relatedMemories: "متعلقہ یادیں",
      sourceTrail: "حوالہ جاتی نشان",
      clearFilters: "فلٹر ہٹائیں",
      activeFilters: "فعال دھاگے",
      direct: "براہِ راست واقعہ",
      context: "سیاق و سباق",
      ethical: "اخلاقی موضوع",
      review: "جائزے کے تحت",
      sourceNote: "سفر میں مستند بنیاد",
      sourceIntro: "کہانیوں کے لیے شفاف بنیاد۔",
      primarySource: "بنیادی حوالہ",
      quranNoteTitle: "متعلقہ آیات، از خود گھڑی ہوئی اقتباسات نہیں",
      visualNoteTitle: "نہ کوئی چہرہ، نہ تصویر، نہ از خود گھڑا ہوا مکالمہ۔",
      journeyComplete: "سفر مکمل",
      journeyCompleteCopy: "آپ نے تمام 32 یادوں کا سفر طے کیا۔ آپ کی فولیو میں وہ اسباق ہیں جنہیں آپ نے محفوظ رکھا۔",
      viewFolio: "فولیو دیکھیں",
      restartJourney: "دوبارہ شروع کریں",
      autoAdvance: "محفوظ کرنے کے بعد آگے بڑھیں",
      listen: "سنیں",
      stopListening: "روکیں",
      voiceGuide: "آواز رہنما",
      voiceGuideSoon: "آواز پر مبنی گفتگو تیار کیا جا رہا ہے۔",
      close: "بند کریں",
      removeFromFolio: "فولیو سے ہٹائیں",
      printThisMemory: "یہ یاد چھاپیں",
      kept: "محفوظ",
      localOnly: "آپ کی فولیو صرف اسی براؤزر میں محفوظ ہے۔ کچھ بھی اپ لوڈ نہیں ہوتا۔",
      helpTitle: "کیسے دیکھیں",
      helpIntro: "پریس کو چھونے، آزمائے اور ساتھ رکھنے کے لیے بنایا گیا ہے۔",
      helpJourney: "مسلسل تاریخی سفر کے لیے سفر شروع کریں۔ یاد محفوظ کرنے پر اگلی یاد سامنے آتی ہے۔",
      helpFilters: "مراحل، کہانی کے دھاگوں، لوگوں، کردار اور قرآنی حوالوں سے آزادانہ تلاش کریں۔ ہر جوڑ سفر کے دوسرے حصے کھولتا ہے۔",
      helpPrint: "یاد چھاپیں۔ پرچی پریس سے باہر آتی ہے۔",
      helpTear: "پھاڑ کر محفوظ کریں۔ سوراخ کو دائیں کھینچیں، پھر پرچی فولیو میں رکھیں۔ کی بورڈ کے لیے بٹن بھی موجود ہیں۔",
      helpStory: "محفوظ یاد کو مکمل کہانی، جوڑ اور حوالے کے لیے دوبارہ کھولیں۔",
      researchStatus: "تحقیقی نوٹ",
      researchStatusCopy: "یہ وسیع شدہ نسخہ مجموعی تحقیق کو حوالہ کے نقشے کے طور پر استعمال کرتا ہے۔ متنازع تاریخوں کو واضح کیا گیا اور قرآنی تعلق کی قسم لکھی گئی ہے۔",
      comparison: "اصل نسخہ الگ محفوظ ہے",
      progress: "{total} میں سے {count} یادیں محفوظ",
      filterResults: "{count} یادیں ملیں",
      phase: "مرحلہ",
      date: "تاریخ",
      place: "مقام",
      carried: "ساتھ",
      lensIntro: "سفر کو کسی خوبی کے ذریعے دوبارہ دیکھیں۔",
      stampsIntro: "ہر محفوظ یاد ایک نشان چھوڑتی ہے۔",
      helpJourneyTitle: "مسلسل سفر کریں",
      helpFiltersTitle: "جوڑوں کے ساتھ چلیں",
      helpDepthTitle: "پڑھنے کی گہرائی منتخب کریں",
      helpDepth: "خلاصہ مختصر ہے؛ کہانی سیاق و سباق اضافہ کرتی ہے؛ غور و فکر کردار کا دھاگہ اور ایک سوال شامل کرتا ہے۔",
      helpPrintTitle: "یاد چھاپیں",
      helpTearTitle: "پھاڑ کر محفوظ کریں",
      helpStoryTitle: "یاد دوبارہ کھولیں",
      finishJourney: "مکمل کریں",
      cancelPrint: "چھپائی منسوخ کریں",
      tearReceipt: "پرچی پھاڑیں",
      placeInFolio: "فولیو میں رکھیں",
      dropIntoFolio: "فولیو میں چھوڑیں",
      printAgain: "دوبارہ چھاپیں",
      turnPress: "پریس چلائیں",
      tearPaper: "پرچی پھاڑیں",
      keepMemory: "یاد محفوظ کریں",
      almostHome: "قریب پہنچ گئی",
      chooseDepth: "گہرائی منتخب کریں، پھر کہانی چھاپیں۔",
      pressWorking: "پریس کام کر رہی ہے۔ آپ کسی بھی وقت منسوخ کر سکتے ہیں۔",
      dragPerforation: "سوراخ کو کھینچیں—یا بٹن استعمال کریں—تاکہ پرچی پھٹ جائے۔",
      placeReceipt: "پرچی کو اپنی فولیو میں رکھیں۔",
      releaseOverFolio: "یاد محفوظ کرنے کے لیے فولیو پر چھوڑیں۔",
      lessonSafe: "سبق آپ کی فولیو میں محفوظ ہے۔",
      tearReady: "تیار · پھاڑنے کے لیے کھینچیں",
      printCancelled: "چھپائی منسوخ ہو گئی۔ یہ یاد فولیو میں شامل نہیں ہوئی۔",
      receiptTorn: "پرچی پھٹ گئی۔ اسے اپنی فولیو میں رکھیں۔",
      allMemoriesKept: "ہر یاد پہلے ہی آپ کی فولیو میں ہے۔",
      alreadyKept: "یہ یاد پہلے ہی آپ کی فولیو میں محفوظ ہے۔",
      memoryKept: "یاد محفوظ ہو گئی۔ {total} میں سے {count} ساتھ ہیں۔",
      notYetInFolio: "ابھی فولیو میں نہیں پہنچی۔ دوبارہ کھینچ کر دیکھیں۔",
      speechUnsupported: "اس براؤزر میں پڑھ کر سنانا دستیاب نہیں۔",
      memoryRemoved: "یاد فولیو سے ہٹا دی گئی۔",
      confirmClearFolio: "کیا اس براؤزر سے تمام محفوظ یادیں صاف کریں؟",
      folioReset: "آپ کی فولیو ری سیٹ ہو گئی۔",
      journeyStarted: "سفر کا انداز شروع ہوا۔ جاری رکھنے کے لیے ہر پرچی محفوظ کریں یا پچھلا اور اگلا استعمال کریں۔"
    }
  },
  traits: {
    mercy: {
      label: L("Mercy", "رحمت"),
      arabic: "الرحمة",
      translit: "Raḥmah",
      color: "#B65C46",
      note: L("Compassion that protects the vulnerable and restrains power.", "رحمت وہ ہے جو کمزوروں کی حفاظت کرے اور طاقت کو روکے۔")
    },
    courage: {
      label: L("Courage", "بہادری"),
      arabic: "الشجاعة",
      translit: "Shajā‘ah",
      color: "#9A6A35",
      note: L("Steadfastness in speaking truth and facing fear.", "سچ بولنے اور خوف کو برداشت کرنے میں ثابت قدمی۔")
    },
    patience: {
      label: L("Patience", "صبر"),
      arabic: "الصبر",
      translit: "Ṣabr",
      color: "#5D7567",
      note: L("Holding faith through loss, delay, and hardship.", "خسارے، تاخیر اور مشکل میں ایمان کو مضبوط رکھنا۔")
    },
    wisdom: {
      label: L("Wisdom", "حکمت"),
      arabic: "الحكمة",
      translit: "Ḥikmah",
      color: "#6B668C",
      note: L("Choosing the right means in the right moment.", "صحیح وقت میں صحیح طریقہ منتخب کرنا۔")
    },
    justice: {
      label: L("Justice", "انصاف"),
      arabic: "العدل",
      translit: "‘Adl",
      color: "#3F6872",
      note: L("Giving every right its due, without favouritism.", "ہر حقدار کو اس کا حق بغیر کسی طرفداری کے دینا۔")
    },
    trust: {
      label: L("Trustworthiness", "امانت"),
      arabic: "الأمانة",
      translit: "Amānah",
      color: "#857447",
      note: L("Being reliable in speech, responsibility, and trust.", "بات، ذمہ داری اور اعتماد میں وفادار ہونا۔")
    },
    tawakkul: {
      label: L("Trust in Allah", "توکل"),
      arabic: "التوكل",
      translit: "Tawakkul",
      color: "#4F7161",
      note: L("Acting with effort while entrusting the outcome to Allah.", "کوشش کرتے ہوئے نتیجہ اللہ کے سپرد کرنا۔")
    },
    humility: {
      label: L("Humility", "تواضع"),
      arabic: "التواضع",
      translit: "Tawāḍu‘",
      color: "#8A6F7C",
      note: L("Greatness that does not need to exalt itself over others.", "عظمت جو دوسروں پر برتری کے احساس سے محروم ہو۔")
    },
    gratitude: {
      label: L("Gratitude", "شکریہ"),
      arabic: "الشكر",
      translit: "Shukr",
      color: "#A47A36",
      note: L("Recognising blessing and answering it with responsibility.", "نعمت کو پہچاننا اور اس کی ذمہ داری قبول کرنا۔")
    },
    hope: {
      label: L("Hope", "امید"),
      arabic: "الرجاء",
      translit: "Rajā’",
      color: "#587B8B",
      note: L("Keeping the heart oriented toward Allah’s near help.", "دل کو اللہ کی قرب مدد کی طرف رکھنا۔")
    }
  },
  phases: [
    {
      id: "formation",
      number: "I",
      label: L("Formation", "تخلیق"),
      range: L("570–610 CE · Before the revelation", "570–610 عیسوی · وحی سے پہلے"),
      color: "#8A7447",
      startYear: 570,
      endYear: 610,
      theme: L("Character before the Call", "ندائے نبوت سے پہلے کردار")
    },
    {
      id: "first-word",
      number: "II",
      label: L("The First Word", "پہلی وحی"),
      range: L("610–613 CE · The secret call", "610–613 عیسوی · خفیہ دعوت"),
      color: "#A5543E",
      startYear: 610,
      endYear: 613,
      theme: L("Revelation and the first community", "وحی اور پہلا معاشرہ")
    },
    {
      id: "pressure",
      number: "III",
      label: L("Truth Under Pressure", "سچائی کی پرکھ"),
      range: L("613–619 CE · Open call and persecution", "613–619 عیسوی · علانیہ دعوت اور اذیت"),
      color: "#9A5A43",
      startYear: 613,
      endYear: 619,
      theme: L("Faith tested in Makkah", "مکہ میں ایمان کی آزمائش")
    },
    {
      id: "horizon",
      number: "IV",
      label: L("The Wider Horizon", "وسیع اُفق"),
      range: L("619–622 CE · Rejection, comfort and promise", "619–622 عیسوی · ردِ عمل، تسلی اور وعدہ"),
      color: "#587064",
      startYear: 619,
      endYear: 622,
      theme: L("Near help and a new opening", "قرب مدد اور نیا راستہ")
    },
    {
      id: "new-home",
      number: "V",
      label: L("A New Home", "نیا وطن"),
      range: L("622–623 CE · Hijrah and community building", "622–623 عیسوی · ہجرت اور معاشرہ سازی"),
      color: "#536D7A",
      startYear: 622,
      endYear: 623,
      theme: L("From migration to belonging", "ہجرت سے وابستگی تک")
    },
    {
      id: "tested",
      number: "VI",
      label: L("The Community Tested", "معاشرت کا امتحان"),
      range: L("624–630 CE · Identity, trials and diplomacy", "624–630 عیسوی · شناخت، آزمائش اور سفارت"),
      color: "#4F6670",
      startYear: 624,
      endYear: 630,
      theme: L("A community learning to live its values", "ایک معاشرہ اپنی اقدار پر عمل کرتا ہوا")
    },
    {
      id: "completion",
      number: "VII",
      label: L("Mercy & Completion", "رحمت اور تکمیل"),
      range: L("630–632 CE · Victory, farewell and legacy", "630–632 عیسوی · فتح، رخصت اور میراث"),
      color: "#756384",
      startYear: 630,
      endYear: 632,
      theme: L("Power restrained by mercy", "طاقت پر رحمت کی پابندی")
    }
  ],
  threads: [
    {
      id: "formation",
      label: L("Formation & character", "تخلیق اور کردار"),
      description: L("The quiet years that prepared a trust-worthy messenger.", "وہ خاموش سالہے جنہوں نے ایک قابلِ اعتماد رسول کو تیار کیا۔")
    },
    {
      id: "pressure",
      label: L("Faith under pressure", "ایمان کی پرکش"),
      description: L("Truth spoken and preserved amid opposition.", "مخالفت کے درمیان سچ کی بات اور اس کی حفاظت۔")
    },
    {
      id: "journey",
      label: L("Journey & refuge", "سفر اور پناہ"),
      description: L("Movement undertaken for faith, safety and a new beginning.", "ایمان، حفاظت اور نئے آغاز کے لیے سفر۔")
    },
    {
      id: "community",
      label: L("Community & justice", "معاشرہ اور انصاف"),
      description: L("Rights, covenants and the dignity of a shared society.", "حقوق، عہد اور مشترک معاشرے کی عزت۔")
    },
    {
      id: "strategy",
      label: L("Trials & strategy", "آزمائش اور حکمتِ عمل"),
      description: L("Preparation, restraint and wise action under pressure.", "دباؤ میں تیاری، پابندی اور حکمتِ عمل۔")
    },
    {
      id: "mercy",
      label: L("Mercy & completion", "رحمت اور تکمیل"),
      description: L("Victory, forgiveness and the completion of the mission.", "فتح، بخشش اور پیغامِ نبوت کی تکمیل۔")
    }
  ],
  people: {
    aminah: {
      name: L("Aminah bint Wahb", ""),
      arabic: "آمنہ بنت وہب",
      role: L("Mother of the Prophet ﷺ", ""),
      traits: [
        "mercy",
        "patience"
      ]
    },
    halimah: {
      name: L("Ḥalīmah as-Sa‘diyyah", ""),
      arabic: "حلیمہ سعدیہ",
      role: L("The wet nurse who cared for him in the desert", ""),
      traits: [
        "mercy",
        "trust"
      ]
    },
    "abd-al-muttalib": {
      name: L("‘Abd al-Muṭṭalib", ""),
      arabic: "عبد المطلب",
      role: L("His grandfather and early guardian", ""),
      traits: [
        "wisdom",
        "mercy"
      ]
    },
    "abu-talib": {
      name: L("Abū Ṭālib", ""),
      arabic: "ابو طالب",
      role: L("His uncle, guardian and protector", ""),
      traits: [
        "courage",
        "trust",
        "mercy"
      ]
    },
    khadijah: {
      name: L("Khadijah bint Khuwaylid", ""),
      arabic: "خدیجہ بنت خویلد",
      role: L("His first wife and first supporter of the revelation", ""),
      traits: [
        "wisdom",
        "trust",
        "mercy"
      ]
    },
    "abu-bakr": {
      name: L("Abū Bakr aṣ-Ṣiddīq", ""),
      arabic: "ابو بکر صدیق",
      role: L("Closest companion and companion in the Hijrah", ""),
      traits: [
        "courage",
        "trust",
        "tawakkul"
      ]
    },
    ali: {
      name: L("‘Alī ibn Abī Ṭālib", ""),
      arabic: "علی بن ابی طالب",
      role: L("Cousin, son-in-law and early believer", ""),
      traits: [
        "courage",
        "wisdom",
        "justice"
      ]
    },
    umar: {
      name: L("‘Umar ibn al-Khaṭṭāb", ""),
      arabic: "عمر بن خطاب",
      role: L("Early convert and later second caliph", ""),
      traits: [
        "courage",
        "justice",
        "wisdom"
      ]
    },
    hamzah: {
      name: L("Ḥamzah ibn ‘Abd al-Muṭṭalib", ""),
      arabic: "حمزہ بن عبد المطلب",
      role: L("The Prophet’s ﷺ uncle and courageous defender", ""),
      traits: [
        "courage",
        "mercy"
      ]
    },
    bilal: {
      name: L("Bilāl ibn Rabāḥ", ""),
      arabic: "بلال بن رباح",
      role: L("Early believer and the first muezzin", ""),
      traits: [
        "patience",
        "courage",
        "tawakkul"
      ]
    },
    ammar: {
      name: L("‘Ammār ibn Yāsir", ""),
      arabic: "عمار بن یاسر",
      role: L("Endured persecution with his family", ""),
      traits: [
        "patience",
        "courage"
      ]
    },
    sumayyah: {
      name: L("Sumayyah bint Khayyāṭ", ""),
      arabic: "سمیہ بنت خیاط",
      role: L("Mother of ‘Ammār and the first female martyr", ""),
      traits: [
        "courage",
        "patience"
      ]
    },
    khabab: {
      name: L("Khabāb ibn al-Aratt", ""),
      arabic: "خباب بن ارطت",
      role: L("Early believer who endured severe persecution", ""),
      traits: [
        "patience",
        "trust"
      ]
    },
    "ja-far": {
      name: L("Ja‘far ibn Abī Ṭālib", ""),
      arabic: "جعفر بن ابی طالب",
      role: L("Leader of the early migration to Abyssinia", ""),
      traits: [
        "courage",
        "wisdom",
        "humility"
      ]
    },
    uthman: {
      name: L("‘Uthmān ibn ‘Affān", ""),
      arabic: "عثمان بن عفان",
      role: L("Early believer, migrant and later third caliph", ""),
      traits: [
        "humility",
        "trust",
        "gratitude"
      ]
    },
    ruqayyah: {
      name: L("Ruqayyah bint al-Prophet ﷺ", ""),
      arabic: "رقیہ بنت النبی",
      role: L("Daughter of the Prophet ﷺ and early migrant", ""),
      traits: [
        "patience",
        "mercy"
      ]
    },
    musab: {
      name: L("Muṣ‘ab ibn ‘Umayr", ""),
      arabic: "مصعب بن عمیر",
      role: L("Sent to Madinah to teach and prepare the community", ""),
      traits: [
        "wisdom",
        "courage",
        "humility"
      ]
    },
    saad: {
      name: L("Sa‘d ibn Mu‘ādh", ""),
      arabic: "سعد بن معاذ",
      role: L("Ansari leader whose acceptance helped many embrace Islam", ""),
      traits: [
        "justice",
        "courage",
        "trust"
      ]
    },
    "abu-ayyub": {
      name: L("Abū Ayyūb al-Anṣārī", ""),
      arabic: "ابو ایوب انصاری",
      role: L("Host of the Prophet ﷺ after the Hijrah", ""),
      traits: [
        "mercy",
        "humility",
        "trust"
      ]
    },
    "abdullah-masud": {
      name: L("‘Abdullāh ibn Mas‘ūd", ""),
      arabic: "عبداللہ بن مسعود",
      role: L("Early believer and renowned reciter of the قرآن", ""),
      traits: [
        "courage",
        "wisdom",
        "humility"
      ]
    },
    salman: {
      name: L("Ṣalmān al-Fārisī", ""),
      arabic: "سلمان فارسی",
      role: L("Companion whose search for truth and trench idea served Madinah", ""),
      traits: [
        "wisdom",
        "courage",
        "tawakkul"
      ]
    },
    nuaym: {
      name: L("Nu‘aym ibn Mas‘ūd", ""),
      arabic: "نعیم بن مسعود",
      role: L("Used intelligence to help protect Madinah at the Trench", ""),
      traits: [
        "wisdom",
        "courage"
      ]
    },
    aishah: {
      name: L("‘Ā’ishah bint Abī Bakr", ""),
      arabic: "عائشہ بنت ابی بکر",
      role: L("Wife of the Prophet ﷺ and a major transmitter of knowledge", ""),
      traits: [
        "wisdom",
        "courage",
        "justice"
      ]
    },
    fatimah: {
      name: L("Fāṭimah az-Zahrā’", ""),
      arabic: "فاطمہ الزہرا",
      role: L("Daughter of the Prophet ﷺ", ""),
      traits: [
        "mercy",
        "patience",
        "humility"
      ]
    },
    "umm-salamah": {
      name: L("Umm Salamah", ""),
      arabic: "ام سلمہ",
      role: L("Wife of the Prophet ﷺ and a witness of difficult moments", ""),
      traits: [
        "wisdom",
        "patience",
        "trust"
      ]
    },
    "zayd-thabit": {
      name: L("Zayd ibn Thābit", ""),
      arabic: "زید بن ثابت",
      role: L("Young scribe entrusted with recording revelation", ""),
      traits: [
        "trust",
        "wisdom",
        "humility"
      ]
    },
    "kaab-malik": {
      name: L("Ka‘b ibn Mālik", ""),
      arabic: "کعب بن مالک",
      role: L("One of the three whose truthful repentance is remembered in Sūrah at-Tawbah", ""),
      traits: [
        "trust",
        "courage",
        "hope"
      ]
    },
    "abu-sufyan": {
      name: L("Abū Sufyān ibn Ḥarb", ""),
      arabic: "ابو سفیان بن حرب",
      role: L("Quraysh leader who later accepted Islam", ""),
      traits: [
        "wisdom",
        "courage"
      ]
    },
    ikrimah: {
      name: L("‘Ikrimah ibn Abī Jahl", ""),
      arabic: "عکرمہ بن ابی جہل",
      role: L("Son of a leading opponent who later accepted Islam", ""),
      traits: [
        "courage",
        "hope"
      ]
    },
    safiyyah: {
      name: L("Ṣafiyyah bint ‘Abd al-Muṭṭalib", ""),
      arabic: "صفیہ بنت عبد المطلب",
      role: L("The Prophet’s ﷺ aunt, known for courage and loyalty", ""),
      traits: [
        "courage",
        "mercy"
      ]
    },
    hatib: {
      name: L("Ḥāṭib ibn Abī Balta‘ah", ""),
      arabic: "حاطب بن ابی بلتعہ",
      role: L("Envoy to the ruler of Egypt", ""),
      traits: [
        "courage",
        "trust"
      ]
    },
    "abdullah-hudhafah": {
      name: L("‘Abdullāh ibn Ḥudhāfah", ""),
      arabic: "عبداللہ بن حذافہ",
      role: L("Envoy associated with the letter to the Persian ruler", ""),
      traits: [
        "courage",
        "trust"
      ]
    },
    dihyah: {
      name: L("Diḥyah ibn Khalīfah", ""),
      arabic: "دیہیہ بن خلیفہ",
      role: L("Envoy to the Byzantine ruler", ""),
      traits: [
        "wisdom",
        "trust"
      ]
    },
    negus: {
      name: L("an-Najāshī (Negus)", ""),
      arabic: "نجاشی",
      role: L("Ruler of Abyssinia who protected the Muslim migrants", ""),
      traits: [
        "justice",
        "mercy"
      ]
    },
    muqawqis: {
      name: L("al-Muqawqis", ""),
      arabic: "المقوقس",
      role: L("Ruler of Egypt who received a letter from the Prophet ﷺ", ""),
      traits: [
        "wisdom",
        "justice"
      ]
    },
    heraclius: {
      name: L("Heraclius", ""),
      arabic: "ہرقل",
      role: L("Byzantine emperor who received a letter and questioned Abū Sufyān", ""),
      traits: [
        "wisdom",
        "justice"
      ]
    },
    chosroes: {
      name: L("Khosrow II", ""),
      arabic: "خسرو دوم",
      role: L("Sasanian ruler who received a letter from the Prophet ﷺ", ""),
      traits: [
        "wisdom",
        "courage"
      ]
    },
    "al-mundhir": {
      name: L("al-Mundhir ibn Sāwā", ""),
      arabic: "المنذر بن ساوی",
      role: L("Governor of Bahrain who corresponded with the Prophet ﷺ", ""),
      traits: [
        "wisdom",
        "justice"
      ]
    }
  },
  depths: {
    essence: {
      label: L("Essence", "خلاصہ"),
      hint: L("A clear first encounter", "پہلی ملاقات کے لیے واضح خلاصہ"),
      sections: [
        "spark",
        "lesson",
        "quran"
      ]
    },
    story: {
      label: L("Story", "کہانی"),
      hint: L("What happened and why", "کیا ہوا اور کیوں"),
      sections: [
        "spark",
        "story",
        "context",
        "lesson",
        "quran"
      ]
    },
    reflection: {
      label: L("Reflection", "غور و فکر"),
      hint: L("A lesson to carry", "ساتھ رکھنے کے لیے ایک سبق"),
      sections: [
        "spark",
        "story",
        "context",
        "lesson",
        "trait",
        "quran",
        "question",
        "connections"
      ]
    }
  },
  journey: {
    autoAdvanceAfterCollect: true,
    voiceGuideSteps: [
      "welcome",
      "memory",
      "reflection",
      "transition"
    ]
  },
  incidents: [
    {
      id: "arabia-before-islam",
      number: 1,
      phase: "formation",
      title: L("The world before the light", "روشنائی سے پہلے کی دنیا"),
      shortTitle: L("Arabia before Islam", "اسلام سے پہلے کی عرب"),
      date: L("Before 570 CE", "570 عیسوی سے پہلے"),
      place: L("Arabian Peninsula", "جزیرۂ العرب"),
      arabic: "جزيرة العرب",
      translit: "Jazīrat al-‘Arab",
      traits: [
        "wisdom",
        "patience"
      ],
      people: [],
      threads: [
        "formation"
      ],
      spark: L("Before revelation, Arabia was a land of powerful tribes, fragile alliances, poetic brilliance and deep social inequality.", "وحی سے پہلے عرب قبائل کی طاقت، ناپائدار اتحادات، ادبی رواج اور گہری معاشی نابرابری کی سرزمین تھی۔"),
      story: L("Makkah drew pilgrims and traders to the Ka‘bah, while tribal loyalty shaped law, protection and honour. Slavery, insecurity and the mistreatment of vulnerable people were widespread, even as admirable hospitality and courage could also be found.", "مکہ حاجیوں اور تجارتی کارواں کو کعبہ کی طرف کھینچتا تھا، جبکہ قبیلہ کی وفاداری قانون، حفاظت اور عزت کا بنیادی مفہوم تھی۔ غلامی، عدم تحفظ اور کمزور لوگوں کے ساتھ برتاؤ پھیلے ہوئے تھے، اگرچہ مہمان نوازی اور بہادری کی بھی خوبیاں پائی جاتی تھیں۔"),
      context: L("Understanding this world helps us see what the message challenged: not only idolatry, but also the habits that allowed power to crush dignity.", "اس دور کو سمجھنا اس بات کو سمجھنے میں مدد دیتا ہے کہ پیغام نے صرف بت پرستی کو نہیں، بلکہ طاقت کو انسانیت کی عزت مچھلیرے کن عادات کو بھی چیلنج کیا۔"),
      lesson: L("Reform begins by seeing clearly the world that needs to change.", "اصلاح اس دنیا کو واضح نگاہوں سے دیکھنے سے شروع ہوتی ہے جو تبدیلی کی محتاج ہے۔"),
      traitText: L("Wisdom first required an honest understanding of the society into which the message would come.", "حکمت کی پہلی ضرورت اس معاشرے کی سچی سمجھ تھی جس میں پیغام آنا تھا۔"),
      question: L("What injustice have you learned to notice because you refused to accept it as normal?", "کون سا ناانصاف آپ نے معمول سمجھنے سے انکار کرنے کی وجہ سے پہچاننا سیکھا؟"),
      narration: L("Before the revelation, Arabia was a land of strong tribes, fragile alliances and deep social inequality. Makkah was a centre of pilgrimage and trade, but power often crushed the dignity of the vulnerable. The message would challenge both idolatry and the habits that made injustice seem normal.", "وحی سے پہلے عرب قبائل کی طاقت، ناپائدار اتحادات اور گہری معاشی نابرابری کی سرزمین تھی۔ مکہ حج اور تجارت کا مرکز تھا، مگر طاقت اکثر کمزوروں کی عزت کو مچھلیرتی تھی۔ پیغام نے بت پرستی اور ناانصافی کو معمولی بنانے والی عادات دونوں کو چیلنج کیا۔"),
      quran: [
        {
          ref: "30:41",
          surah: "Ar-Rūm",
          surahNumber: 30,
          relationship: "context",
          theme: L("Corruption appearing on land and sea is connected in the قرآن to what people do.", ""),
          url: "https://quran.com/30"
        }
      ],
      source: L("The Sealed Nectar · PDF pp. 8–28", "دی سییلڈ نیکٹر · پی ڈی ایف صفحات 8–28"),
      sourcePages: "8–28",
      researchIds: [
        "E001",
        "MT001"
      ],
      chronologyNote: L("Contextual period; no single date is assigned.", "یہ پس منظر کا دور ہے؛ اس کی کوئی واحد تاریخ نہیں۔"),
      sortYear: 569,
      dateConfidence: "contextual"
    },
    {
      id: "birth-makkah",
      number: 2,
      phase: "formation",
      title: L("A child in Makkah", "مکہ میں ایک بچہ"),
      shortTitle: L("Birth & early care", "ولادت اور ابتدائی دیکھ بھال"),
      date: L("c. 570 CE · Year of the Elephant", "تقریباً 570 عیسوی · عام الفیل"),
      place: L("Makkah", "مکہ"),
      arabic: "الميلاد في مكة",
      translit: "al-Mawlid fī Makkah",
      traits: [
        "mercy",
        "patience",
        "trust"
      ],
      people: [
        "aminah",
        "halimah",
        "abd-al-muttalib",
        "abu-talib"
      ],
      threads: [
        "formation"
      ],
      spark: L("The Prophet Muhammad ﷺ was born in Makkah into Quraysh, in a year remembered through the story of the People of the Elephant.", "نبی محمد ﷺ قریش میں مکہ میں پیدا ہوئے، ایک ایسے سال میں جس کا ذکر اہلِ فیل کی کہانی سے ہوتا ہے۔"),
      story: L("His father died before his birth, and his mother died when he was young. Ḥalīmah cared for him during his early years in the desert; afterward he was sheltered by his grandfather and then by his uncle Abū Ṭālib.", "ان کے والد پیدائش سے پہلے وفات پاچکے تھے اور والدہ ان کے کم عرصے میں انتقال کر گئیں۔ ابتدائی سالوں میں حلیمہ نے ان کی دیکھ بھال کی؛ پھر ان کے دادا اور بعد میں چچا ابو طالب ان کے سرپرست بنے۔"),
      context: L("The early losses and the care that followed form the human setting of a life later marked by concern for orphans, the vulnerable and those without protection.", "ابتدائی خسارے اور ان کے بعد کی دیکھ بھال اس زندگی کے انسانی پس منظر کو سمجھاتی ہے جس میں یتیموں، کمزوروں اور بے سہارا لوگوں کے حقوق کی فکر نمایاں تھی۔"),
      lesson: L("Great purpose can grow from humble beginnings, loss and faithful care.", "عظیم مقصد سادہ آغاز، خسارے اور دیانتداری سے یقییناً نکل سکتا ہے۔"),
      traitText: L("Mercy was not an abstract ideal here; it was first experienced as protection around a vulnerable child.", "رحمت یہاں کوئی مجرد نظریہ نہیں تھی؛ اس کا تجربہ پہلے ایک کمزور بچے کی حفاظت کے طور پر ہوا۔"),
      question: L("Who gave you the care that helped you become who you are?", "کس نے آپ کو وہ دیکھ بھال دی جس نے آپ کو آپ بننے میں مدد دی؟"),
      narration: L("The Prophet Muhammad was born in Makkah around the year 570, remembered through the story of the People of the Elephant. He lost his father before birth and his mother while still young. Care came through Halimah, his grandfather and later his uncle Abu Talib. These experiences of vulnerability and protection form the early setting of a life deeply concerned with mercy.", "نبی محمد ﷺ تقریباً 570 میں مکہ میں پیدا ہوئے، جو اہلِ فیل کی کہانی سے یاد کیا جاتا ہے۔ وہ والد کو پیدائش سے پہلے اور والدہ کو کم عمری میں کھو بیٹھے۔ حلیمہ، ان کے دادا اور بعد میں چچا ابو طالب نے ان کی دیکھ بھال کی۔ یہ تجربات رحمت اور حفاظت کی پہلی تعلیم تھے۔"),
      quran: [
        {
          ref: "105:1–5",
          surah: "Al-Fīl",
          surahNumber: 105,
          relationship: "context",
          theme: L("The Year of the Elephant recalls the protection of Makkah in the year associated with his birth.", ""),
          url: "https://quran.com/105"
        },
        {
          ref: "93:6–8",
          surah: "Aḍ-Ḍuḥā",
          surahNumber: 93,
          relationship: "ethical",
          theme: L("Remembrance of early orphanhood becomes a message of care and honour.", ""),
          url: "https://quran.com/93"
        }
      ],
      source: L("The Sealed Nectar · PDF pp. 37–41", "دی سییلڈ نیکٹر · پی ڈی ایف صفحات 37–41"),
      sourcePages: "37–41",
      researchIds: [
        "E002",
        "E003",
        "MT002",
        "MT003",
        "MT004",
        "MT005"
      ],
      chronologyNote: L("The year is conventionally associated with 570 or 571 CE.", "رواج کے مطابق سال 570 یا 571 عیسوی سے منسوب ہے۔"),
      sortYear: 570,
      dateConfidence: "approximate"
    },
    {
      id: "youth-khadijah",
      number: 3,
      phase: "formation",
      title: L("The trust-worthy years", "امانت کے سال"),
      shortTitle: L("Youth, Al-Fudūl & Khadijah", "نوجوانی، حلفِ فضوّل اور خدیجہ"),
      date: L("c. 595 CE · Before prophethood", "تقریباً 595 عیسوی · نبوت سے پہلے"),
      place: L("Makkah", "مکہ"),
      arabic: "خديجة بنت خويلد",
      translit: "Khadījah bint Khuwaylid",
      traits: [
        "trust",
        "wisdom",
        "gratitude"
      ],
      people: [
        "khadijah",
        "abu-talib"
      ],
      threads: [
        "formation"
      ],
      spark: L("Long before revelation, Muhammad ﷺ became known for honesty, careful judgement and a willingness to help restore rights.", "وحی سے بہت پہلے محمد ﷺ کی صداقت، سنجیدہ فیصلہ کنی اور حق بحال کرنے میں مدد کے لیے شناخت ہو چکی تھی۔"),
      story: L("He worked in trade and was trusted with the caravans of Khadijah, a respected merchant. Their marriage created a home of dignity and support. He was also associated with Ḥilf al-Fuḍūl, an alliance that opposed injustice and protected the vulnerable.", "وہ تجرت میں مصروف تھے اور خدیجہ، ایک معتبر کاروباری خاتون، نے ان کے کارواں انہیں سونپ دیے۔ ان کی شادی عزت اور سہارے کا گھر بنی۔ وہ ظلم کے خلاف اور کمزوروں کی حفاظت کے لیے بننے والے حلفِ فضوّل سے بھی جڑے رہے۔"),
      context: L("These years show the moral formation behind the later message: trust was earned through ordinary work, fair dealing and responsibility before it was tested by public leadership.", "یہ سال بعد کے پیغام کے اخلاقی بنیاد کو دکھاتے ہیں: عوامی قیادت سے پہلے اعتماد روزمرہ کام، منصفانہ لین دین اور ذمہ داری سے حاصل ہوا تھا۔"),
      lesson: L("Character is built in the ordinary duties that no one applauds.", "کردار ان معمولی ذمہ داریوں میں بنتا ہے جنہیں کوئی سروتا نہیں دیتا۔"),
      traitText: L("The title al-Amīn—the trustworthy—was not a slogan; it was a reputation formed before prophethood.", "الأمین یعنی قابلِ اعتماد لقب کوئی نعرہ نہیں تھا؛ یہ نبوت سے پہلے بنی ہوئی شہرت تھی۔"),
      question: L("What ordinary responsibility deserves your most careful honesty today?", "آج کون سی معمولی ذمہ داری آپ کی سب سے دیانتدارانہ صداقت کا حق دار ہے؟"),
      narration: L("Before prophethood, Muhammad worked in trade and became known for honesty and fair judgement. Khadijah entrusted him with her caravans, and their marriage became a home of support and dignity. He also stood with the Hilf al-Fudul, an alliance that opposed injustice. Trustworthiness was built through ordinary work before it was tested by leadership.", "نبوت سے پہلے محمد ﷺ تجرت میں مصروف تھے اور صداقت و منصفانہ فیصلے کے لیے جانے جاتے تھے۔ خدیجہ نے ان کے کارواں انہیں سونپ دیے اور ان کی شادی سہارے و عزت کا گھر بنی۔ وہ حلفِ فضوّل سے بھی جڑے رہے جو ظلم کے خلاف کھڑا ہوتا تھا۔ امانت روزمرہ کام میں بنی، پھر قیادت نے اسے آزمایا۔"),
      quran: [
        {
          ref: "68:4",
          surah: "Al-Qalam",
          surahNumber: 68,
          relationship: "ethical",
          theme: L("The قرآن describes the Prophet ﷺ as a person of great moral character.", ""),
          url: "https://quran.com/68"
        },
        {
          ref: "93:8",
          surah: "Aḍ-Ḍuḥā",
          surahNumber: 93,
          relationship: "ethical",
          theme: L("The orphan’s care and the honouring of responsibility are enduring ethical themes.", ""),
          url: "https://quran.com/93"
        }
      ],
      source: L("The Sealed Nectar · PDF pp. 41–44", "دی سییلڈ نیکٹر · پی ڈی ایف صفحات 41–44"),
      sourcePages: "41–44",
      researchIds: [
        "E004",
        "MT007"
      ],
      chronologyNote: L("Dates for trade, Al-Fudūl and the marriage are approximate.", "تجارت، حلفِ فضوّل اور شادی کی تاریخیں تقریبی ہیں۔"),
      sortYear: 595,
      dateConfidence: "approximate"
    },
    {
      id: "black-stone",
      number: 4,
      phase: "formation",
      title: L("The stone that nearly divided a city", "وہ پتھر جو شہر کو تقسیم کرنے پر تھا"),
      shortTitle: L("The Black Stone", "حجر اسود"),
      date: L("c. 605 CE · Before prophethood", "تقریباً 605 عیسوی · نبوت سے پہلے"),
      place: L("The Ka‘bah, Makkah", "کعبہ، مکہ"),
      arabic: "الحجر الأسود",
      translit: "al-Ḥajar al-Aswad",
      traits: [
        "wisdom",
        "justice",
        "trust"
      ],
      people: [],
      threads: [
        "formation"
      ],
      spark: L("When Quraysh leaders disagreed over who should place the Black Stone during the rebuilding of the Ka‘bah, honour and tribal pride nearly led to violence.", "کعبہ کی تعمیر کے دوران حجر اسود کون رکھے گا، اس پر قریش کے سرداروں کا اختلاف تھا اور عزت و قبیلے کی فخر کے باعث جنگ کے قریب پہنچ گئے۔"),
      story: L("They agreed to let the first person to enter the sanctuary decide. The Prophet ﷺ, known even then for trustworthiness, proposed placing the stone on a cloth so each clan could lift it together, then he set it in place.", "انہوں نے اتفاق کیا کہ ہرلے داخل ہونے والا شخص فیصلہ کرے۔ نبی ﷺ، جو اس وقت بھی امانت کے لیے جانے جاتے تھے، نے بتایا کہ پتھر کپڑے پر رکھا جائے تاکہ ہر قبیلہ مل کر اٹھا سکے، پھر انہوں نے اسے مقام پر رکھا۔"),
      context: L("His solution did not humiliate a rival or allow one clan to claim superiority. It protected dignity while resolving a dangerous dispute.", "ان کے حل نے کسی مخالف کو ذلیل نہیں کیا اور نہ ہی کسی قبیلے کو برتری دلائی۔ اس نے خطرناک اختلاف کو حل کرتے ہوئے عزت کی حفاظت کی۔"),
      lesson: L("Wisdom can turn a confrontation into shared honour.", "حکمت یکدم کے مقابلے کو مشترک عزت میں بدل سکتی ہے۔"),
      traitText: L("Trustworthiness made his proposal acceptable because the parties trusted both his judgement and his fairness.", "امانت نے ان کا مجوزہ قبول پذیر بنایا کیونکہ فریقین ان کے فیصلے اور انصاف دونوں پر اعتماد کرتے تھے۔"),
      question: L("How could you protect someone’s dignity while resolving a disagreement?", "آپ کسی اختلاف کو حل کرتے ہوئے دوسروں کی عزت کی حفاظت کیسے کر سکتے ہیں؟"),
      narration: L("During the rebuilding of the Kaaba, Quraysh leaders argued over who should place the Black Stone. The dispute threatened tribal honour and bloodshed. Muhammad proposed a cloth so every clan could lift the stone together, and then he placed it in its position. The solution protected dignity and turned confrontation into shared honour.", "کعبہ کی تعمیر کے دوران قریش کے سردار حجر اسود کون رکھے گا اس پر بحث کر رہے تھے۔ اختلاف نے عزت اور خون خرابے کا خطر مول لیا۔ محمد ﷺ نے کپڑے کا طریقہ بتایا تاکہ ہر قبیلے مل کر پتھر اٹھا سکے، پھر انہوں نے اسے مقام پر رکھا۔ اس حل نے عزت بچائی اور اختلاف کو مشترک عزت میں بدل دیا۔"),
      quran: [
        {
          ref: "4:58",
          surah: "An-Nisā’",
          surahNumber: 4,
          relationship: "ethical",
          theme: L("Justice and the fulfilment of trusts are enduring قرآنic principles reflected in the story.", ""),
          url: "https://quran.com/4"
        }
      ],
      source: L("The Sealed Nectar · PDF pp. 41–42", "دی سییلڈ نیکٹر · پی ڈی ایف صفحات 41–42"),
      sourcePages: "41–42",
      researchIds: [
        "MT008"
      ],
      chronologyNote: L("Usually placed before prophethood, around 605 CE.", "عام طور پر نبوت سے پہلے، تقریباً 605 عیسوی میں رکھا جاتا ہے۔"),
      sortYear: 605,
      dateConfidence: "approximate"
    },
    {
      id: "first-revelation",
      number: 5,
      phase: "first-word",
      title: L("The first word", "پہلا کلمہ"),
      shortTitle: L("The first revelation", "پہلی وحی"),
      date: L("610 CE · Age 40", "610 عیسوی · چالیس سال کی عمر"),
      place: L("Cave of Ḥirā’, Makkah", "غار حراء، مکہ"),
      arabic: "غار حراء",
      translit: "Ghār Ḥirā’",
      traits: [
        "courage",
        "trust",
        "humility"
      ],
      people: [
        "khadijah",
        "abu-bakr",
        "ali"
      ],
      threads: [
        "formation"
      ],
      spark: L("In the cave of Ḥirā’, the first verses of the قرآن were revealed to the Prophet ﷺ, beginning his mission.", "غار حراء میں نبی ﷺ پر قرآن کی ابتدائی آیتیں نازل ہوئیں اور ان کا مشن شروع ہوگیا۔"),
      story: L("The revelation called to reading, knowledge and the name of the Lord who creates. He returned to Khadijah, who supported and reassured him, and the first believers began to gather around the message.", "وحی نے پڑھنے، علم اور خالق رب کے نام کی طرف بلایا۔ نبی ﷺ خدیجہ کے پاس لوٹے، جنہوں نے انہیں سہارا اور تسلی دی، اور پہلے مومنین پیغام کے گرد جمع ہونے لگے۔"),
      context: L("For years he had withdrawn to reflect on the spiritual state of his society. The mission began with worship, honesty and responsibility—not power.", "سالہا وہ اپنے معاشرے کی معنوی حالت پر غور کرنے کے لیے تنہائی میں گزارتے رہے۔ مشن عبادت، صداقت اور ذمہ داری سے شروع ہوا، طاقت سے نہیں۔"),
      lesson: L("Reformation begins with sincerity, reflection and the courage to receive truth.", "اصلاح خلوص، غور و فکر اور سچ قبول کرنے کے جرأت سے شروع ہوتی ہے۔"),
      traitText: L("Humility appears in the first movement toward knowledge: the mission began with reading, not self-exaltation.", "تواضع پہلی حرکت میں علم کی طرف واضح ہے: مشن خود کو بڑا بنانے سے نہیں، پڑھنے سے شروع ہوا۔"),
      question: L("What truth are you ready to learn before you try to teach it?", "آپ کونسا سچ سیکھنے کے لیے تیار ہیں جسے آپ دوسروں کو سکھانے سے پہلے خود سیکھنا چاہیے؟"),
      narration: L("In the cave of Hira, the first verses of the Quran were revealed to Muhammad. They called to reading, knowledge and the name of the Lord who creates. He returned to Khadijah, who supported and reassured him. The mission began with worship, honesty and responsibility, not power.", "غار حراء میں محمد ﷺ پر قرآن کی پہلی آیتیں نازل ہوئیں۔ انہوں نے پڑھنے، علم اور خالق رب کے نام کی طرف بلایا۔ نبی ﷺ خدیجہ کے پاس لوٹے، جنہوں نے سہارا اور تسلی دی۔ مشن عبادت، صداقت اور ذمہ داری سے شروع ہوا، طاقت سے نہیں۔"),
      quran: [
        {
          ref: "96:1–5",
          surah: "Al-‘Alaq",
          surahNumber: 96,
          relationship: "direct",
          theme: L("The opening revelation begins with reading and the creation of knowledge.", ""),
          url: "https://quran.com/96"
        },
        {
          ref: "68:4",
          surah: "Al-Qalam",
          surahNumber: 68,
          relationship: "ethical",
          theme: L("The قرآن describes the Prophet’s ﷺ great moral character.", ""),
          url: "https://quran.com/68"
        }
      ],
      source: L("The Sealed Nectar · PDF pp. 44–48", "دی سییلڈ نیکٹر · پی ڈی ایف صفحات 44–48"),
      sourcePages: "44–48",
      researchIds: [
        "E005",
        "MT009",
        "MT010"
      ],
      chronologyNote: L("Conventionally dated to 610 CE, when the Prophet ﷺ was forty.", "رواج کے مطابق 610 عیسوی، جب نبی ﷺ کی عمر چالیس سال تھی۔"),
      sortYear: 610,
      dateConfidence: "conventional"
    },
    {
      id: "revelation-pause",
      number: 6,
      phase: "first-word",
      title: L("When the silence felt heavy", "جب خاموشی بھاری لگے"),
      shortTitle: L("The pause & return", "وقتہ اور وحی کی واپسی"),
      date: L("610 CE · Early revelation", "610 عیسوی · ابتدائی وحی"),
      place: L("Makkah", "مکہ"),
      arabic: "انفراج",
      translit: "Infitāj",
      traits: [
        "patience",
        "hope",
        "tawakkul"
      ],
      people: [
        "khadijah"
      ],
      threads: [
        "formation"
      ],
      spark: L("After the first encounter with revelation, a period of silence brought uncertainty and grief before the mission continued.", "پہلی وحی کے بعد خاموشی کا دور غیر یقینی اور غم کا موقع بنا، پھر مشن جاری ہوا۔"),
      story: L("The Prophet ﷺ experienced a pause in revelation and was deeply affected by it. Khadijah remained a source of steadfast support. The revelation returned with instructions to arise, warn and carry the responsibility of the message.", "نبی ﷺ کو وحی میں وقفہ کا تجربہ ہوا جو ان پر گہرا اثر چھوڑا۔ خدیجہ سہارے اور تسلی کا مستقل ذریعہ رہیں۔ وحی دوبارہ آئی اور اٹھنے، ڈرانے اور پیغام کی ذمہ داری اٹھانے کی ہدایت دی گئی۔"),
      context: L("This moment reveals the human cost of revelation and the need for companionship. It also shows that spiritual responsibility is carried with support, not in isolation.", "یہ لمحہ وحی کے انسانی بوجھ اور ساتھ کی ضرورت کو دکھاتا ہے۔ یہ بھی واضح کرتا ہے کہ روحانی ذمہ داری تنہائی میں نہیں، سہارے کے ساتھ اٹھائی جاتی ہے۔"),
      lesson: L("A pause is not always an ending; faith can hold through the silence.", "وقفہ ہمیشہ انجام نہیں ہوتا؛ ایمان خاموشی کو بھی سنبھال سکتا ہے۔"),
      traitText: L("Hope here is quiet: continuing to trust when experience offers no immediate sign.", "یہاں امید خاموش ہے: تجربے میں فوری علامت نہ ملے تو بھی اعتماد جاری رکھنا۔"),
      question: L("Where do you need to trust that a difficult pause is not the end of the story?", "آپ کو کہاں اعتماد کرنے کی ضرورت ہے کہ مشکل وقفہ کہانی کا انجام نہیں؟"),
      narration: L("After the first revelation, a period of silence brought uncertainty and grief. Khadijah remained steadfast in her support. Revelation returned with instructions to arise and warn. This moment teaches that a pause is not always an ending, and that spiritual responsibility is carried with faithful companionship.", "پہلی وحی کے بعد خاموشی کا دور غیر یقینی اور غم بھرا تھا۔ خدیجہ پابند سہارے کی مستقل ذریعہ رہیں۔ وحی اٹھنے اور ڈرانے کی ہدایت کے ساتھ لوٹی۔ یہ لمحہ سکھاتا ہے کہ وقفہ ہمیشہ انجام نہیں، اور روحانی ذمہ داری وفادار ساتھ کے ساتھ اٹھائی جاتی ہے۔"),
      quran: [
        {
          ref: "74:1–7",
          surah: "Al-Muddaththir",
          surahNumber: 74,
          relationship: "context",
          theme: L("The call to arise and warn is associated in tradition with the resumption of the mission.", ""),
          url: "https://quran.com/74"
        },
        {
          ref: "73:1–10",
          surah: "Al-Muzzammil",
          surahNumber: 73,
          relationship: "context",
          theme: L("Night prayer, patience and bearing the word are themes of spiritual preparation.", ""),
          url: "https://quran.com/73"
        }
      ],
      source: L("The Sealed Nectar · PDF pp. 45–48", "دی سییلڈ نیکٹر · پی ڈی ایف صفحات 45–48"),
      sourcePages: "45–48",
      researchIds: [
        "E006"
      ],
      chronologyNote: L("Placed immediately after the first revelation; exact interval is not fixed.", "پہلی وحی کے فوراً بعد رکھا گیا ہے؛ وقفے کی مدت متعین نہیں۔"),
      sortYear: 610,
      dateConfidence: "approximate"
    },
    {
      id: "secret-call",
      number: 7,
      phase: "first-word",
      title: L("A community formed quietly", "خاموشی میں بنتا معاشرہ"),
      shortTitle: L("The secret call", "خفیہ دعوت"),
      date: L("610–613 CE · The secret call", "610–613 عیسوی · خفیہ دعوت"),
      place: L("Makkah", "مکہ"),
      arabic: "دار الأرقم",
      translit: "Dār al-Arqam",
      traits: [
        "trust",
        "mercy",
        "wisdom"
      ],
      people: [
        "khadijah",
        "abu-bakr",
        "ali",
        "abdullah-masud",
        "bilal"
      ],
      threads: [
        "formation"
      ],
      spark: L("The first Muslims were formed through private teaching, prayer and a close circle of trust before the call became public.", "پہلے مسلمان علانیہ دعوت سے پہلے نجی تعلیم، نماز اور اعتماد کے مضبوط دائرے کے ذریعے تیار ہوئے۔"),
      story: L("Khadijah, Abū Bakr, ‘Alī and other early believers embraced the message. The house of al-Arqam became a place to learn the قرآن, pray and support one another. The community grew quietly across different backgrounds.", "خدیجہ، ابو بکر، علی اور دوسرے ابتدائی مومن پیغام قبول کر گئے۔ دار الارقم قرآن سیکھنے، نماز پڑھنے اور ایک دوسرے کی مدد کے مرکز بن گیا۔ معاشرہ مختلف پس منظر کے لوگوں کے درمیان خاموشی سے بڑھا۔"),
      context: L("Secret teaching gave the small community time to understand the message and build bonds of faith before public hostility intensified.", "خفیہ تعلیم نے چھوٹے معاشرے کو پیغام سمجھنے اور علانیہ دشمنی سے پہلے ایمان کے تعلقات بنانے کا وقت دیا۔"),
      lesson: L("Strong communities are often built through patient, unseen faithfulness.", "مضبوط معاشرہ اکثر صبر اور نظر آمدید وفاداری سے بنتا ہے۔"),
      traitText: L("Trust turned a collection of believers into a community capable of bearing responsibility together.", "اعتماد نے مومنوں کے مجموعے کو ایسا معاشرہ بنا دیا جو مل کر ذمہ داری اٹھا سکے۔"),
      question: L("What quiet act of faithfulness is strengthening your community now?", "آج کون سا خاموش عملِ وفاداری آپ کے معاشرے کو مضبوط کر رہا ہے؟"),
      narration: L("The first Muslims were formed through private teaching, prayer and a close circle of trust. Khadijah, Abu Bakr, Ali and other early believers embraced the message. The house of al-Arqam became a place to learn and support one another. Strong communities are often built through patient, unseen faithfulness.", "پہلے مسلمان نجی تعلیم، نماز اور اعتماد کے مضبوط دائرے سے تیار ہوئے۔ خدیجہ، ابو بکر، علی اور دوسرے ابتدائی مومن پیغام قبول کر گئے۔ دار الارقم سیکھنے اور مدد کا مرکز بنا۔ مضبوط معاشرہ اکثر صبر اور نظر آمدید وفاداری سے بنتا ہے۔"),
      quran: [
        {
          ref: "26:214",
          surah: "Ash-Shu‘arā’",
          surahNumber: 26,
          relationship: "context",
          theme: L("The command to warn close kin belongs to the wider movement from private formation to public proclamation.", ""),
          url: "https://quran.com/26"
        },
        {
          ref: "15:94",
          surah: "Al-Ḥijr",
          surahNumber: 15,
          relationship: "context",
          theme: L("The قرآن commands the proclamation of the message openly.", ""),
          url: "https://quran.com/15"
        }
      ],
      source: L("The Sealed Nectar · PDF pp. 48–52", "دی سییلڈ نیکٹر · پی ڈی ایف صفحات 48–52"),
      sourcePages: "48–52",
      researchIds: [
        "E007",
        "MT011"
      ],
      chronologyNote: L("The secret call is generally placed in the first three years after revelation.", "خفیہ دعوت عام طور پر وحی کے پہلے تین سالوں میں رکھی جاتی ہے۔"),
      sortYear: 610,
      dateConfidence: "approximate"
    },
    {
      id: "mount-safa",
      number: 8,
      phase: "pressure",
      title: L("A warning from the mountain", "پہاڑ سے ایک انتباہ"),
      shortTitle: L("Mount aṣ-Ṣafā", "جبل صفا"),
      date: L("c. 613 CE · The open call", "تقریباً 613 عیسوی · علانیہ دعوت"),
      place: L("Mount aṣ-Ṣafā, Makkah", "جبل صفا، مکہ"),
      arabic: "جبل الصفا",
      translit: "Jabal aṣ-Ṣafā",
      traits: [
        "courage",
        "trust",
        "wisdom"
      ],
      people: [
        "abu-talib",
        "khadijah"
      ],
      threads: [
        "pressure"
      ],
      spark: L("The Prophet ﷺ called the Quraysh to worship Allah alone, appealing to the trust they had placed in his honesty.", "نبی ﷺ نے قریش کو اللہ کی عبادت کی طرف بلایا اور ان کی دیانت پر اعتماد کا حوالہ دیا۔"),
      story: L("He gathered the tribes and warned them of a serious accountability, calling them away from idolatry. The call challenged the religious and social order of Makkah and met rejection and hostility.", "انہوں نے قبائل کو جمع کیا اور شدید حساب کا انتباہ دیا، بت پرستی سے واپس بلاتے ہوئے۔ یہ دعوت مکہ کے مذہبی و معاشرتی نظام کو چیلنج کرتی تھی اور رد و مخالفت کا سامنا کر گیا۔"),
      context: L("The public message threatened the authority of those who benefited from the existing religious system. His credibility before prophethood gave weight to his warning.", "علانیہ پیغام نے ان لوگوں کی اقتدار کو خطر میں ڈالا جو موجودہ مذہبی نظام سے فائدہ اٹھاتے تھے۔ نبوت سے پہلے ان کی شہرت نے انتباہ کو وزن دیا۔"),
      lesson: L("Speaking truth may cost acceptance, but sincerity gives words lasting weight.", "سچ بولنا قبولیت کی قیمت مول لے سکتا ہے، مگر خلوص الفاظ کو دائمی وزن دیتا ہے۔"),
      traitText: L("Courage here was not aggression; it was calm speech in the face of a hostile crowd.", "یہاں بہادری جارحیت نہیں تھی؛ دشمن مجمع کے سامنے پُرسکون گفتگو تھی۔"),
      question: L("When has speaking gently required more courage than staying silent?", "کب نرمی سے بولنے کے لیے خاموش رہنے سے زیادہ بہادری کی ضرورت پیش آئی؟"),
      narration: L("On Mount Safa, the Prophet called Quraysh to worship Allah alone. He appealed to their trust in his honesty and warned them of accountability. The message challenged the religious and social order of Makkah and met rejection. Courage here was calm speech in the face of hostility.", "جبل صفا پر نبی ﷺ نے قریش کو اللہ کی عبادت کی طرف بلایا۔ انہوں نے اپنی دیانت پر اعتماد کا حوالہ دیا اور حساب کا انتباہ کیا۔ پیغام نے مکہ کے نظام کو چیلنج کیا اور ردِ عمل ملا۔ یہاں بہادری دشمنی کے سامنے پُرسکون گفتگو تھی۔"),
      quran: [
        {
          ref: "26:214",
          surah: "Ash-Shu‘arā’",
          surahNumber: 26,
          relationship: "direct",
          theme: L("Warn your close community: a direct connection to the public appeal.", ""),
          url: "https://quran.com/26"
        },
        {
          ref: "111:1–5",
          surah: "Al-Masad",
          surahNumber: 111,
          relationship: "context",
          theme: L("The opposition of Abū Lahab and his household forms part of the wider hostile response.", ""),
          url: "https://quran.com/111"
        }
      ],
      source: L("The Sealed Nectar · PDF pp. 52–55", "دی سییلڈ نیکٹر · پی ڈی ایف صفحات 52–55"),
      sourcePages: "52–55",
      researchIds: [
        "E008",
        "E009",
        "MT012"
      ],
      chronologyNote: L("The open call is generally placed around 613 CE, not 617 CE.", "علانیہ دعوت عام طور پر 613 عیسوی میں رکھی جاتی ہے، 617 میں نہیں۔"),
      sortYear: 613,
      dateConfidence: "approximate"
    },
    {
      id: "persecution",
      number: 9,
      phase: "pressure",
      title: L("Faith carried through the fire", "آگ کے اوپر تھامے گیا ایمان"),
      shortTitle: L("Persecution of the believers", "مومنوں پر اذیت"),
      date: L("c. 614–615 CE · Early persecution", "تقریباً 614–615 عیسوی · ابتدائی اذیت"),
      place: L("Makkah", "مکہ"),
      arabic: "بلال بن رباح",
      translit: "Bilāl ibn Rabāḥ",
      traits: [
        "patience",
        "courage",
        "mercy"
      ],
      people: [
        "bilal",
        "ammar",
        "sumayyah",
        "khabab",
        "abu-bakr"
      ],
      threads: [
        "pressure"
      ],
      spark: L("As the message spread, vulnerable believers faced ridicule, boycott, torture and pressure to abandon their faith.", "پیغام پھیلتے ہوئے کمزور مومنوں کو تمسخر، بہیم بائیچ، اذیت اور ایمان چھوڑنے کا دباؤ سامنا کرنا پڑا۔"),
      story: L("Bilāl, ‘Ammār, Sumayyah and others endured severe persecution. The Prophet ﷺ offered comfort and prayer, while believers supported one another. Sumayyah’s steadfastness became an enduring example of courage.", "بلال، عمار، سمیہ اور دوسروں نے شدید اذیت جھیلی۔ نبی ﷺ نے تسلی اور دعا دی، اور مومن ایک دوسرے کے ساتھ کھڑے رہے۔ سمیہ کی ثابت قدمی بہادری کی یادگار مثال بن گئی۔"),
      context: L("Persecution exposed the weakness of a social order that could protect status but not conscience. It also revealed the strength of a community bound by faith rather than tribal power.", "اذیت نے ایک ایسے نظام کی کمزوری دکھائی جو مرتبہ بچا سکتا تھا مگر ضمیر نہیں۔ اس نے ایسے معاشرے کی طاقت بھی دکھائی جو قبائلی طاقت کے بجائے ایمان سے جڑا تھا۔"),
      lesson: L("Faith can be tested where power is greatest, yet conscience need not surrender.", "ایمان وہاں آزمایا جا سکتا ہے جہاں طاقت سب سے زیادہ ہو، مگر ضمیر کو ہارنا ضروری نہیں۔"),
      traitText: L("Patience was not passive weakness; it was the resolve to remain faithful under pressure.", "صبر غیر فعال کمزوری نہیں تھا؛ یہ دباؤ میں ایمان پر قائم رہنے کا ارادہ تھا۔"),
      question: L("What principle would you want to preserve even if it cost you comfort or approval?", "آپ کون سا اصول حفظ کرنا چاہیں گے اگر اس کے لیے آسانی یا قبولیت قربان کرنی پڑے؟"),
      narration: L("As the message spread, vulnerable believers faced torture and pressure to abandon their faith. Bilal, Ammar, Sumayyah and others endured severe persecution. The Prophet offered comfort and prayer, and the believers supported one another. Patience here was the resolve to remain faithful under pressure.", "پیغام پھیلتے ہوئے کمزور مومنوں کو اذیت اور ایمان چھوڑنے کا دباؤ سامنا کرنا پڑا۔ بلال، عمار، سمیہ اور دوسروں نے شدید اذیت جھیلی۔ نبی ﷺ نے تسلی و دعا دی اور مومن ایک دوسرے کے ساتھ کھڑے رہے۔ صبر یہاں دباؤ میں ایمان پر قائم رہنے کا ارادہ تھا۔"),
      quran: [
        {
          ref: "85:4–10",
          surah: "Al-Burūj",
          surahNumber: 85,
          relationship: "ethical",
          theme: L("The People of the Trench are remembered for faith under persecution.", ""),
          url: "https://quran.com/85"
        },
        {
          ref: "29:2–3",
          surah: "Al-‘Ankabūt",
          surahNumber: 29,
          relationship: "ethical",
          theme: L("Believers are tested so that their truthfulness and patience become visible.", ""),
          url: "https://quran.com/29"
        },
        {
          ref: "16:106",
          surah: "An-Naḥl",
          surahNumber: 16,
          relationship: "context",
          theme: L("The قرآن distinguishes coercion from the heart’s willing rejection of faith.", ""),
          url: "https://quran.com/16"
        }
      ],
      source: L("The Sealed Nectar · PDF pp. 55–63", "دی سییلڈ نیکٹر · پی ڈی ایف صفحات 55–63"),
      sourcePages: "55–63",
      researchIds: [
        "E010",
        "MT013"
      ],
      chronologyNote: L("Persecution intensified over several years; this memory represents the early Makkan period.", "اذیت کئی سالوں میں شدت اختیار کر گئی؛ یہ یاد ابتدائی مکّی دور کی نمائندہ ہے۔"),
      sortYear: 614,
      dateConfidence: "approximate"
    },
    {
      id: "abyssinia",
      number: 10,
      phase: "pressure",
      title: L("A road beyond Makkah", "مکہ سے باہر ایک راستہ"),
      shortTitle: L("Migration to Abyssinia", "حبشہ کی طرف ہجرت"),
      date: L("c. 615 CE · 5th year of prophethood", "تقریباً 615 عیسوی · نبوت کا پانچواں سال"),
      place: L("Makkah → Abyssinia", "مکہ ← حبشہ"),
      arabic: "الهجرة إلى الحبشة",
      translit: "al-Hijrah ilā al-Ḥabashah",
      traits: [
        "patience",
        "courage",
        "tawakkul"
      ],
      people: [
        "ja-far",
        "uthman",
        "ruqayyah",
        "negus"
      ],
      threads: [
        "journey"
      ],
      spark: L("As persecution intensified, a small group of Muslims migrated to Abyssinia seeking safety under a just ruler.", "اذیت بڑھنے پر مسلمانوں کا ایک چھوٹا گروہ حبشہ کے منصف حکمراں کے پاس حفاظت کی خاطر ہجرت کر گیا۔"),
      story: L("The migration protected worship and preserved the community. Quraysh later sent envoys to demand their return, but Ja‘far spoke about Islam and the ruler refused to hand the migrants over.", "ہجرت نے عبادت کی حفاظت کی اور معاشرہ کو محفوظ رکھا۔ بعد میں قریش نے واپسی کا مطالبہ کرنے کے لیے ایلچی بھیجے، مگر جعفر نے اسلام کی وضاحت کی اور حکمراں نے مہاجرین کو واپس کرنے سے انکار کیا۔"),
      context: L("The journey showed that faith can require practical sacrifice, trust in Allah and confidence in justice beyond one’s own tribe.", "سفر نے دکھایا کہ ایمان کے لیے عملی قربانی، اللہ پر توکل اور اپنے قبیلے سے باہر انصاف پر اعتماد ضروری ہو سکتا ہے۔"),
      lesson: L("Courage sometimes means leaving familiarity to protect what is sacred.", "بہادری کبھی مقدس کو بچانے کے لیے مانوس ماحول کو چھوڑ دینا ہے۔"),
      traitText: L("Trust in Allah was joined to planning, companionship and a willingness to cross an uncertain sea.", "اللہ پر توکل منصوبہ بندی، ساتھیوں اور غیر یقینی سمندر طے کرنے کی رضا مندی سے جڑا تھا۔"),
      question: L("What familiar thing might you need to leave behind to protect your principles?", "اپنے اصولوں کی حفاظت کے لیے آپ کو کون سی مانوس چیز چھوڑنی پڑ سکتی ہے؟"),
      narration: L("As persecution intensified, a small group of Muslims migrated to Abyssinia. The journey protected worship and preserved the community. Ja‘far explained Islam to the ruler, who refused to surrender the migrants. Courage meant leaving familiarity and trusting Allah through an uncertain sea.", "اذیت بڑھنے پر مسلمانوں کا چھوٹا گروپ حبشہ ہجرت کر گیا۔ سفر نے عبادت اور معاشرے کی حفاظت کی۔ جعفر نے اسلام کی وضاحت کی اور حکمراں نے مہاجرین واپس کرنے سے انکار کیا۔ بہادری کا مطلب مانوس ماحول چھوڑنا اور غیر یقینی سمندر پر اللہ پر بھروسا کرنا تھا۔"),
      quran: [
        {
          ref: "16:41",
          surah: "An-Naḥl",
          surahNumber: 16,
          relationship: "ethical",
          theme: L("Those who migrate after persecution are remembered in the قرآن.", ""),
          url: "https://quran.com/16"
        },
        {
          ref: "39:10",
          surah: "Az-Zumar",
          surahNumber: 39,
          relationship: "ethical",
          theme: L("Patience is promised a reward without measure.", ""),
          url: "https://quran.com/39"
        },
        {
          ref: "19:16–33",
          surah: "Maryam",
          surahNumber: 19,
          relationship: "context",
          theme: L("Ja‘far recited the opening of Sūrah Maryam before the ruler, as reported in the Sīrah.", ""),
          url: "https://quran.com/19"
        }
      ],
      source: L("The Sealed Nectar · PDF pp. 63–67", "دی سییلڈ نیکٹر · پی ڈی ایف صفحات 63–67"),
      sourcePages: "63–67",
      researchIds: [
        "E011",
        "MT014"
      ],
      chronologyNote: L("The first migration is generally placed in the fifth year of prophethood, around 615 CE.", "پہلی ہجرت عام طور پر نبوت کے پانچویں سال، تقریباً 615 عیسوی میں رکھی جاتی ہے۔"),
      sortYear: 615,
      dateConfidence: "approximate"
    },
    {
      id: "hamzah-umar",
      number: 11,
      phase: "pressure",
      title: L("Two hearts turned toward the truth", "دو دل سچ کی طرف مڑے"),
      shortTitle: L("Ḥamzah & ‘Umar", "حمزہ اور عمر"),
      date: L("c. 616 CE · Makkan period", "تقریباً 616 عیسوی · مکّی دور"),
      place: L("Makkah", "مکہ"),
      arabic: "حمزة وعمر",
      translit: "Ḥamzah wa ‘Umar",
      traits: [
        "courage",
        "justice",
        "wisdom"
      ],
      people: [
        "hamzah",
        "umar",
        "khabab",
        "abu-bakr"
      ],
      threads: [
        "pressure"
      ],
      spark: L("The acceptance of Ḥamzah and ‘Umar strengthened the Muslim community and changed the confidence of its public presence.", "حمزہ اور عمر کا اسلام قبول کرنا مسلم معاشرے کو مضبوط کیا اور اس کی علانیہ موجودگی میں اعتماد بڑھا دیا۔"),
      story: L("Ḥamzah accepted Islam after witnessing the mistreatment of the Prophet ﷺ. ‘Umar’s acceptance followed a personal encounter with the قرآن and guidance to the Prophet ﷺ. Both became forceful defenders and leaders.", "حمزہ نبی ﷺ کے ساتھ بدسلوکی دیکھنے کے بعد اسلام لائے۔ عمر کا اسلام قرآن کے ساتھ ذاتی ملاقات اور نبی ﷺ تک پہنچنے کی رہنمائی کے بعد ہوا۔ دونوں طاقتور حامی اور رہنما بن گئے۔"),
      context: L("Their conversion did not remove persecution, but it showed that transformation could cross even the strongest lines of opposition.", "ان کے اسلام نے اذیت ختم نہیں کی، مگر یہ دکھا دیا کہ تبدیلی مخالفت کے مضبوط ترین حدود کو بھی پار کر سکتی ہے۔"),
      lesson: L("Hearts can change suddenly, but a changed heart must become a changed responsibility.", "دل اچانک بدل سکتے ہیں، مگر بدلا ہوا دل بدلی ہوئی ذمہ داری بننا چاہیے۔"),
      traitText: L("Courage after conversion meant using strength to protect truth rather than dominate others.", "اسلام کے بعد بہادری کا مطلب طاقت کو دوسروں پر غلبے کے بجائے سچ کی حفاظت میں استعمال کرنا تھا۔"),
      question: L("What change in your belief is asking to become a change in your responsibility?", "آپ کے ایمان میں کون سی تبدیلی آپ کی ذمہ داری میں تبدیلی کا مطالبہ کر رہی ہے؟"),
      narration: L("The acceptance of Hamzah and Umar strengthened the Muslim community. Hamzah accepted Islam after witnessing the Prophet’s mistreatment. Umar’s heart changed through an encounter with the Quran and guidance to the Prophet. Both became defenders and leaders. A changed heart must become a changed responsibility.", "حمزہ اور عمر کا اسلام مسلم معاشرے کو مضبوط کیا۔ حمزہ نبی ﷺ کے ساتھ بدسلوکی دیکھ کر اسلام لائے۔ عمر کا دل قرآن کی ملاقات اور نبی ﷺ تک رہنمائی سے بدلا۔ دونوں حامی اور رہنما بنے۔ بدلا دل بدلی ذمہ داری بننا چاہیے۔"),
      quran: [
        {
          ref: "20:1–8",
          surah: "Ṭā-Hā",
          surahNumber: 20,
          relationship: "context",
          theme: L("The story of Moses and the call near the fire is associated in tradition with ‘Umar’s acceptance, not as a direct historical reference.", ""),
          url: "https://quran.com/20"
        }
      ],
      source: L("The Sealed Nectar · PDF pp. 69–72", "دی سییلڈ نیکٹر · پی ڈی ایف صفحات 69–72"),
      sourcePages: "69–72",
      researchIds: [
        "E012",
        "MT015",
        "MT016"
      ],
      chronologyNote: L("Usually placed before the social boycott, around the sixth year of prophethood.", "عام طور پر معاشی بائیچ سے پہلے، نبوت کے چھٹے سال کے قریب رکھا جاتا ہے۔"),
      sortYear: 616,
      dateConfidence: "approximate"
    },
    {
      id: "boycott",
      number: 12,
      phase: "pressure",
      title: L("The long silence of the boycott", "بائیچ کی طویل خاموشی"),
      shortTitle: L("The boycott of Banū Hāshim", "بنو ہاشم کا بائیچ"),
      date: L("c. 617–619 CE · The boycott", "تقریباً 617–619 عیسوی · معاشی بائیچ"),
      place: L("Makkah", "مکہ"),
      arabic: "المقاطعة",
      translit: "Al-Muqāṭa‘ah",
      traits: [
        "patience",
        "tawakkul",
        "wisdom"
      ],
      people: [
        "abu-talib",
        "khadijah"
      ],
      threads: [
        "pressure"
      ],
      spark: L("Quraysh imposed a social and economic boycott on the Prophet ﷺ, Banū Hāshim and their allies, hoping to force them to withdraw the message.", "قریش نے نبی ﷺ، بنو ہاشم اور ان کے حامیوں پر معاشی و معاشرتی بائیچ لگایا تاکہ وہ پیغام واپس لے لیں۔"),
      story: L("For years the families endured isolation, scarcity and pressure. Abu Talib continued to protect the Prophet ﷺ, while the believers held to faith through deprivation and uncertainty.", "سالہا خاندانوں نے اجتناب، قلت اور دباؤ برداشت کیا۔ ابو طالب نبی ﷺ کی حفاظت جاری رکھتے رہے اور مومنون نے کمی و غیر یقینی میں ایمان مضبوط رکھا۔"),
      context: L("The boycott attacked the basic means of survival. It showed that steadfastness could be collective and costly, not merely a private spiritual attitude.", "بائیچ نے بقائے معاش کے بنیادی ذرائع کو نشانہ بنایا۔ اس نے دکھایا کہ ثابت قدمی اجتماعی اور مہنگی بھی ہو سکتی ہے، صرف ذاتی معنوی رویے کا نہیں۔"),
      lesson: L("Patience can be a shared discipline when a whole community refuses to abandon its conscience.", "جب پورا معاشرہ اپنے ضمیر سے دست بردار ہونے سے انکار کرے تو صبر مشترک نظم و ضبط بن سکتا ہے۔"),
      traitText: L("Trust in Allah did not remove planning and endurance; it gave them a horizon beyond immediate relief.", "اللہ پر توکل نے منصوبہ بندی اور برداشت ختم نہیں کی؛ اس نے فوری راحت سے آگے کا افق دیا۔"),
      question: L("What long-term commitment are you willing to sustain when immediate relief is absent?", "فوری راحت نہ ملنے پر آپ کونسی طویل مدت کی پابندی برقرار رکھنے کے لیے تیار ہیں؟"),
      narration: L("Quraysh imposed a social and economic boycott on the Prophet, Banu Hashim and their allies. For years the families endured isolation and scarcity. Abu Talib continued his protection, and the believers held to faith. Patience became a shared discipline when the whole community refused to abandon its conscience.", "قریش نے نبی ﷺ، بنو ہاشم اور ان کے حامیوں پر معاشی و معاشرتی بائیچ لگایا۔ سالہا خاندانوں نے اجتناب اور قلت جھیلی۔ ابو طالب حفاظت جاری رکھتے رہے اور مومن ایمان پر قائم رہے۔ پورے معاشرے کے ضمیر سے نہ ہٹنے پر صبر مشترک نظم و ضبط بنا۔"),
      quran: [
        {
          ref: "6:34",
          surah: "Al-An‘ām",
          surahNumber: 6,
          relationship: "ethical",
          theme: L("Earlier messengers faced denial and harm, yet remained patient until Allah’s help came.", ""),
          url: "https://quran.com/6"
        },
        {
          ref: "93:5",
          surah: "Aḍ-Ḍuḥā",
          surahNumber: 93,
          relationship: "context",
          theme: L("The reassurance that the Lord has not abandoned the Prophet ﷺ speaks into the experience of pressure.", ""),
          url: "https://quran.com/93"
        }
      ],
      source: L("The Sealed Nectar · PDF pp. 75–79", "دی سییلڈ نیکٹر · پی ڈی ایف صفحات 75–79"),
      sourcePages: "75–79",
      researchIds: [
        "E013",
        "MT017"
      ],
      chronologyNote: L("Generally placed in the seventh to tenth years of prophethood.", "عام طور پر نبوت کے ساتویں سے دسویں سال کے درمیان رکھا جاتا ہے۔"),
      sortYear: 617,
      dateConfidence: "approximate"
    },
    {
      id: "year-of-grief",
      number: 13,
      phase: "pressure",
      title: L("When the protectors were gone", "جب سرپرست چلے گئے"),
      shortTitle: L("The Year of Grief", "عام الحزن"),
      date: L("c. 619 CE · 10th year of prophethood", "تقریباً 619 عیسوی · نبوت کا دسواں سال"),
      place: L("Makkah", "مکہ"),
      arabic: "عام الحزن",
      translit: "‘Ām al-Ḥuzn",
      traits: [
        "patience",
        "mercy",
        "hope"
      ],
      people: [
        "khadijah",
        "abu-talib"
      ],
      threads: [
        "pressure"
      ],
      spark: L("Within a short period, Abū Ṭālib and Khadijah died, leaving the Prophet ﷺ deeply grieved and less protected.", "مختصر عرصے میں ابو طالب اور خدیجہ وفات پا گئیں، جس سے نبی ﷺ گہرے غم میں اور کم حفاظت میں رہ گئے۔"),
      story: L("Abu Talib had provided tribal protection; Khadijah had been his closest source of emotional support. The losses came amid intensified opposition and forced a new search for safety and opening.", "ابو طالب قبائلی حفاظت فراہم کرتے تھے؛ خدیجہ ان کی قریب ترین معنوی سہارا تھیں۔ یہ خسارے شدید مخالفت کے دوران آئے اور نئے تحفظ و راستے کی تلاش کو مجبور کیا۔"),
      context: L("This was a turning point in the Makkan mission. Grief, vulnerability and reliance on Allah became part of the road toward Ṭā’if and Madinah.", "یہ مکّی مشن کا موڑ تھا۔ غم، کمزوری اور اللہ پر اعتماد طائف اور مدینے کے راستے کا حصہ بن گئے۔"),
      lesson: L("Faith does not remove grief; it gives the heart a way to carry it.", "ایمان غم دور نہیں کرتا؛ یہ دل کو اسے اٹھانے کا راستہ دیتا ہے۔"),
      traitText: L("Patience is not the absence of sorrow, but steadfastness within it.", "صبر غم کی غیر موجودگی نہیں، بلکہ غم کے اندر ثابت قدمی ہے۔"),
      question: L("What helps you carry grief without losing trust?", "اعتماد کھوئے بغیر غم اٹھانے میں آپ کی کیا مدد کرتا ہے؟"),
      narration: L("Within a short period, Abu Talib and Khadijah died. The Prophet was deeply grieved and less protected. Their losses came amid intensified opposition and pushed the search toward Taif and Madinah. Faith does not remove grief; it gives the heart a way to carry it.", "مختصر عرصے میں ابو طالب اور خدیجہ وفات پا گئیں۔ نبی ﷺ گہرے غم میں اور کم حفاظت میں تھے۔ یہ خسارے شدید مخالفت کے دوران آئے اور طائف و مدینے کی طرف تلاش کو مجبور کر گئے۔ ایمان غم دور نہیں کرتا؛ یہ دل کو اسے اٹھانے کا راستہ دیتا ہے۔"),
      quran: [
        {
          ref: "93:6–11",
          surah: "Aḍ-Ḍuḥā",
          surahNumber: 93,
          relationship: "context",
          theme: L("Divine comfort after loss and the remembrance of the Prophet’s ﷺ early orphanhood.", ""),
          url: "https://quran.com/93"
        },
        {
          ref: "2:155–157",
          surah: "Al-Baqarah",
          surahNumber: 2,
          relationship: "ethical",
          theme: L("Believers are tested with fear, hunger, loss and hardship, and promised patience and glad tidings.", ""),
          url: "https://quran.com/2"
        }
      ],
      source: L("The Sealed Nectar · PDF pp. 79–82", "دی سییلڈ نیکٹر · پی ڈی ایف صفحات 79–82"),
      sourcePages: "79–82",
      researchIds: [
        "E014",
        "MT018",
        "MT019"
      ],
      chronologyNote: L("The deaths are placed around the tenth year of prophethood, circa 619 CE.", "وفاتیں نبوت کے دسویں سال، تقریباً 619 عیسوی میں رکھی گئی ہیں۔"),
      sortYear: 619,
      dateConfidence: "approximate"
    },
    {
      id: "taif",
      number: 14,
      phase: "horizon",
      title: L("A closed door, then a wider one", "بند دروازہ، پھر کشادہ راستہ"),
      shortTitle: L("The journey to Ṭā’if", "طائف کا سفر"),
      date: L("c. 619 CE · After the Year of Grief", "تقریباً 619 عیسوی · عام الحزن کے بعد"),
      place: L("Ṭā’if", "طائف"),
      arabic: "الطائف",
      translit: "aṭ-Ṭā’if",
      traits: [
        "mercy",
        "patience",
        "courage"
      ],
      people: [],
      threads: [
        "pressure"
      ],
      spark: L("The Prophet ﷺ travelled to Ṭā’if seeking support for the message, but the leaders rejected him and the journey brought severe hardship.", "نبی ﷺ پیغام کے لیے سہارے کی خاطر طائف گئے، مگر رہنماؤں نے ردِ عمل کیا اور سفر شدید مشکل کا سبب بنا۔"),
      story: L("The rejection was painful and physically dangerous. The Prophet ﷺ made supplication and continued to rely on Allah. Later traditions describe a group of jinn listening to the قرآن and believing.", "ردِ عمل المناکھ اور جسمانی خطرہ بھرا تھا۔ نبی ﷺ نے دعا کی اور اللہ پر اعتماد جاری رکھا۔ بعد کی روایات میں جنوں کے ایک گروہ کا قرآن سن کر ایمان لانا بیان کیا گیا ہے۔"),
      context: L("Ṭā’if revealed how deep opposition could be, but it also became part of the larger opening beyond Makkah. Rejection did not close the mission’s horizon.", "طائف نے مخالفت کی گہرائی دکھائی، مگر یہ مکہ سے آگے کے وسیع راستے کا حصہ بھی بنا۔ ردِ عمل نے مشن کا افق بند نہیں کیا۔"),
      lesson: L("Mercy can be prayed for even when the response to your efforts is cruelty.", "آپ کی کوششوں کا ردِ عمل ظلم ہو تو بھی رحمت کی دعا کی جا سکتی ہے۔"),
      traitText: L("Patience at Ṭā’if was not bitterness; it was reliance on Allah without surrendering compassion.", "طائف میں صبر تلخی نہیں تھا؛ یہ رحمت چھوڑے بغیر اللہ پر اعتماد تھا۔"),
      question: L("How can you respond to rejection without allowing it to harden your heart?", "آپ ردِ عمل کا جواب کیسے دیں گے اور اپنے دل کو سخت ہونے سے کیسے بچائیں گے؟"),
      narration: L("The Prophet travelled to Taif seeking support for the message, but the leaders rejected him and the journey brought severe hardship. He made supplication and continued to rely on Allah. Rejection did not close the mission’s horizon. Mercy can be prayed for even when the response is cruelty.", "نبی ﷺ طائف پیغام کے سہارے کے لیے گئے، مگر رہنماؤں نے ردِ عمل کیا اور سفر شدید مشکل لایا۔ انہوں نے دعا کی اور اللہ پر اعتماد جاری رکھا۔ ردِ عمل نے مشن کا افق بند نہیں کیا۔ ظلم کے جواب میں بھی رحمت کی دعا کی جا سکتی ہے۔"),
      quran: [
        {
          ref: "46:29–32",
          surah: "Al-Aḥqāf",
          surahNumber: 46,
          relationship: "context",
          theme: L("The قرآن recalls a group of jinn listening, believing and calling their people to Allah.", ""),
          url: "https://quran.com/46"
        },
        {
          ref: "72:1–2",
          surah: "Al-Jinn",
          surahNumber: 72,
          relationship: "context",
          theme: L("The opening of Sūrah al-Jinn is connected in tradition to the listeners after Ṭā’if.", ""),
          url: "https://quran.com/72"
        }
      ],
      source: L("The Sealed Nectar · PDF pp. 82–84", "دی سییلڈ نیکٹر · پی ڈی ایف صفحات 82–84"),
      sourcePages: "82–84",
      researchIds: [
        "E015",
        "MT020"
      ],
      chronologyNote: L("Placed after the Year of Grief and before the Night Journey; exact date is approximate.", "عام الحزن کے بعد اور اسراء سے پہلے رکھا گیا ہے؛ تاریخ تقریبی ہے۔"),
      sortYear: 619,
      dateConfidence: "approximate"
    },
    {
      id: "isra-miraj",
      number: 15,
      phase: "horizon",
      title: L("A night that widened the horizon", "ایک رات جو افق کو کشادہ کر گئی"),
      shortTitle: L("The Night Journey", "اسراء و معراج"),
      date: L("Before hijrah · exact date disputed", "ہجرت سے پہلے · تاریخ متنازع"),
      place: L("Makkah → Jerusalem → the heavens", "مکہ ← بیت المقدس ← آسمان"),
      arabic: "الإسراء والمعراج",
      translit: "al-Isrā’ wa-l-Mi‘rāj",
      traits: [
        "tawakkul",
        "hope",
        "patience"
      ],
      people: [
        "abu-bakr"
      ],
      threads: [
        "pressure"
      ],
      spark: L("The Prophet ﷺ was taken on the Night Journey to Jerusalem and then ascended through the heavens, receiving the command of the five daily prayers.", "نبی ﷺ کو رات میں بیت المقدس لے جایا گیا اور پھر آسمانوں پر عروج ہوا، جہاں پانچ وقت کی نماز کا حکم ملا۔"),
      story: L("The event affirmed the spiritual link between Makkah, Jerusalem and the worship of Allah. It gave the persecuted community a sign of near support and deepened the meaning of prayer.", "یہ واقعہ مکہ، بیت المقدس اور عبادتِ اللہ کے درمیان معنوی تعلق کو ثابت کرتا ہے۔ اس نے ظلم زدہ معاشرے کو قرب مدد کی علامت دی اور نماز کا مطلب گہرا کیا۔"),
      context: L("The exact date is disputed. The قرآن presents the journey as a miracle and a test for those who heard of it, while the detailed prayer narrative comes from the Sīrah and hadith tradition.", "تاریخ متنازع ہے۔ قرآن اس سفر کو معجزہ اور سننے والوں کے لیے آزمائش کے طور پر پیش کرتا ہے، جبکہ نماز کی تفصیلی روایت سیرہ و حدیث سے آتی ہے۔"),
      lesson: L("Allah’s support can arrive when the road feels most constrained.", "جب راستہ سب سے تنگ لگے تو اللہ کی مدد پہنچ سکتی ہے۔"),
      traitText: L("Trust in Allah joined the seen world to an unseen horizon without abandoning prayer.", "اللہ پر توکل نے نماز چھوڑے بغیر دیکھی دنیا کو نہ دیدہ افق سے جوڑ دیا۔"),
      question: L("Where do you need to widen your sense of hope beyond the present difficulty?", "آپ کو موجودہ مشکل سے آگے امید کا افق کہاں وسیع کرنے کی ضرورت ہے؟"),
      narration: L("The Prophet was taken on the Night Journey to Jerusalem and then ascended through the heavens, receiving the command of the five daily prayers. The event affirmed a spiritual link between Makkah and Jerusalem and gave the persecuted community hope. The exact date is disputed, but the قرآن directly introduces the journey.", "نبی ﷺ کو بیت المقدس لے جایا گیا اور پھر آسمانوں پر عروج ہوا، جہاں پانچ وقت کی نماز کا حکم ملا۔ یہ واقعہ مکہ و بیت المقدس کے معنوی تعلق اور ظلم زدہ معاشرے کے لیے امید کی علامت تھی۔ تاریخ متنازع ہے، مگر قرآن سفر کا ذکر کرتا ہے۔"),
      quran: [
        {
          ref: "17:1",
          surah: "Al-Isrā’",
          surahNumber: 17,
          relationship: "direct",
          theme: L("The قرآن directly introduces the Night Journey to the Farthest Mosque.", ""),
          url: "https://quran.com/17"
        },
        {
          ref: "53:1–18",
          surah: "An-Najm",
          surahNumber: 53,
          relationship: "direct",
          theme: L("The قرآن presents the vision and affirms the revelation.", ""),
          url: "https://quran.com/53"
        }
      ],
      source: L("The Sealed Nectar · PDF pp. 89–92", "دی سییلڈ نیکٹر · پی ڈی ایف صفحات 89–92"),
      sourcePages: "89–92",
      researchIds: [
        "E016",
        "MT021"
      ],
      chronologyNote: L("The event is placed before hijrah; its exact year is disputed.", "واقعہ ہجرت سے پہلے رکھا گیا ہے؛ اس کا درست سال متنازع ہے۔"),
      sortYear: 620,
      dateConfidence: "disputed"
    },
    {
      id: "aqabah",
      number: 16,
      phase: "horizon",
      title: L("A promise in the night", "رات میں ایک وعدہ"),
      shortTitle: L("The Pledges of al-‘Aqabah", "بیعتِ عقبہ"),
      date: L("621–622 CE · Before hijrah", "621–622 عیسوی · ہجرت سے پہلے"),
      place: L("Al-‘Aqabah, near Makkah", "عقبہ، مکہ کے قریب"),
      arabic: "بيعة العقبة",
      translit: "Bay‘at al-‘Aqabah",
      traits: [
        "wisdom",
        "trust",
        "courage"
      ],
      people: [
        "musab",
        "saad",
        "abu-ayyub"
      ],
      threads: [
        "journey"
      ],
      spark: L("People from Madinah pledged to support the Prophet ﷺ and the believers, opening the way for migration.", "مدینے کے لوگوں نے نبی ﷺ اور مومنوں کی حمایت کا عہد کیا، جس سے ہجرت کا راستہ کھل گیا۔"),
      story: L("The pledges were more than political agreements: they committed the Helpers to protection, hospitality and loyalty. They prepared the ground for a new Muslim community.", "بیعتیں صرف سیاسی معاہدے نہیں تھیں: انصار نے حفاظت، مہمان نوازی اور وفاداری کی ذمہ داری قبول کی۔ انہوں نے نئے مسلم معاشرے کی بنیاد رکھی۔"),
      context: L("Madinah was looking for a trusted arbiter amid tribal conflict. The pledge offered a moral foundation for a new society.", "مدینہ قبائلی ٹکراؤ میں ایک قابلِ اعتماد فیصلہ کن کے متلاشی تھا۔ بیعت نے نئے معاشرے کے لیے اخلاقی بنیاد فراہم کی۔"),
      lesson: L("A community grows when trust becomes shared responsibility.", "معاشرہ تب بڑھتا ہے جب اعتماد مشترک ذمہ داری بن جائے۔"),
      traitText: L("The pledge turned personal belief into a public covenant of protection and care.", "بیعت نے ذاتی ایمان کو حفاظت اور دیکھ بھال کے عوامی عہد میں بدل دیا۔"),
      question: L("What promise could you make today that turns belief into responsibility?", "آج آپ کونسا وعدہ کر سکتے ہیں جو ایمان کو ذمہ داری میں بدل دے؟"),
      narration: L("People from Madinah pledged to support the Prophet and the believers. The pledges committed the Helpers to protection, hospitality and loyalty. They prepared the ground for a new Muslim community. A community grows when trust becomes shared responsibility.", "مدینے کے لوگوں نے نبی ﷺ اور مومنوں کی حمایت کا عہد کیا۔ انصار نے حفاظت، مہمان نوازی اور وفاداری قبول کی۔ انہوں نے نئے مسلم معاشرے کی بنیاد رکھی۔ معاشرہ تب بڑھتا ہے جب اعتماد مشترک ذمہ داری بن جائے۔"),
      quran: [
        {
          ref: "59:8–9",
          surah: "Al-Ḥashr",
          surahNumber: 59,
          relationship: "ethical",
          theme: L("The قرآن honours those who gave refuge and help to the emigrants.", ""),
          url: "https://quran.com/59"
        },
        {
          ref: "16:91",
          surah: "An-Naḥl",
          surahNumber: 16,
          relationship: "ethical",
          theme: L("Fulfilling covenants is an enduring principle reflected in the pledges.", ""),
          url: "https://quran.com/16"
        }
      ],
      source: L("The Sealed Nectar · PDF pp. 93–98", "دی سییلڈ نیکٹر · پی ڈی ایف صفحات 93–98"),
      sourcePages: "93–98",
      researchIds: [
        "E017",
        "MT022"
      ],
      chronologyNote: L("The first and second pledges occurred in 621 and 622 CE, before hijrah.", "پہلی اور دوسری بیعت 621 اور 622 عیسوی میں، ہجرت سے پہلے ہوئیں۔"),
      sortYear: 621,
      dateConfidence: "approximate"
    },
    {
      id: "hijrah",
      number: 17,
      phase: "new-home",
      title: L("The journey that became a beginning", "سفر جو آغاز بن گیا"),
      shortTitle: L("The Hijrah", "ہجرت"),
      date: L("622 CE · 1 AH", "622 عیسوی · ہجری"),
      place: L("Makkah → Madinah", "مکہ ← مدینہ"),
      arabic: "الهجرة",
      translit: "al-Hijrah",
      traits: [
        "courage",
        "tawakkul",
        "patience"
      ],
      people: [
        "abu-bakr",
        "ali"
      ],
      threads: [
        "journey"
      ],
      spark: L("The Prophet ﷺ and Abū Bakr left Makkah, taking refuge in the Cave of Thawr before continuing to Madinah.", "نبی ﷺ اور ابو بکر مکہ چھوڑ کر غار ثور کی پناہ لیں، پھر مدینے کے لیے روانہ ہوئے۔"),
      story: L("Quraysh had plotted to stop the migration, but careful planning, loyal companionship and Allah’s protection carried the journey through. The arrival in Madinah marked the start of a new chapter.", "قریش نے ہجرت روکنے کی سازش کی تھی، مگر منصوبہ بندی، وفادار ساتھ اور اللہ کی حفاظت نے سفر کو کامیاب بنایا۔ مدینے میں پہنچنا ایک نئے باب کا آغاز تھا۔"),
      context: L("Hijrah meant leaving home, status and safety. It was an act of trust and sacrifice, not simply a change of city.", "ہجرت کا مطلب گھر، مقام اور حفاظت چھوڑنا تھا۔ یہ اعتماد اور قربانی کا عمل تھا، صرف شہر کی تبدیلی نہیں۔"),
      lesson: L("A faithful beginning may require leaving what is familiar behind.", "ایماندار آغاز کے لیے مانوس چیزوں کو چھوڑنا پڑ سکتا ہے۔"),
      traitText: L("Trust in Allah was joined to planning: reliance did not replace responsibility.", "اللہ پر توکل منصوبہ بندی سے جڑا تھا: اعتماد نے ذمہ داری کو ختم نہیں کیا۔"),
      question: L("What beginning are you postponing because the destination is not yet secure?", "آپ کون سا آغاز اس لیے ملتوی کر رہے ہیں کہ منزل ابھی محفوظ نہیں؟"),
      narration: L("The Prophet and Abu Bakr left Makkah and took refuge in the Cave of Thawr before continuing to Madinah. Quraysh had plotted to stop the migration, but planning, companionship and Allah’s protection carried it through. Hijrah was an act of trust and sacrifice, not simply a change of city.", "نبی ﷺ اور ابو بکر مکہ چھوڑ کر غار ثور کی پناہ لیں، پھر مدینے روانہ ہوئے۔ قریش نے ہجرت روکنے کی سازش کی تھی، مگر منصوبہ بندی، ساتھ اور اللہ کی حفاظت نے اسے کامیال بنایا۔ ہجرت اعتماد اور قربانی کا عمل تھا، صرف شہر کی تبدیلی نہیں۔"),
      quran: [
        {
          ref: "9:40",
          surah: "At-Tawbah",
          surahNumber: 9,
          relationship: "direct",
          theme: L("The cave, the plot and Allah’s help are directly recalled.", ""),
          url: "https://quran.com/9"
        },
        {
          ref: "8:30",
          surah: "Al-Anfāl",
          surahNumber: 8,
          relationship: "direct",
          theme: L("The قرآن refers to the plotting against the Prophet ﷺ and Allah’s plan.", ""),
          url: "https://quran.com/8"
        }
      ],
      source: L("The Sealed Nectar · PDF pp. 103–108", "دی سییلڈ نیکٹر · پی ڈی ایف صفحات 103–108"),
      sourcePages: "103–108",
      researchIds: [
        "E018",
        "MT023"
      ],
      chronologyNote: L("The migration took place in 622 CE, the beginning of the Hijri calendar.", "ہجرت 622 عیسوی میں ہوئی، جو ہجری تقویم کا آغاز ہے۔"),
      sortYear: 622,
      dateConfidence: "conventional"
    },
    {
      id: "mosque-brotherhood",
      number: 18,
      phase: "new-home",
      title: L("A city becomes a brotherhood", "شہر اخوت بن جاتا ہے"),
      shortTitle: L("Mosque & brotherhood", "مسجد اور اخوت"),
      date: L("622 CE · Early Madinan period", "622 عیسوی · ابتدائی مدنی دور"),
      place: L("Madinah", "مدینہ"),
      arabic: "المؤاخاة",
      translit: "Al-Mu’ākhāh",
      traits: [
        "mercy",
        "humility",
        "justice"
      ],
      people: [
        "abu-ayyub",
        "saad",
        "abu-bakr",
        "ali"
      ],
      threads: [
        "community"
      ],
      spark: L("In Madinah, the Prophet ﷺ built a centre for worship and bound the emigrants and Helpers in a bond of brotherhood.", "مدینے میں نبی ﷺ نے عبادت کا مرکز بنایا اور مہاجرین و انصار کو اخوت کے تعلق میں جوڑ دیا۔"),
      story: L("Masjid an-Nabawi became more than a place of prayer; it was a centre of teaching, consultation and community life. The mu’ākhah paired emigrants with Helpers, sharing homes, resources and responsibility.", "مسجد نبوی صرف نماز کی جگہ نہیں تھی؛ یہ تعلیم، مشورہ اور معاشرتی زندگی کا مرکز تھی۔ مؤاخاة کے تحت مہاجرین کو انصار سے جوڑا گیا، تاکہ گھر، وسائل اور ذمہ داری میں شراکت ہو۔"),
      context: L("The emigrants had lost home and property. Brotherhood turned abstract faith into material care and helped a diverse city become a community.", "مہاجرین نے گھر اور مال کھو دیا تھا۔ اخوت نے تجردی ایمان کو مادی دیکھ بھال میں بدل دیا اور متنوع شہر کو معاشرہ بننے میں مدد دی۔"),
      lesson: L("Belonging becomes real when resources and responsibility are shared.", "وابستگی تب حقیقی ہوتی ہے جب وسائل اور ذمہ داری میں شراکت ہو۔"),
      traitText: L("Humility allowed the Helpers and emigrants to see one another as brothers rather than rivals in status.", "تواضع نے انصار و مہاجرین کو ایک دوسرے کو مقام کے مقابلے کے بجائے بھائی سمجھنے دیا۔"),
      question: L("Who in your community needs more than sympathy—someone to share responsibility with them?", "آپ کے معاشرے میں کسے ہمدردی سے زیادہ ذمہ داری میں شریک ہونے کی ضرورت ہے؟"),
      narration: L("In Madinah, the Prophet built Masjid an-Nabawi as a centre of worship, teaching and consultation. He bound the emigrants and Helpers in brotherhood. Homes, resources and responsibility were shared. Belonging becomes real when resources and responsibility are shared.", "مدینے میں نبی ﷺ نے مسجد نبوی عبادت، تعلیم اور مشورے کا مرکز بنایا۔ انہوں نے مہاجرین و انصار کو اخوت سے جوڑا۔ گھر، وسائل اور ذمہ داری بانٹے گئے۔ وسائل و ذمہ داری کی شراکت سے وابستگی حقیقی ہوتی ہے۔"),
      quran: [
        {
          ref: "49:10",
          surah: "Al-Ḥujurāt",
          surahNumber: 49,
          relationship: "ethical",
          theme: L("The believers are brothers: a direct ethical foundation for the bond of brotherhood.", ""),
          url: "https://quran.com/49"
        },
        {
          ref: "2:177",
          surah: "Al-Baqarah",
          surahNumber: 2,
          relationship: "ethical",
          theme: L("Righteousness includes prayer, charity and keeping commitments.", ""),
          url: "https://quran.com/2"
        },
        {
          ref: "9:18",
          surah: "At-Tawbah",
          surahNumber: 9,
          relationship: "context",
          theme: L("The قرآن describes the mosques maintained by those who believe and act righteously.", ""),
          url: "https://quran.com/9"
        }
      ],
      source: L("The Sealed Nectar · PDF pp. 118–123", "دی سییلڈ نیکٹر · پی ڈی ایف صفحات 118–123"),
      sourcePages: "118–123",
      researchIds: [
        "E019",
        "MT025",
        "MT026"
      ],
      chronologyNote: L("Placed in the first year after the Hijrah.", "ہجرت کے پہلے سال میں رکھا گیا ہے۔"),
      sortYear: 622,
      dateConfidence: "approximate"
    },
    {
      id: "madinah-charter",
      number: 19,
      phase: "new-home",
      title: L("A city held by a covenant", "عہد سے بندھا شہر"),
      shortTitle: L("The Charter of Madinah", "صحیفۂ مدینہ"),
      date: L("622 CE · Early Madinan period", "622 عیسوی · ابتدائی مدنی دور"),
      place: L("Madinah", "مدینہ"),
      arabic: "صحيفة المدينة",
      translit: "Ṣaḥīfat al-Madīnah",
      traits: [
        "justice",
        "wisdom",
        "trust"
      ],
      people: [
        "saad",
        "abu-ayyub"
      ],
      threads: [
        "community"
      ],
      spark: L("The Prophet ﷺ established a charter that bound Muslims and Jewish tribes to mutual rights, protection and justice.", "نبی ﷺ نے صحیفہ قرار دیا جس نے مسلمانوں اور یہودی قبائل کو باہمی حقوق، حفاظت اور انصاف پر متفق کیا۔"),
      story: L("The charter treated the migrants and Helpers as one community and set out responsibilities for defence, public order and dispute resolution. It sought to replace tribal revenge with a shared covenant.", "صحیفہ نے مہاجرین اور انصار کو ایک معاشرہ مانا اور دفاع، امن و قانون اور تنازعات کے حل کی ذمہ داریاں طے کیں۔ اس کا مقصد قبائلی بدلے کو مشترک عہد سے بدلنا تھا۔"),
      context: L("Madinah contained diverse groups with a history of conflict. The agreement was a practical framework for coexistence and stability.", "مدینہ میں متنوع گروہ تھے جن کے درمیان تنازعات کی تاریخ تھی۔ یہ معاہدہ معاشرت اور استحکام کا عملی ڈھانچہ تھا۔"),
      lesson: L("Justice becomes powerful when it protects both the strong and the vulnerable.", "انصاف تب مضبوط ہوتا ہے جب وہ طاقتور اور کمزور دونوں کی حفاظت کرے۔"),
      traitText: L("The charter made justice a shared public duty rather than a favour granted by the powerful.", "صحیفہ نے انصاف کو طاقتوروں کا احسان نہیں، بلکہ مشترک عوامی ذمہ داری بنایا۔"),
      question: L("Whose rights need to be written into the way your community makes decisions?", "آپ کے معاشرے کے فیصلوں میں کن لوگوں کے حقوق کو لکھا جانا چاہیے؟"),
      narration: L("The Prophet established the Charter of Madinah, binding Muslims and Jewish tribes to mutual rights, protection and justice. It treated the migrants and Helpers as one community and sought to replace tribal revenge with a shared covenant. Justice became a public duty rather than a favour.", "نبی ﷺ نے صحیفۂ مدینہ قرار دیا جس نے مسلمانوں اور یہودی قبائل کو باہمی حقوق، حفاظت اور انصاف پر متفق کیا۔ اس نے مہاجرین و انصار کو ایک معاشرہ مانا اور قبائلی بدلے کو مشترک عہد سے بدلنے کا ارادہ کیا۔ انصاف عوامی ذمہ داری بنا، احسان نہیں۔"),
      quran: [
        {
          ref: "4:58",
          surah: "An-Nisā’",
          surahNumber: 4,
          relationship: "ethical",
          theme: L("Judging with justice and fulfilling trusts are enduring قرآنic principles.", ""),
          url: "https://quran.com/4"
        },
        {
          ref: "5:8",
          surah: "Al-Mā’idah",
          surahNumber: 5,
          relationship: "ethical",
          theme: L("Justice is commanded even toward those one dislikes.", ""),
          url: "https://quran.com/5"
        },
        {
          ref: "60:8",
          surah: "Al-Mumtaḥanah",
          surahNumber: 60,
          relationship: "ethical",
          theme: L("Kindness and justice toward non-Muslims who do not fight the believers are enduring principles.", ""),
          url: "https://quran.com/60"
        }
      ],
      source: L("The Sealed Nectar · PDF pp. 119–124", "دی سییلڈ نیکٹر · پی ڈی ایف صفحات 119–124"),
      sourcePages: "119–124",
      researchIds: [
        "E019",
        "MT027"
      ],
      chronologyNote: L("Placed soon after the Hijrah and the establishment of the Muslim community.", "ہجرت اور مسلم معاشرے کے قائم ہونے کے فوراً بعد رکھا گیا ہے۔"),
      sortYear: 622,
      dateConfidence: "approximate"
    },
    {
      id: "qiblah-change",
      number: 20,
      phase: "tested",
      title: L("A new direction for prayer", "نماز کے لیے نیا قبلہ"),
      shortTitle: L("The change of qiblah", "قبلے کی تبدیلی"),
      date: L("624 CE · 2 AH", "624 عیسوی · دو ہجری"),
      place: L("Madinah", "مدینہ"),
      arabic: "تحويل القبلة",
      translit: "Taḥwīl al-Qiblah",
      traits: [
        "tawakkul",
        "humility",
        "wisdom"
      ],
      people: [
        "abdullah-masud"
      ],
      threads: [
        "community"
      ],
      spark: L("The direction of prayer changed from Jerusalem to the Ka‘bah in Makkah, giving the Muslim community a distinct orientation in worship.", "نماز کا قبلہ بیت المقدس سے کعبہ کی طرف بدلا، جس سے مسلم معاشرے کی عبادت ایک ممیز سمت اختیار کر گئی۔"),
      story: L("The change came by revelation and was accepted by the believers. It affirmed the connection to the religion of Ibrahim and marked a new stage of communal identity.", "تبدیلی وحی سے آئی اور مومنوں نے اسے قبول کیا۔ اس نے ابراہیم کے دین سے تعلق کو مضبوط کیا اور مشترک شناخت کا نیا مرحلہ نمایاں کیا۔"),
      context: L("Prayer was no longer only a private act. The shared direction joined bodies, places and loyalties into a visible community.", "نماز اب صرف ذاتی عمل نہیں تھی۔ مشترک قبلہ نے جسموں، مقامات اور وفاداریوں کو ایک نظر آنے والے معاشرے میں جوڑ دیا۔"),
      lesson: L("Obedience can ask a community to leave a familiar pattern and embrace a new identity.", "اطاعت معاشرے سے مانوس روایت چھوڑ کر نئی شناخت قبول کرنے کا مطالبہ کر سکتی ہے۔"),
      traitText: L("Humility appears in a community learning to turn together without clinging to what was once familiar.", "تواضع اس معاشرے میں واضح ہے جو مانوس چیز سے چمٹے بغیر مل کر نئی سمت کی طرف مڑا۔"),
      question: L("What familiar pattern might you need to change in order to live your values more faithfully?", "اپنی اقدار کو زیادہ وفادارانہ طور پر زندہ رکھنے کے لیے آپ کو کونسی مانوس روایت بدلنی پڑ سکتی ہے؟"),
      narration: L("The direction of prayer changed from Jerusalem to the Kaaba in Makkah. The change came by revelation and was accepted by the believers. It affirmed a connection to Ibrahim and marked a new stage of communal identity. Obedience can ask a community to leave a familiar pattern.", "نماز کا قبلہ بیت المقدس سے کعبہ کی طرف بدلا۔ تبدیلی وحی سے آئی اور مومنوں نے قبول کی۔ اس نے ابراہیم سے تعلق اور مشترک شناخت کا نیا مرحلہ ثابت کیا۔ اطاعت معاشرے سے مانوس روایت چھوڑنے کا مطالبہ کر سکتی ہے۔"),
      quran: [
        {
          ref: "2:142–150",
          surah: "Al-Baqarah",
          surahNumber: 2,
          relationship: "direct",
          theme: L("The قرآن directly addresses the change of qiblah and its meaning.", ""),
          url: "https://quran.com/2"
        }
      ],
      source: L("The Sealed Nectar · PDF pp. 130–131", "دی سییلڈ نیکٹر · پی ڈی ایف صفحات 130–131"),
      sourcePages: "130–131",
      researchIds: [
        "E020"
      ],
      chronologyNote: L("Placed in 2 AH, shortly before Badr.", "دو ہجری میں، بدر کے تھوڑا پہلے رکھا گیا ہے۔"),
      sortYear: 624,
      dateConfidence: "conventional"
    },
    {
      id: "badr",
      number: 21,
      phase: "tested",
      title: L("A test of trust", "اعتماد کی آزمائش"),
      shortTitle: L("The Battle of Badr", "غزوۂ بدر"),
      date: L("624 CE · 2 AH", "624 عیسوی · دو ہجری"),
      place: L("Badr", "بدر"),
      arabic: "غزوة بدر",
      translit: "Ghazwat Badr",
      traits: [
        "courage",
        "patience",
        "wisdom"
      ],
      people: [
        "abu-bakr",
        "umar",
        "hamzah",
        "bilal",
        "ali"
      ],
      threads: [
        "strategy"
      ],
      spark: L("A small, poorly equipped Muslim force faced the Quraysh army at Badr and gained a decisive victory.", "بدر میں کمزور ساز و سامان والا مسلم لشکر قریش کے مقابل مسلط ہو گیا۔"),
      story: L("The battle followed years of persecution and threats to the new community. Despite being outnumbered, the Muslims relied on consultation, discipline, prayer and Allah’s help.", "جنگ سالہا اذیت اور نئے معاشرے کے لیے خطرات کے بعد ہوئی۔ تعداد میں کم ہونے کے باوجود مسلمانوں نے مشورے، نظم و ضبط، دعا اور اللہ کی مدد پر اعتماد کیا۔"),
      context: L("Badr changed the political landscape of Arabia. It also showed that strength is not only numerical; it includes preparation, unity and moral purpose.", "بدر نے عرب کی سیاسی زمین بدل دی۔ اس نے یہ بھی دکھایا کہ طاقت صرف تعداد نہیں؛ تیاری، اتحاد اور اخلاقی مقصد بھی ہیں۔"),
      lesson: L("Steadfastness in a moment of fear can become a turning point.", "خوف کے لمحے میں ثابت قدمی موڑ بن سکتی ہے۔"),
      traitText: L("At Badr, courage was joined to consultation, restraint and reliance on Allah.", "بدر میں بہادری مشورے، پابندی اور اللہ پر اعتماد سے جڑی تھی۔"),
      question: L("What preparation turns fear into steadiness when the moment arrives?", "وقت آنے پر خوف کو ثابت قدمی میں بدلنے والی تیاری کیا ہے؟"),
      narration: L("At Badr, a small and poorly equipped Muslim force faced the Quraysh army and gained a decisive victory. The Muslims relied on consultation, discipline, prayer and Allah’s help. Badr changed Arabia’s political landscape and showed that strength includes preparation, unity and moral purpose.", "بدر میں کمزور ساز و سامان والا مسلم لشکر قریش کے مقابل مسلط ہو گیا۔ مسلمانوں نے مشورے، نظم و ضبط، دعا اور اللہ کی مدد پر اعتماد کیا۔ بدر نے عرب کی سیاسی زمین بدل دی اور دکھایا کہ طاقت میں تیاری، اتحاد اور اخلاقی مقصد شامل ہیں۔"),
      quran: [
        {
          ref: "8:1–19",
          surah: "Al-Anfāl",
          surahNumber: 8,
          relationship: "direct",
          theme: L("Sūrah al-Anfāl opens with the spoils and the events of Badr.", ""),
          url: "https://quran.com/8"
        },
        {
          ref: "3:123–125",
          surah: "Āl ‘Imrān",
          surahNumber: 3,
          relationship: "direct",
          theme: L("The قرآن recalls Allah’s help at Badr and the testing of the believers.", ""),
          url: "https://quran.com/3"
        }
      ],
      source: L("The Sealed Nectar · PDF pp. 132–146", "دی سییلڈ نیکٹر · پی ڈی ایف صفحات 132–146"),
      sourcePages: "132–146",
      researchIds: [
        "E021",
        "MT028"
      ],
      chronologyNote: L("Fought in 2 AH, 624 CE, after the change of qiblah.", "قبلے کی تبدیلی کے بعد دو ہجری، 624 عیسوی میں ہوئی۔"),
      sortYear: 624,
      dateConfidence: "conventional"
    },
    {
      id: "uhud",
      number: 22,
      phase: "tested",
      title: L("The lesson of Uḥud", "اُحد کا سبق"),
      shortTitle: L("The Battle of Uḥud", "غزوۂ اُحد"),
      date: L("625 CE · 3 AH", "625 عیسوی · تین ہجری"),
      place: L("Mount Uḥud, near Madinah", "جبل احد، مدینے کے قریب"),
      arabic: "غزوة أحد",
      translit: "Ghazwat Uḥud",
      traits: [
        "courage",
        "patience",
        "tawakkul"
      ],
      people: [
        "hamzah",
        "musab",
        "abdullah-masud",
        "abu-bakr",
        "ali",
        "umar"
      ],
      threads: [
        "strategy"
      ],
      spark: L("At Uḥud, early Muslim gains were followed by a severe reversal after disobedience and disorder among the ranks.", "اُحد میں ابتدائی کامیابی کے بعد صفوں کی نافرمانی اور بے نظمی کے باعث شدید موڑ آ گیا۔"),
      story: L("The Muslims suffered heavy losses, including the martyrdom of Ḥamzah and Muṣ‘ab. The Prophet ﷺ was injured, and the community had to recover through grief, discipline and renewed trust.", "مسلمانوں کو حمزہ اور مصعب سمیت سنگین خسارے ہوئے۔ نبی ﷺ زخمی ہوئے اور معاشرے کو غم، نظم و ضبط اور نئے اعتماد سے بحال ہونا پڑا۔"),
      context: L("Uḥud exposed the danger of disobedience and the temptation to rely on numbers. The قرآن turned the event into a lesson in obedience, patience and Allah’s law.", "اُحد نے نافرمانی اور تعداد پر اعتماد کے خطرے کو آشکار کیا۔ قرآن نے واقعہ کو اطاعت، صبر اور اللہ کے قانون کا سبق بنایا۔"),
      lesson: L("Victory does not remove the need for discipline, and defeat does not end the mission.", "فتح نظم و ضبط کی ضرورت ختم نہیں کرتی، اور شکست مشن کا انجام نہیں۔"),
      traitText: L("Patience after Uḥud meant facing loss honestly and allowing it to deepen responsibility.", "اُحد کے بعد صبر کا مطلب خسارے کا سامنا کرنا اور اسے ذمہ داری میں گہرائی دینا تھا۔"),
      question: L("What lesson are you allowing a setback to teach you?", "آپ کسی ناکامی کو اپنے بارے میں کون سا سبق سکھانے دے رہے ہیں؟"),
      narration: L("At Uhud, early Muslim gains were followed by a severe reversal after disobedience and disorder among the ranks. The community suffered heavy losses, including Hamzah and Musab. The Prophet was injured. Victory does not remove the need for discipline, and defeat does not end the mission.", "اُحد میں ابتدائی کامیابی کے بعد صفوں کی نافرمانی اور بے نظمی سے شدید موڑ آیا۔ معاشرے کو حمزہ اور مصعب سمیت سنگین خسارے ہوئے۔ نبی ﷺ زخمی ہوئے۔ فتح نظم و ضبط ضرورت ختم نہیں کرتی، اور شکست مشن کا انجام نہیں۔"),
      quran: [
        {
          ref: "3:121–179",
          surah: "Āl ‘Imrān",
          surahNumber: 3,
          relationship: "direct",
          theme: L("Sūrah Āl ‘Imrān directly addresses Uḥud and its lessons.", ""),
          url: "https://quran.com/3"
        },
        {
          ref: "3:152–159",
          surah: "Āl ‘Imrān",
          surahNumber: 3,
          relationship: "direct",
          theme: L("The verses connect the reversal with obedience, forgiveness and consultation.", ""),
          url: "https://quran.com/3"
        }
      ],
      source: L("The Sealed Nectar · PDF pp. 155–185", "دی سییلڈ نیکٹر · پی ڈی ایف صفحات 155–185"),
      sourcePages: "155–185",
      researchIds: [
        "E022",
        "MT029"
      ],
      chronologyNote: L("Fought in 3 AH, 625 CE, one year after Badr.", "بدر کے ایک سال بعد تین ہجری، 625 عیسوی میں ہوئی۔"),
      sortYear: 625,
      dateConfidence: "conventional"
    },
    {
      id: "slander-affair",
      number: 23,
      phase: "tested",
      title: L("When truth had to defend a name", "جب سچ کو نام کی حفاظت کرنی پڑی"),
      shortTitle: L("The slander affair", "حدیثِ افک"),
      date: L("c. 626 CE · 5–6 AH", "تقریباً 626 عیسوی · پانچ چھ ہجری"),
      place: L("Madinah", "مدینہ"),
      arabic: "حديث الإفك",
      translit: "Ḥadīth al-Ifk",
      traits: [
        "justice",
        "wisdom",
        "trust"
      ],
      people: [
        "aishah",
        "abu-bakr",
        "umar"
      ],
      threads: [
        "community"
      ],
      spark: L("A false accusation struck the Prophet’s ﷺ household and threatened to divide the community through gossip and suspicion.", "ایک جھوٹا الزام نبی ﷺ کے گھر کو نشانہ بنا اور چہروں خیال اور شبہات کے ذریعے معاشرے میں افتراق کا خطرہ پیدا کر گیا۔"),
      story: L("‘Ā’ishah endured the accusation with patience while the Prophet ﷺ sought guidance. Revelation defended her innocence and warned believers against spreading slander and acting on suspicion.", "عائشہ نے الزام پر صبر کیا جبکہ نبی ﷺ نے رہنمائی طلب کی۔ وحی نے ان کی بے گناہی دفاع کی اور مومنوں کو چہروں پر مبنی خیال اور شبہ پر عمل کرنے سے روکا۔"),
      context: L("The affair tested the community’s commitment to truth, privacy and justice. It exposed how easily a rumour could harm dignity and how revelation set a standard for verification.", "یہ واقعہ معاشرے کی سچائی، نجی حیاتیں اور انصاف سے پابندی کو آزماتا ہے۔ اس نے افواہ کی سالمیت پر اثر اور تصدیق کے لیے معیار کو واضح کیا۔"),
      lesson: L("Truth requires not only honesty, but also restraint in what we repeat about others.", "سچائی کے لیے صرف دیانت نہیں، بلکہ دوسروں کے بارے میں دہرانے میں پابندی بھی ضروری ہے۔"),
      traitText: L("Wisdom meant waiting for guidance rather than allowing suspicion to become public judgement.", "حکمت کا مطلب رہنمائی کا انتظار تھا، شبہ کو عوامی فیصلہ بننے دینے کے بجائے۔"),
      question: L("What story about another person are you repeating without verifying?", "آپ کسی دوسرے کے بارے میں کونسی بات تصدیق کیے بغیر دہرا رہے ہیں؟"),
      narration: L("A false accusation struck the Prophet’s household and threatened to divide the community through gossip. Aishah endured with patience, and revelation defended her innocence. The affair set a standard for verification, privacy and justice. Truth requires restraint in what we repeat about others.", "ایک جھوٹا الزام نبی ﷺ کے گھر کو نشانہ بنا اور افواہ کے ذریعے معاشرے میں افتراق کا خطرہ ڈالا۔ عائشہ نے صبر کیا اور وحی نے ان کی بے گناہی دفاع کی۔ اس واقعے نے تصدیق، نجی حیاتیں اور انصاف کا معیار قائم کیا۔ سچائی کے لیے دوسروں کے بارے میں دہرانے میں پابندی ضروری ہے۔"),
      quran: [
        {
          ref: "24:11–26",
          surah: "An-Nūr",
          surahNumber: 24,
          relationship: "direct",
          theme: L("Sūrah an-Nūr directly addresses the slander and defends ‘Ā’ishah’s innocence.", ""),
          url: "https://quran.com/24"
        },
        {
          ref: "49:6",
          surah: "Al-Ḥujurāt",
          surahNumber: 49,
          relationship: "ethical",
          theme: L("Believers are commanded to verify news brought by a transgressor.", ""),
          url: "https://quran.com/49"
        }
      ],
      source: L("The Sealed Nectar · PDF pp. 208–210", "دی سییلڈ نیکٹر · پی ڈی ایف صفحات 208–210"),
      sourcePages: "208–210",
      researchIds: [
        "E023"
      ],
      chronologyNote: L("Placed around 5–6 AH; The Sealed Nectar narrates it during the Banū al-Muṣṭaliq period.", "تقریباً پانچ چھ ہجری میں؛ دی سییلڈ نیکٹر اسے بنو مصطلق کے دور میں بیان کرتا ہے۔"),
      sortYear: 626,
      dateConfidence: "approximate"
    },
    {
      id: "trench",
      number: 24,
      phase: "tested",
      title: L("A trench and a united city", "خندق اور متحد شہر"),
      shortTitle: L("The Battle of the Trench", "غزوۂ خندق"),
      date: L("627 CE · 5 AH", "627 عیسوی · پانچ ہجری"),
      place: L("Madinah", "مدینہ"),
      arabic: "غزوة الخندق",
      translit: "Ghazwat al-Khandaq",
      traits: [
        "wisdom",
        "courage",
        "tawakkul"
      ],
      people: [
        "salman",
        "saad",
        "nuaym",
        "umar",
        "ali"
      ],
      threads: [
        "strategy"
      ],
      spark: L("A large confederate force advanced on Madinah, and the defenders protected the city by digging a trench across its exposed approaches.", "ایک بڑا متحد لشکر مدینے کی طرف بڑھا اور مدافعوں نے شہر کے کھلے راستوں پر خندق کھود کر حفاظت کی۔"),
      story: L("Ṣalmān proposed the trench, and the community worked together to defend the city. Nu‘aym used intelligence to create mistrust among the confederates. The siege ended without a decisive battlefield victory for the attackers.", "سلمان نے خندق کا مشورہ دیا اور معاشرہ نے مل کر شہر کی حفاظت کی۔ نعیم نے مخالفین میں اعتماد شکستنے کا کام کیا۔ محاصرہ ختم ہوا بغیر یہ کہ حملہ آوروں کو میدان میں فیصلہ کن فتح ملتی۔"),
      context: L("Al-Aḥzāb tested the community’s unity, patience and willingness to consult different kinds of wisdom. It also exposed the danger of hypocrisy within the city.", "احزاب نے معاشرے کے اتحاد، صبر اور مختلف نوعیت کی حکمت کی رہنمائی قبول کرنے کی صلاحیت آزمائی۔ اس نے شہر کے اندر منافقت کا خطرہ بھی آشکار کیا۔"),
      lesson: L("Wisdom can combine strategy, teamwork and trust when a community faces a threat larger than itself.", "جب معاشرے کو اپنے سے بڑا خطرہ سامنا ہو تو حکمت حکمتِ عمل، ٹیم ورک اور اعتماد کو ملا سکتی ہے۔"),
      traitText: L("Trust in Allah did not silence strategy; it gave strategy a moral horizon.", "اللہ پر توکل نے حکمتِ عمل کو خاموش نہیں کیا؛ اسے اخلاقی افق دیا۔"),
      question: L("Whose different kind of wisdom does your community need to hear?", "آپ کے معاشرے کو کس کی مختلف نوعیت کی حکمت سننے کی ضرورت ہے؟"),
      narration: L("A large confederate force advanced on Madinah, and the defenders dug a trench across its exposed approaches. Salman proposed the strategy, and Nu‘aym used intelligence to weaken the attackers’ unity. The siege ended without a decisive victory for the attackers. Wisdom combined strategy, teamwork and trust.", "ایک بڑا متحد لشکر مدینے کی طرف بڑھا اور مدافعوں نے کھلے راستوں پر خندق کھودا۔ سلمان نے اس حکمتِ عمل کا مشورہ دیا اور نعیم نے حملہ آوروں کی یکجہتی کم کی۔ محاصرہ فیصلہ کن فتح کے بغیر ختم ہوا۔ حکمت نے حکمتِ عمل، ٹیم ورک اور اعتماد ملا لیے۔"),
      quran: [
        {
          ref: "33:9–27",
          surah: "Al-Aḥzāb",
          surahNumber: 33,
          relationship: "direct",
          theme: L("Sūrah al-Aḥzāb directly recalls the confederates, the siege and its outcome.", ""),
          url: "https://quran.com/33"
        }
      ],
      source: L("The Sealed Nectar · PDF pp. 195–204", "دی سییلڈ نیکٹر · پی ڈی ایف صفحات 195–204"),
      sourcePages: "195–204",
      researchIds: [
        "E024",
        "MT030"
      ],
      chronologyNote: L("Fought in 5 AH, 627 CE, after the slander affair.", "حدیثِ افک کے بعد پانچ ہجری، 627 عیسوی میں ہوئی۔"),
      sortYear: 627,
      dateConfidence: "conventional"
    },
    {
      id: "hudaybiyyah",
      number: 25,
      phase: "tested",
      title: L("Peace that looked like defeat", "امن جو شکست لگا"),
      shortTitle: L("The Treaty of al-Ḥudaybiyyah", "صلحِ حدیبیہ"),
      date: L("628 CE · 6 AH · Dhu al-Qa‘dah", "628 عیسوی · چھ ہجری · ذوالقعدہ"),
      place: L("Al-Ḥudaybiyyah", "حدیبیہ"),
      arabic: "صلح الحديبية",
      translit: "Ṣulḥ al-Ḥudaybiyyah",
      traits: [
        "wisdom",
        "patience",
        "justice"
      ],
      people: [
        "abu-bakr",
        "umar",
        "uthman"
      ],
      threads: [
        "strategy"
      ],
      spark: L("The Prophet ﷺ accepted a treaty at al-Ḥudaybiyyah that appeared difficult for the Muslims but opened the way to greater success.", "نبی ﷺ نے حدیبیہ پر ایسا معاہدہ قبول کیا جو مسلمانوں کے لیے مشکل لگا، مگر زیادہ بڑی کامیابی کا راستہ کھول گیا۔"),
      story: L("The treaty paused hostilities and created conditions for wider contact, travel and the spread of Islam. The choice required restraint, consultation and trust in a larger outcome.", "معاہدے نے جنگ روکی اور وسیع رابطے، سفر اور اسلام کے پھیلاؤ کے لیے ماحول بنایا۔ اس فیصلے کے لیے پابندی، مشورہ اور بڑے نتیجے پر اعتماد ضروری تھا۔"),
      context: L("Some companions initially saw the terms as a setback. The قرآن described the outcome as a clear victory, revealing the difference between immediate appearances and long-term good.", "کچھ صحابہ نے شرائط ابتدائی طور پر ناکامی سمجھیں۔ قرآن نے نتیجے کو واضح فتح کہا، جو فوری ظاہر اور طویل مدتی بھلائی کے درمیان فرق دکھاتا ہے۔"),
      lesson: L("Wisdom can choose a long-term good over the appearance of immediate triumph.", "حکمت فوری فتح کے ظاہر کے بجائے طویل مدتی بھلائی منتخب کر سکتی ہے۔"),
      traitText: L("Patience at al-Ḥudaybiyyah was strategic patience: accepting a difficult present for a greater future.", "حدیبیہ میں صبر حکمتِ عمل کا صبر تھا: بڑے مستقبل کے لیے مشکل حال قبول کرنا۔"),
      question: L("Where might a short-term disappointment be protecting a longer-term good?", "کہاں قصر مدت کی ناکامی طویل مدتی بھلائی کی حفاظت کر رہی ہے؟"),
      narration: L("The Treaty of Hudaybiyyah appeared difficult for the Muslims, but it opened the way to greater success. It paused hostilities and created conditions for wider contact and travel. The choice required restraint, consultation and trust in a larger outcome. Wisdom can choose long-term good over immediate triumph.", "صلحِ حدیبیہ مسلمانوں کے لیے مشکل لگا، مگر اس نے زیادہ بڑی کامیابی کا راستہ کھولا۔ اس نے جنگ روکی اور وسیع رابطے و سفر کا ماحول بنایا۔ فیصلے کے لیے پابندی، مشورہ اور بڑے نتیجے پر اعتماد ضروری تھا۔ حکمت فوری فتح کے بجائے طویل مدتی بھلائی منتخب کر سکتی ہے۔"),
      quran: [
        {
          ref: "48:1–29",
          surah: "Al-Fatḥ",
          surahNumber: 48,
          relationship: "direct",
          theme: L("Sūrah al-Fatḥ presents the outcome of al-Ḥudaybiyyah as a clear victory.", ""),
          url: "https://quran.com/48"
        },
        {
          ref: "48:18",
          surah: "Al-Fatḥ",
          surahNumber: 48,
          relationship: "context",
          theme: L("The pledge under the tree at al-Ḥudaybiyyah is directly recalled.", ""),
          url: "https://quran.com/48"
        }
      ],
      source: L("The Sealed Nectar · PDF pp. 213–220", "دی سییلڈ نیکٹر · پی ڈی ایف صفحات 213–220"),
      sourcePages: "213–220",
      researchIds: [
        "E025",
        "MT031"
      ],
      chronologyNote: L("Concluded in Dhu al-Qa‘dah 6 AH, 628 CE, before Khaybar.", "چھ ہجری ذوالقعدہ، 628 عیسوی میں ہوا، خیبر سے پہلے۔"),
      sortYear: 628,
      dateConfidence: "conventional"
    },
    {
      id: "letters-to-rulers",
      number: 26,
      phase: "tested",
      title: L("An invitation beyond Arabia", "عرب سے باہر ایک دعوت"),
      shortTitle: L("Letters to rulers", "حکمرانوں کے نام خطوط"),
      date: L("628 CE · Late 6–early 7 AH", "628 عیسوی · چھ ہجری کے آخر اور سات ہجری کے آغاز"),
      place: L("Madinah → Byzantium, Persia, Egypt and beyond", "مدینہ ← روم، فارس، مصر اور دیگر"),
      arabic: "رسائل إلى الملوك",
      translit: "Rasā’il ilā al-Mulūk",
      traits: [
        "wisdom",
        "courage",
        "humility"
      ],
      people: [
        "hatib",
        "abdullah-hudhafah",
        "dihyah",
        "negus",
        "muqawqis",
        "heraclius",
        "chosroes",
        "al-mundhir"
      ],
      threads: [
        "community"
      ],
      spark: L("After al-Ḥudaybiyyah, the Prophet ﷺ sent invitations to rulers beyond Arabia, presenting Islam as a message for all people.", "حدیبیہ کے بعد نبی ﷺ نے عرب سے باہر کے حکمراؤں کو دعوتیں بھیجیں، اسلام کو سب کے لیے پیغام کے طور پر پیش کرتے ہوئے۔"),
      story: L("Envoys carried letters to the Byzantine and Persian rulers, the governor of Egypt and other leaders. The correspondence used a common diplomatic language of invitation, responsibility and security, while responses varied.", "ایلچیوں نے روم و فارس کے حکمراں، مصر کے گورنر اور دوسرے سربراہان کے نام خطوط پہنچائے۔ خطوط میں دعوت، ذمہ داری اور حفاظت کا مشترک سفارتی زبان استعمال ہوئی، جبکہ جوابات مختلف تھے۔"),
      context: L("The letters came just before Khaybar, not after it. They show that the mission’s horizon was universal even while political and military challenges remained close to home.", "خطوط خیبر سے تھوڑا پہلے بھیجے گئے، بعد میں نہیں۔ یہ دکھاتے ہیں کہ سیاسی و عسکری چیلنجوںں کے قریب ہوتے ہوئے بھی مشن کا افق عالمی تھا۔"),
      lesson: L("A universal message can speak with wisdom, dignity and respect beyond the boundaries of one community.", "عالمی پیغام حکمت، وقار اور اپنے معاشرے کی حدود سے آگے احترام کے ساتھ بول سکتا ہے۔"),
      traitText: L("Humility did not mean weakness; the invitation was confident without needing to humiliate other rulers.", "تواضع کمزوری نہیں تھا؛ دعوت دوسرے حکمراؤں کو ذلیل کیے بغیر پراعتماد تھی۔"),
      question: L("How can you communicate a deeply held truth without stripping another person of dignity?", "آپ اپنے گہری یقین کیسے ایسی بیان کر سکتے ہیں جو دوسرے کی عزت نہ چھینے؟"),
      narration: L("After Hudaybiyah, the Prophet sent invitations to rulers beyond Arabia. Envoys carried letters to Byzantium, Persia, Egypt and other leaders. The correspondence presented Islam as a message for all people and used a language of invitation and responsibility. The letters came just before Khaybar.", "حدیبیہ کے بعد نبی ﷺ نے عرب سے باہر حکمراؤں کو دعوتیں بھیجیں۔ ایلچیوں نے روم، فارس، مصر اور دوسرے سربراہان کے نام خطوط پہنچائے۔ خطوط اسلام کو سب کے لیے پیغام کے طور پر پیش کرتے تھے۔ یہ خطوط خیبر سے تھوڑا پہلے بھیجے گئے۔"),
      quran: [
        {
          ref: "21:107",
          surah: "Al-Anbiyā’",
          surahNumber: 21,
          relationship: "ethical",
          theme: L("The Prophet ﷺ is described as a mercy to the worlds.", ""),
          url: "https://quran.com/21"
        },
        {
          ref: "34:28",
          surah: "Saba’",
          surahNumber: 34,
          relationship: "ethical",
          theme: L("The قرآن describes the Prophet ﷺ as sent to all people.", ""),
          url: "https://quran.com/34"
        },
        {
          ref: "3:64",
          surah: "Āl ‘Imrān",
          surahNumber: 3,
          relationship: "context",
          theme: L("The call to a common word is reflected in the reported correspondence with the ruler of Egypt.", ""),
          url: "https://quran.com/3"
        }
      ],
      source: L("The Sealed Nectar · PDF pp. 221–231", "دی سییلڈ نیکٹر · پی ڈی ایف صفحات 221–231"),
      sourcePages: "221–231",
      researchIds: [
        "E026",
        "MT032"
      ],
      chronologyNote: L("Decided late in 6 AH and sent in early 7 AH, a few days before Khaybar.", "چھ ہجری کے آخر میں فیصلہ ہوا اور سات ہجری کے آغاز میں، خیبر سے چند دن پہلے بھیجا گیا۔"),
      sortYear: 628,
      dateConfidence: "approximate"
    },
    {
      id: "khaybar",
      number: 27,
      phase: "tested",
      title: L("The promise fulfilled at Khaybar", "خیبر پر وعدہ کی تکمیل"),
      shortTitle: L("The campaign of Khaybar", "غزوۂ خیبر"),
      date: L("628 CE · 7 AH · Muḥarram", "628 عیسوی · سات ہجری · محرم"),
      place: L("Khaybar", "خیبر"),
      arabic: "غزوة خيبر",
      translit: "Ghazwat Khaybar",
      traits: [
        "courage",
        "wisdom",
        "justice"
      ],
      people: [
        "ali",
        "safiyyah"
      ],
      threads: [
        "strategy"
      ],
      spark: L("After al-Ḥudaybiyyah and the dispatch of letters, the Muslims campaigned against Khaybar, a fortified centre of continued hostility.", "حدیبیہ اور خطوط کے بعد مسلمانوں نے خیبر پر مہم چلایا، جو جاری دشمنی کا قلعہ بند مرکز تھا۔"),
      story: L("The campaign required preparation, siege and negotiation. The fortified positions fell, and agreements governed the land, produce and continuing presence of its people.", "مہم کے لیے تیاری، محاصرہ اور گفتگو ضروری تھا۔ قلعے سامنے آئے اور زمین، پیداوار اور وہاں کے لوگوں کے قیام کو کنترول کرنے والے معاہدے طے ہوئے۔"),
      context: L("Khaybar came after the treaty and the letters, not before them. It forms part of the post-Ḥudaybiyyah consolidation of security and the mission’s wider horizon.", "خیبر معاہدے اور خطوط کے بعد آیا، ان سے پہلے نہیں۔ یہ حدیبیہ کے بعد تحفظ اور مشن کے وسیع افق کے تسلی بخش مرحلے کا حصہ ہے۔"),
      lesson: L("Strength is responsible when it is joined to negotiation, justice and a clear sense of purpose.", "طاقت تب ذمہ دار ہے جب وہ گفتگو، انصاف اور واضح مقصد سے جڑی ہو۔"),
      traitText: L("Wisdom at Khaybar joined military resolve to practical arrangements rather than endless destruction.", "خیبر میں حکمت نے عسکری عزم کو عملی معاہدوں سے جوڑا، مسلسل تباہی سے نہیں۔"),
      question: L("How do you ensure that strength remains accountable to justice?", "آپ کیسے یقینی بناتے ہیں کہ طاقت انصاف کے تابع رہے؟"),
      narration: L("After Hudaybiyyah and the dispatch of letters, the Muslims campaigned against Khaybar. The fortified centre required preparation, siege and negotiation. Agreements governed the land and its produce. Khaybar came after the treaty and letters, and strength remained accountable to practical justice.", "حدیبیہ اور خطوط کے بعد مسلمانوں نے خیبر پر مہم چلایا۔ قلعہ بند مرکز کے لیے تیاری، محاصرہ اور گفتگو ضروری تھی۔ معاہدوں نے زمین اور پیداوار کنٹرول کی۔ خیبر معاہدے اور خطوط کے بعد آیا اور طاقت عملی انصاف کے تابع رہی۔"),
      quran: [
        {
          ref: "48:18–21",
          surah: "Al-Fatḥ",
          surahNumber: 48,
          relationship: "direct",
          theme: L("The قرآن recalls the pledge, the victory and the spoils associated with Khaybar.", ""),
          url: "https://quran.com/48"
        }
      ],
      source: L("The Sealed Nectar · PDF pp. 233–239", "دی سییلڈ نیکٹر · پی ڈی ایف صفحات 233–239"),
      sourcePages: "233–239",
      researchIds: [
        "E027"
      ],
      chronologyNote: L("Fought in Muḥarram 7 AH, 628 CE, shortly after the letters were dispatched.", "سات ہجری محرم، 628 عیسوی میں، خطوط بھیجنے کے تھوڑا بعد ہوئی۔"),
      sortYear: 628,
      dateConfidence: "conventional"
    },
    {
      id: "conquest-makkah",
      number: 28,
      phase: "completion",
      title: L("A return without revenge", "بے انتقام واپسی"),
      shortTitle: L("The Conquest of Makkah", "فتحِ مکہ"),
      date: L("630 CE · 8 AH · Ramaḍān", "630 عیسوی · آٹھ ہجری · رمضان"),
      place: L("Makkah", "مکہ"),
      arabic: "فتح مكة",
      translit: "Fatḥ Makkah",
      traits: [
        "mercy",
        "justice",
        "courage"
      ],
      people: [
        "abu-sufyan",
        "ikrimah",
        "bilal"
      ],
      threads: [
        "mercy"
      ],
      spark: L("The Prophet ﷺ entered Makkah with a large Muslim force and secured the city with remarkable restraint.", "نبی ﷺ بڑے مسلم لشکر کے ساتھ مکہ داخل ہوئے اور شہر کو غیر معمولی پابندی سے محفوظ کیا۔"),
      story: L("The people who had persecuted the believers for years now faced a victorious army. Instead of widespread retaliation, the Prophet ﷺ granted general amnesty and purified the Ka‘bah of idols.", "سالہا مومنوں پر اذیت دینے والے لوگ اب فاتح لشکر کے سامنے تھے۔ وسیع پیمانے پر بدلے کے بجائے نبی ﷺ نے عام معافی دی اور کعبہ سے بتوں کو صاف کیا۔"),
      context: L("The conquest transformed the religious and political centre of Arabia. Mercy and justice were visible together in how victory was handled.", "فتح نے عرب کے مذہبی و سیاسی مرکز کو بدل دیا۔ فتح کو سنبھالنے کے طریقے میں رحمت اور انصاف ساتھ نظر آئے۔"),
      lesson: L("Real strength includes the power to show mercy when revenge is possible.", "اصل طاقت میں یہ بھی ہے کہ جب بدلہ ممکن ہو تو رحمت کی جا سکے۔"),
      traitText: L("The conquest revealed mercy at the moment when power could most easily have become vengeance.", "فتح نے اس لمحے رحمت دکھائی جب طاقت کو بدلہ بننا سب سے آسان تھا۔"),
      question: L("When have you had power over someone—and chosen mercy instead?", "آپ کو کسی پر طاقت کب ملی اور آپ نے بدلے کے بجائے رحمت کیوں چنی؟"),
      narration: L("The Prophet entered Makkah with a large Muslim force and secured the city with remarkable restraint. Instead of widespread retaliation, he granted general amnesty and purified the Kaaba of idols. The conquest transformed Arabia. Real strength includes the power to show mercy when revenge is possible.", "نبی ﷺ بڑے مسلم لشکر کے ساتھ مکہ داخل ہوئے اور شہر غیر معمولی پابندی سے محفوظ کیا۔ وسیع پیمانے پر بدلے کے بجائے انہوں نے عام معافی دی اور کعبہ سے بت صاف کیے۔ فتح نے عرب بدل دیا۔ اصل طاقت میں بدلے کے بجائے رحمت کرنا بھی شامل ہے۔"),
      quran: [
        {
          ref: "110:1–3",
          surah: "An-Naṣr",
          surahNumber: 110,
          relationship: "direct",
          theme: L("Sūrah an-Naṣr is connected with the victory and the entry of people into Islam.", ""),
          url: "https://quran.com/110"
        },
        {
          ref: "12:92",
          surah: "Yūsuf",
          surahNumber: 12,
          relationship: "ethical",
          theme: L("The قرآنic theme of pardon and dismissal of blame echoes the mercy shown.", ""),
          url: "https://quran.com/12"
        }
      ],
      source: L("The Sealed Nectar · PDF pp. 249–267", "دی سییلڈ نیکٹر · پی ڈی ایف صفحات 249–267"),
      sourcePages: "249–267",
      researchIds: [
        "E028",
        "MT033"
      ],
      chronologyNote: L("Makkah was conquered in Ramaḍān 8 AH, 630 CE.", "مکہ کی فتح آٹھ ہجری رمضان، 630 عیسوی میں ہوئی۔"),
      sortYear: 630,
      dateConfidence: "conventional"
    },
    {
      id: "hunayn-taif",
      number: 29,
      phase: "completion",
      title: L("Victory that learned humility", "فتح جو تواضع سیکھی"),
      shortTitle: L("Ḥunayn & Ṭā’if", "حنین اور طائف"),
      date: L("630 CE · 8 AH · Shawwāl", "630 عیسوی · آٹھ ہجری · شوال"),
      place: L("Ḥunayn → Ṭā’if", "حنین ← طائف"),
      arabic: "غزوة حنين",
      translit: "Ghazwat Ḥunayn",
      traits: [
        "gratitude",
        "humility",
        "tawakkul"
      ],
      people: [],
      threads: [
        "mercy"
      ],
      spark: L("Soon after the Conquest of Makkah, the Muslim army faced a difficult reversal at Ḥunayn before recovering and besieging Ṭā’if.", "فتحِ مکہ کے تھوڑا بعد مسلم لشکر کو حنین میں مشکل میں ڈالا گیا، پھر اس نے بحالی کی اور طائف کا محاصرہ کیا۔"),
      story: L("The early confidence of the army was shaken, and many fled before the Prophet ﷺ and a steadfast group held their ground. The Muslims recovered, won the encounter and later ended the siege of Ṭā’if.", "لشکر کے ابتدائی اعتماد کو دھچکا لگا اور نبی ﷺ کے مستقل گروہ کے ساتھ کئی لوگ بھاگ گئے۔ مسلمانوں نے بحال ہوکر موڑ پکڑا اور بعد میں طائف کا محاصرہ ختم کیا۔"),
      context: L("The قرآن used the event to correct the temptation to rely on numbers. The recovery showed the importance of courage, forgiveness and trust in Allah.", "قرآن نے اس واقعے سے تعداد پر اعتماد کے برایں کو درست کیا۔ بحالی نے بہادری، معافی اور اللہ پر توکل کی اہمیت دکھائی۔"),
      lesson: L("Gratitude keeps victory from turning into arrogance.", "شکریہ فتح کو تکبر میں بدلنے سے روکتی ہے۔"),
      traitText: L("Humility after Ḥunayn meant recognising that numbers and past success are not guarantees.", "حنین کے بعد تواضع کا مطلب تسلیم کرنا تھا کہ تعداد اور پچھلی کامیابی ضمانتیں نہیں۔"),
      question: L("Where might past success be making you overconfident today?", "آج کہاں پچھلی کامیابی آپ کو حد سے زیادہ پراعتماد بنا رہی ہے؟"),
      narration: L("Soon after the Conquest of Makkah, the Muslim army faced a difficult reversal at Hunayn before recovering. The Quran used the event to correct reliance on numbers. The Muslims recovered and later ended the siege of Taif. Gratitude keeps victory from turning into arrogance.", "فتحِ مکہ کے تھوڑا بعد مسلم لشکر حنین میں مشکل میں پڑا، پھر بحال ہوا۔ قرآن نے تعداد پر اعتماد کو درست کیا۔ مسلمانوں نے موڑ پکڑا اور بعد میں طائف کا محاصرہ ختم کیا۔ شکریہ فتح کو تکبر میں بدلنے سے روکتی ہے۔"),
      quran: [
        {
          ref: "9:25–27",
          surah: "At-Tawbah",
          surahNumber: 9,
          relationship: "direct",
          theme: L("Sūrah at-Tawbah directly recalls Ḥunayn and corrects reliance on numbers.", ""),
          url: "https://quran.com/9"
        }
      ],
      source: L("The Sealed Nectar · PDF pp. 258–267", "دی سییلڈ نیکٹر · پی ڈی ایف صفحات 258–267"),
      sourcePages: "258–267",
      researchIds: [],
      chronologyNote: L("Fought in Shawwāl 8 AH, 630 CE, shortly after the Conquest of Makkah.", "فتحِ مکہ کے تھوڑا بعد آٹھ ہجری شوال، 630 عیسوی میں ہوئی۔"),
      sortYear: 630,
      dateConfidence: "conventional"
    },
    {
      id: "tabuk",
      number: 30,
      phase: "completion",
      title: L("The difficult journey north", "شمال کی طرف مشکل سفر"),
      shortTitle: L("The expedition of Tabūk", "غزوۂ تبوک"),
      date: L("630 CE · 9 AH · Rajab", "630 عیسوی · نو ہجری · رجب"),
      place: L("Madinah → Tabūk", "مدینہ ← تبوک"),
      arabic: "غزوة تبوك",
      translit: "Ghazwat Tabūk",
      traits: [
        "patience",
        "courage",
        "tawakkul"
      ],
      people: [
        "kaab-malik",
        "uthman",
        "abu-bakr",
        "umar"
      ],
      threads: [
        "strategy"
      ],
      spark: L("The Prophet ﷺ led a difficult expedition to Tabūk amid heat, scarcity and the threat of Byzantine power.", "نبی ﷺ نے گرمی، قلت اور روم کی طاقت کے خطرے کے درمیان تبوک کی مشکل مہم کی قیادت کی۔"),
      story: L("The journey tested sacrifice, sincerity and endurance. Many believers contributed generously, while three who stayed behind later told the truth and received forgiveness after a period of accountability.", "سفر نے قربانی، خلوص اور برداشت کو آزمایا۔ کئی مومنوں نے سخاوت سے تعاون کیا، جبکہ پیچھے رہ جانے والوں میں سے تینوں نے بعد میں سچ بول کر مواخات کے بعد معافی پائی۔"),
      context: L("Tabūk showed a maturing community learning to distinguish sincere commitment from excuses. The قرآن addressed both the call to strive and the repentance of those who lagged.", "تبوک نے ایک بالغ معاشرہ کو خلوص اور بہانوں میں فرق کرنا سکھایا۔ قرآن نے جد و جہد کی دعوت اور پیچھے رہ جانے والوں کی توبہ دونوں کا ذکر کیا۔"),
      lesson: L("Sincerity is shown not only in public effort, but in honest accountability when we fall short.", "خلوص صرف عوامی کوشش میں نہیں، بلکہ کمی پر دیاندارانہ جواب دہی میں بھی دکھتا ہے۔"),
      traitText: L("Patience at Tabūk included the discipline to tell the truth about personal failure.", "تبوک میں صبر کی نقصانہ ذاتی ناکامی پر سچ بولنے کا نظم و ضبط بھی تھا۔"),
      question: L("Where do you need to replace an excuse with honest accountability?", "آپ کو کہاں بہانے کی بجائے دیاندارانہ جواب دہی اختیار کرنی ہے؟"),
      narration: L("The Prophet led a difficult expedition to Tabuk amid heat, scarcity and the threat of Byzantine power. The journey tested sacrifice, sincerity and endurance. Three who stayed behind later told the truth and received forgiveness after accountability. Sincerity includes honest accountability when we fall short.", "نبی ﷺ نے گرمی، قلت اور روم کی طاقت کے خطرے میں تبوک کی مشکل مہم کی قیادت کی۔ سفر نے قربانی، خلوص اور برداشت آزمائی۔ پیچھے رہ جانے والوں میں سے تینوں نے بعد میں سچ بول کر مواخات کے بعد معافی پائی۔ خلوص میں کمی پر دیاندارانہ جواب دہی بھی شامل ہے۔"),
      quran: [
        {
          ref: "9:38–129",
          surah: "At-Tawbah",
          surahNumber: 9,
          relationship: "direct",
          theme: L("Sūrah at-Tawbah directly addresses Tabūk and those who stayed behind.", ""),
          url: "https://quran.com/9"
        },
        {
          ref: "9:117–118",
          surah: "At-Tawbah",
          surahNumber: 9,
          relationship: "direct",
          theme: L("The acceptance of repentance for the three is explicitly recalled.", ""),
          url: "https://quran.com/9"
        }
      ],
      source: L("The Sealed Nectar · PDF pp. 272–280", "دی سییلڈ نیکٹر · پی ڈی ایف صفحات 272–280"),
      sourcePages: "272–280",
      researchIds: [
        "E029"
      ],
      chronologyNote: L("Expedition in Rajab 9 AH, 630 CE, after Ḥunayn and before the Farewell Pilgrimage.", "حنین کے بعد اور حجۂ الوداع سے پہلے نو ہجری رجب، 630 عیسوی میں۔"),
      sortYear: 630,
      dateConfidence: "conventional"
    },
    {
      id: "farewell-hajj",
      number: 31,
      phase: "completion",
      title: L("The final gathering", "آخری اجتماع"),
      shortTitle: L("The Farewell Pilgrimage", "حجۂ الوداع"),
      date: L("632 CE · 10 AH · Dhu al-Ḥijjah", "632 عیسوی · دس ہجری • ذوالحجہ"),
      place: L("‘Arafah, Makkah", "عرفات، مکہ"),
      arabic: "حجة الوداع",
      translit: "Ḥajjat al-Wadā‘",
      traits: [
        "mercy",
        "justice",
        "wisdom"
      ],
      people: [
        "abu-bakr",
        "umar",
        "uthman",
        "ali"
      ],
      threads: [
        "mercy"
      ],
      spark: L("During the Farewell Pilgrimage, the Prophet ﷺ addressed a vast gathering and distilled the essentials of faith and character.", "حجۂ الوداع میں نبی ﷺ نے عظیم اجتماع سے خطاب کیا اور ایمان و کردار کے بنیادی حقوق بیان کیے۔"),
      story: L("His final sermon emphasised the sanctity of life and wealth, the rights of people, justice and the rejection of superiority based on lineage. The gathering became a lasting ethical compass.", "ان کے آخری خطاب میں جان و مال کی حرمت، حقوقِ الناس، انصاف اور نسب کی بنیاد پر برتری کے رد پر زور تھا۔ یہ اجتماع مستقل اخلاقی کمپاس بنا۔"),
      context: L("This was his final major public teaching moment. Soon afterward, Sūrah an-Naṣr was revealed, signalling the completion of his mission.", "یہ ان کا آخری بڑا عوامی تعلیمی موقع تھا۔ تھوڑا بعد سورۃ النصر نازل ہوئی جس نے مشن کی تکمیل کی خبر دی۔"),
      lesson: L("A lasting legacy is not only what we say, but what we make people responsible to protect.", "مستقل میراث صرف ہماری باتیں نہیں، بلکہ وہ بھی ہے جنہیں ہم دوسروں کو محفوظ رکھنے کا ذمہ دار بناتے ہیں۔"),
      traitText: L("The Farewell Sermon joined worship and social ethics: sacred duty is measured in how people treat one another.", "حجۂ الوداع نے عبادت و معاشرتی اخلاق جوڑے: مقدس ذمہ داری اس بات سے ناپی جاتی ہے کہ لوگ ایک دوسرے کے ساتھ کیسے رہتے ہیں۔"),
      question: L("What do you want your legacy to make other people responsible to protect?", "آپ چاہتے ہیں آپ کی میراث دوسروں کو کس چیز کی حفاظت کا ذمہ دار بنائے؟"),
      narration: L("During the Farewell Pilgrimage, the Prophet addressed a vast gathering and distilled the essentials of faith and character. His sermon emphasised life, wealth, people’s rights, justice and the rejection of lineage-based superiority. A lasting legacy makes people responsible to protect what is sacred.", "حجۂ الوداع میں نبی ﷺ نے عظیم اجتماع سے خطاب کیا اور ایمان و کردار کے بنیادی حقوق بیان کیے۔ خطاب میں جان، مال، حقوقِ الناس، انصاف اور نسبی برتری کے رد پر زور تھا۔ مستقل میراث لوگوں کو مقدس کی حفاظت کا ذمہ دار بناتی ہے۔"),
      quran: [
        {
          ref: "5:3",
          surah: "Al-Mā’idah",
          surahNumber: 5,
          relationship: "direct",
          theme: L("The قرآن declares the completion of religion in the context of the Farewell Pilgrimage.", ""),
          url: "https://quran.com/5"
        },
        {
          ref: "110:1–3",
          surah: "An-Naṣr",
          surahNumber: 110,
          relationship: "direct",
          theme: L("The surah of victory and forgiveness is connected with the closing phase of the mission.", ""),
          url: "https://quran.com/110"
        },
        {
          ref: "22:27",
          surah: "Al-Ḥajj",
          surahNumber: 22,
          relationship: "context",
          theme: L("The call to pilgrimage gives background to the gathering.", ""),
          url: "https://quran.com/22"
        }
      ],
      source: L("The Sealed Nectar · PDF pp. 298–302", "دی سییلڈ نیکٹر · پی ڈی ایف صفحات 298–302"),
      sourcePages: "298–302",
      researchIds: [
        "E030",
        "MT034"
      ],
      chronologyNote: L("Performed in Dhu al-Ḥijjah 10 AH, 632 CE.", "دس ہجری ذوالحجہ، 632 عیسوی میں ادا ہوا۔"),
      sortYear: 632,
      dateConfidence: "conventional"
    },
    {
      id: "final-passing",
      number: 32,
      phase: "completion",
      title: L("The mission remains", "مشن باقی رہ گیا"),
      shortTitle: L("The final passing", "آخری رخصت"),
      date: L("632 CE · 11 AH", "632 عیسوی · گیارہ ہجری"),
      place: L("Madinah", "مدینہ"),
      arabic: "الرحلة إلى الله",
      translit: "Ar-Riḥlah ilā Allāh",
      traits: [
        "mercy",
        "patience",
        "hope"
      ],
      people: [
        "abu-bakr",
        "aishah",
        "ali",
        "fatimah"
      ],
      threads: [
        "mercy"
      ],
      spark: L("After his final illness, the Prophet Muhammad ﷺ passed away in Madinah, leaving a community entrusted with the message and his example.", "آخری بیماری کے بعد نبی محمد ﷺ مدینہ میں وفات پا گئے، اور معاشرے کو پیغام اور ان کے نمونے کی امانت دی گئی۔"),
      story: L("The companions faced grief and uncertainty. Abū Bakr addressed the gathering with steadiness, reminding the community that Muhammad was a messenger and that the message remained. Prayer, brotherhood and responsibility continued.", "صحابہ غم اور غیر یقینی کا سامنا کر گئے۔ ابو بکر نے اجتماع کو مستقل خطاب دیا اور یاد دلایا کہ محمد ایک رسول تھے اور پیغام باقی ہے۔ نماز، اخوت اور ذمہ داری جاری رہی۔"),
      context: L("The passing tested whether the community had understood the message as a relationship with Allah rather than dependence on one person. The قرآن had already prepared them for this moment.", "وفاة نے معاشرے کو آزمایا کہ اس نے پیغام کو ایک شخص کی وابستگی کے بجائے اللہ سے تعلق سمجھا تھا۔ قرآن پہلے ہی اس لمحے کے لیے تیار کر چکا تھا۔"),
      lesson: L("A legacy becomes real when others carry its responsibility after the teacher is gone.", "میراث تب حقیقی ہوتی ہے جب استاد کے چلے جانے کے بعد دوسرے اس کی ذمہ داری اٹھا لیں۔"),
      traitText: L("Hope at the final passing was not denial of grief; it was trust that the message would continue through faithful people.", "آخری رخصت پر امید غم کا انکار نہیں تھا؛ یہ اعتماد تھا کہ پیغام وفادار لوگوں کے ذریعے جاری رہے گا۔"),
      question: L("What responsibility are you ready to carry after someone else has finished their work?", "کسی دوسرے کے کام ختم ہونے کے بعد آپ کونسی ذمہ داری اٹھانے کے لیے تیار ہیں؟"),
      narration: L("After his final illness, the Prophet Muhammad passed away in Madinah. The companions faced grief and uncertainty. Abu Bakr reminded the community that Muhammad was a messenger and that the message remained. A legacy becomes real when others carry its responsibility after the teacher is gone.", "آخری بیماری کے بعد نبی محمد ﷺ مدینہ میں وفات پا گئے۔ صحابہ غم اور غیر یقینی کا سامنا کر گئے۔ ابو بکر نے معاشرے کو یاد دلایا کہ محمد ایک رسول تھے اور پیغام باقی ہے۔ استاد کے چلے جانے کے بعد دوسرے ذمہ داری اٹھائیں تو میراث حقیقی ہوتی ہے۔"),
      quran: [
        {
          ref: "39:30",
          surah: "Az-Zumar",
          surahNumber: 39,
          relationship: "direct",
          theme: L("The قرآن states the reality of death and succession.", ""),
          url: "https://quran.com/39"
        },
        {
          ref: "3:144",
          surah: "Āl ‘Imrān",
          surahNumber: 3,
          relationship: "direct",
          theme: L("The قرآن addresses the believers at the Prophet’s ﷺ passing and warns against turning back.", ""),
          url: "https://quran.com/3"
        }
      ],
      source: L("The Sealed Nectar · PDF pp. 304–310", "دی سییلڈ نیکٹر · پی ڈی ایف صفحات 304–310"),
      sourcePages: "304–310",
      researchIds: [
        "E030",
        "MT035"
      ],
      chronologyNote: L("Passed away in Rabī‘ al-Awwal 11 AH, 632 CE.", "گیارہ ہجری ربیع الاول، 632 عیسوی میں وفات پا گئے۔"),
      sortYear: 632,
      dateConfidence: "conventional"
    }
  ]
};
