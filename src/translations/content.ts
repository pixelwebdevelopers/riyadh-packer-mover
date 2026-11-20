export interface TranslationContent {
  meta: {
    title: string;
    description: string;
    keywords: string;
  };
  topBar: {
    phoneText: string;
    hoursText: string;
    locationText: string;
    langName: string;
  };
  nav: {
    services: string;
    fleet: string;
    districts: string;
    calculator: string;
    process: string;
    faq: string;
    contact: string;
    quoteBtn: string;
  };
  mobileBar: {
    call: string;
    whatsapp: string;
  };
  hero: {
    badge: string;
    titleLine1: string;
    titleLine2: string;
    subtitle: string;
    callNowBtn: string;
    whatsappBtn: string;
    calculateBtn: string;
    stats: {
      moves: string;
      movesLabel: string;
      satisfaction: string;
      satisfactionLabel: string;
      coverage: string;
      coverageLabel: string;
      crew: string;
      crewLabel: string;
    };
    badges: {
      b1: string;
      b2: string;
      b3: string;
      b4: string;
    };
  };
  services: {
    tagline: string;
    title: string;
    subtitle: string;
    items: Array<{
      id: string;
      title: string;
      desc: string;
      features: string[];
      tag: string;
    }>;
  };
  districts: {
    tagline: string;
    title: string;
    subtitle: string;
    coverageNote: string;
    zones: Array<{
      region: string;
      neighborhoods: string[];
      highlight: string;
    }>;
  };
  fleet: {
    tagline: string;
    title: string;
    subtitle: string;
    vehicles: Array<{
      name: string;
      capacity: string;
      idealFor: string;
      features: string[];
    }>;
  };
  calculator: {
    tagline: string;
    title: string;
    subtitle: string;
    propertyType: string;
    propertyOptions: Array<{ label: string; value: string }>;
    fromArea: string;
    toArea: string;
    extraServices: string;
    acService: string;
    packagingService: string;
    storageService: string;
    estimatedCost: string;
    sar: string;
    getExactQuote: string;
    disclaimer: string;
  };
  process: {
    tagline: string;
    title: string;
    subtitle: string;
    steps: Array<{
      stepNumber: string;
      title: string;
      desc: string;
    }>;
  };
  testimonials: {
    tagline: string;
    title: string;
    subtitle: string;
    reviews: Array<{
      name: string;
      location: string;
      text: string;
      service: string;
      stars: number;
    }>;
  };
  faq: {
    tagline: string;
    title: string;
    subtitle: string;
    items: Array<{
      q: string;
      a: string;
    }>;
  };
  contact: {
    tagline: string;
    title: string;
    subtitle: string;
    form: {
      name: string;
      phone: string;
      service: string;
      fromDistrict: string;
      toDistrict: string;
      message: string;
      submitBtn: string;
      successMessage: string;
    };
    directCards: {
      callTitle: string;
      callSubtitle: string;
      callBtn: string;
      waTitle: string;
      waSubtitle: string;
      waBtn: string;
      hoursTitle: string;
      hoursVal: string;
      locTitle: string;
      locVal: string;
    };
  };
  footer: {
    aboutText: string;
    quickLinks: string;
    servicesTitle: string;
    coverageTitle: string;
    contactInfo: string;
    allRightsReserved: string;
    ksaNote: string;
  };
}

export const translations: Record<"ar" | "en", TranslationContent> = {
  ar: {
    meta: {
      title: "شركة نقل عفش بالرياض | دينا نقل اثاث مع الفك والتركيب والتغليف 24 ساعة",
      description: "افضل شركة نقل عفش بالرياض، خدمات نقل اثاث احترافية مع الفك والتركيب، تغليف شامل، دينا نقل مجهزة ومغلقة، فنيين ونجارين محترفين لنقل الفلل والشقق والمكاتب في كافة احياء الرياض وخارجها بأرخص الاسعار.",
      keywords: "نقل عفش بالرياض, شركة نقل اثاث بالرياض, دينا نقل عفش بالرياض, ارخص شركة نقل عفش بالرياض, افضل شركة نقل اثاث, نقل عفش شمال الرياض, نقل عفش شرق الرياض, ونيت نقل عفش, فك وتركيب اثاث, تغليف اثاث بالرياض",
    },
    topBar: {
      phoneText: "+966 53 032 8860",
      hoursText: "متاحون على مدار 24 ساعة طوال أيام الأسبوع",
      locationText: "الرياض، المملكة العربية السعودية (تغطية شاملة لجميع الأحياء)",
      langName: "English",
    },
    nav: {
      services: "خدماتنا",
      fleet: "أسطول النقل",
      districts: "أحياء الرياض",
      calculator: "حاسبة الأسعار",
      process: "طريقة العمل",
      faq: "الأسئلة الشائعة",
      contact: "اتصل بنا",
      quoteBtn: "احصل على عرض سعر",
    },
    mobileBar: {
      call: "اتصال مباشر",
      whatsapp: "واتساب فوري",
    },
    hero: {
      badge: "الخيار الأول والموثوق لنقل العفش في الرياض",
      titleLine1: "شركة نقل عفش بالرياض",
      titleLine2: "بأحدث سيارات دينا المقفلة مع الفك والتركيب",
      subtitle: "نقدم لك أفضل تجربة نقل أثاث آمنة وسريعة في مدينة الرياض مع نجارين متخصصين، تغليف حراري وفقاعي عالي الجودة، وضمان شامل ضد الخدش والكسر.",
      callNowBtn: "اتصل الآن: 0530328860",
      whatsappBtn: "محادثة واتساب فورية",
      calculateBtn: "احسب تكلفة النقل",
      stats: {
        moves: "+12,500",
        movesLabel: "عملية نقل ناجحة بالرياض",
        satisfaction: "99.4%",
        satisfactionLabel: "نسبة رضا العملاء",
        coverage: "100%",
        coverageLabel: "تغطية كافة أحياء الرياض",
        crew: "24/7",
        crewLabel: "جاهزية واستجابة فورية",
      },
      badges: {
        b1: "نجارون وفنيون محترفون",
        b2: "تغليف كرتوني وفقاعي أصلي",
        b3: "دينا نقل مجهزة ومغلقة",
        b4: "ضمان سلامة الأثاث 100%",
      },
    },
    services: {
      tagline: "خدمات متكاملة واحترافية",
      title: "خدمات نقل الأثاث في الرياض وخارجها",
      subtitle: "نوفر باقة شاملة من الخدمات المصممة لتسهيل انتقالك دون أي عناء أو خوف على مقتنياتك الثمينة.",
      items: [
        {
          id: "residential",
          title: "نقل عفش الشقق والفلل والقصور",
          desc: "خدمة متكاملة لنقل أثاث المنازل والمجمعات السكنية مع الترتيب والفرز الاحترافي لكل غرفة لضمان انتقال مريح.",
          features: ["نقل غرف النوم والمجالس", "حماية التحف والزجاجيات", "ترتيب الأثاث في المنزل الجديد", "استخدام رافعات هيدروليكية إن لزم"],
          tag: "الأكثر طلباً",
        },
        {
          id: "assembly",
          title: "فك وتركيب الأثاث والمطابخ والستائر",
          desc: "فريق نجارين متخصصين في فك وإعادة تركيب أثاث ايكيا، والميداس، والمطابخ الجاهزة والتفصيل، وغرف النوم الإيطالية والمحلية.",
          features: ["نجارون ذوو خبرة عالية", "أدوات ومعدات تفكيك دقيقة", "تركيب الستائر واللوحات والشاشات", "إعادة ضبط المفصلات والأدراج"],
          tag: "عمالة مدربة",
        },
        {
          id: "packaging",
          title: "التغليف الاحترافي المتعدد الطبقات",
          desc: "حماية فائقة للأثاث والأجهزة الكهربائية باستخدام البلاستيك الفقاعي، الكرتون المقوى، الاسترتش الحراري، والفوم العازل للصدمات.",
          features: ["كراتين مقواة بأحجام مختلفة", "تغليف خاص للشاشات والأجهزة", "أكياس مبطنة للملابس والفرش", "تغليف ضد الغبار والأتربة"],
          tag: "حماية قصوى",
        },
        {
          id: "commercial",
          title: "نقل الشركات والمكاتب والمؤسسات",
          desc: "نقل مكاتب الشركات والأجهزة الإلكترونية والخوادم والملفات الحساسة بأعلى درجات السرية والسرعة دون تعطيل سير العمل.",
          features: ["ترقيم وتنظيم كراتين الملفات", "نقل كراسي وطاولات المؤتمرات", "حماية الأجهزة والكمبيوترات", "تنفيذ في الإجازات لتوفير الوقت"],
          tag: "خدمة شركات",
        },
        {
          id: "ac-services",
          title: "فك وتركيب وغسيل مكيفات السبلت",
          desc: "فنيو تبريد وتكييف معتمدون لفك مكيفات السبلت والدولابي والشباك ونقلها وتركيبها مع فحص غاز الفريون والتمديدات النحاسية.",
          features: ["فحص وصيانة غاز التبريد", "تمديدات نحاسية معزولة", "تنظيف الفلاتر والوحدات", "ضمان التشغيل والتبريد"],
          tag: "فني تكييف",
        },
        {
          id: "intercity",
          title: "نقل العفش بين مدن المملكة",
          desc: "رحلات نقل يومية من الرياض إلى جدة، الدمام، الخبر، مكة المكرمة، المدينة المنورة، القصيم، وتبوك بشاحنات حديثة وسريعة.",
          features: ["دينا مغلقة ومؤمنة للمسافات الطويلة", "تثبيت محكم للأثاث لمنع الحركة", "تتبع مسار الشاحنة", "توصيل من الباب إلى الباب"],
          tag: "بين المدن",
        },
      ],
    },
    districts: {
      tagline: "تغطية شاملة لكل زاوية في العاصمة",
      title: "أحياء الرياض التي نخدمها على مدار 24 ساعة",
      subtitle: "سياراتنا متمركزة بالقرب منك في جميع مناطق الرياض لضمان الوصول إليك في غضون 30 دقيقة فقط.",
      coverageNote: "نغطي كافة أحياء الرياض بلا استثناء، بالإضافة للمحافظات القريبة مثل الدرعية، الخرج، المزاحمية، ورماح.",
      zones: [
        {
          region: "شمال الرياض",
          highlight: "وصول سريع خلال 25 دقيقة",
          neighborhoods: ["الملقا", "الصحافة", "الياسمين", "النرجس", "حطين", "العارض", "الربيع", "الوادي", "الغدير", "النفل", "القيروان"],
        },
        {
          region: "شرق الرياض",
          highlight: "أسطول سيارات دينا متأهب دائماً",
          neighborhoods: ["الروضة", "الحمراء", "اليرموك", "المونسية", "إشبيلية", "القادسية", "الرمال", "القرطبة", "النهضة", "الخليج"],
        },
        {
          region: "وسط الرياض وحي السفارات",
          highlight: "خدمات خاصة للشركات والدبلوماسيين",
          neighborhoods: ["العليا", "السليمانية", "الورود", "الملز", "المربع", "حي السفارات (DQ)", "المعذر", "النموذجية"],
        },
        {
          region: "غرب الرياض",
          highlight: "نجارون وعمال متواجدون باستمرار",
          neighborhoods: ["ضاحية لبن", "طويق", "السويدي", "العريجاء", "الدرعية", "البديعة", "شبرا", "ظهرة لبن"],
        },
        {
          region: "جنوب الرياض",
          highlight: "أسعار اقتصادية وعروض مستمرة",
          neighborhoods: ["الشفا", "العزيزية", "بدر", "الدار البيضاء", "الحزم", "المروة", "المنصورة", "الفواز"],
        },
      ],
    },
    fleet: {
      tagline: "أسطولنا جاهز ومجهز",
      title: "سيارات وشاحنات دينا نقل العفش بالرياض",
      subtitle: "نمتلك أسطولاً حديثاً ومجهزاً بالكامل من الشاحنات المغلقة والمبطنة لحماية الأثاث من حرارة شمس الرياض والغبار والأمطار.",
      vehicles: [
        {
          name: "دينا جامبو مقفلة ومبطنة (كبيرة)",
          capacity: "حمولة حتى 5 أطنان / طول 6 متر",
          idealFor: "فلل كاملة، منازل كبيرة، مكاتب شركات",
          features: ["صندوق معزول حرارياً ومحكم الغلق", "جوانب مبطنة لحماية الأثاث من الخدوش", "أحزمة تثبيت هيدروليكية وميكانيكية", "مجهزة لقطع المسافات الطويلة بين المدن"],
        },
        {
          name: "دينا متوسطة مغلقة (ستاندرد)",
          capacity: "حمولة حتى 3 أطنان / طول 4.5 متر",
          idealFor: "شقق 3 إلى 4 غرف، أثاث عائلي",
          features: ["مرونة وسرعة في دخول شوارع الرياض السكنية", "حماية كاملة من الأتربة وأشعة الشمس", "أرضية ملساء ومثبتات قوية", "فريق عمل كامل مكون من نجار وعمال"],
        },
        {
          name: "ونيت نقل سريع ومفتوح/شراع",
          capacity: "حمولة 1.5 طن",
          idealFor: "شقق استوديو، نقل قطع فردية، أجهزة كهربائية",
          features: ["وصول فوري وأسعار اقتصادية جداً", "تغطية بشراع واقٍ من المطر والغبار", "مثالي للطلبات المستعجلة والنقل الجزئي", "سائق وفني للمساعدة في التحميل"],
        },
      ],
    },
    calculator: {
      tagline: "شفافية مطلقة في الأسعار",
      title: "احسب التكلفة التقريبية لنقل أثاثك فوراً",
      subtitle: "حدد تفاصيل منزلك واحصل على تقدير فوري للتكلفة، ثم أرسل الطلب مباشرة إلى الواتساب لحجز موعدك.",
      propertyType: "نوع وحجم المسكن",
      propertyOptions: [
        { label: "شقة استوديو / غرفة وصالة", value: "studio" },
        { label: "شقة سكنية (2 - 3 غرف)", value: "apartment-small" },
        { label: "شقة كبيرة (4 - 5 غرف)", value: "apartment-large" },
        { label: "فيلا سكنية متوسطة", value: "villa-medium" },
        { label: "فيلا كبيرة / قصر", value: "villa-large" },
        { label: "مكتب إداري أو شركة", value: "office" },
      ],
      fromArea: "الحي الحالي (مكان التحميل)",
      toArea: "الحي الجديد (مكان التنزيل)",
      extraServices: "خدمات إضافية ترغب بها",
      acService: "فك وتركيب مكيفات سبلت",
      packagingService: "تغليف شامل بالكرتون والفقاعات",
      storageService: "تخزين أثاث مؤقت",
      estimatedCost: "التكلفة التقديرية المبدئية:",
      sar: "ريال سعودي",
      getExactQuote: "تأكيد الطلب والحصول على الخصم عبر الواتساب",
      disclaimer: "* السعر النهائي يخضع للمعاينة الفعلية وتحديد عدد المكيفات والمسافة بدقة. نوفر دائماً أفضل وأرخص سعر في الرياض.",
    },
    process: {
      tagline: "خطوات مدروسة وبسيطة",
      title: "كيف تتم عملية نقل الأثاث معنا؟",
      subtitle: "نتبع بروتوكول عمل صارم يضمن انتقال مقتنياتك من الباب إلى الباب بأعلى درجات الأمان والسرعة.",
      steps: [
        {
          stepNumber: "01",
          title: "التواصل وتحديد الموعد",
          desc: "اتصل بنا أو تواصل عبر الواتساب لتحديد حجم الأثاث وموقعي التحميل والتسليم وتحديد موعد مناسب لك.",
        },
        {
          stepNumber: "02",
          title: "الفك والتغليف المتقن",
          desc: "يصل فريقنا بموعده المحدد، ويقوم النجارون بفك الغرف والمطابخ، وتغليف كل قطعة بالبلاستيك الفقاعي والكرتون المقوى.",
        },
        {
          stepNumber: "03",
          title: "التحميل الآمن والتحرك",
          desc: "ترتيب وتثبيت الأثاث داخل شاحنات دينا المقفلة بطريقة هندسية تمنع أي احتكاك أو صدمات أثناء القيادة في طرق الرياض.",
        },
        {
          stepNumber: "04",
          title: "التنزيل والتركيب والتسليم",
          desc: "تنزيل الأثاث في مسكنك الجديد، وإعادة تركيبه بالكامل، وتثبيت الستائر والمكيفات، ووضع كل قطعة في مكانها المخصص.",
        },
      ],
    },
    testimonials: {
      tagline: "ثقة أهل الرياض بنا",
      title: "ماذا يقول عملاؤنا في الرياض؟",
      subtitle: "نفتخر بخدمة آلاف العائلات والشركات في مختلف أحياء العاصمة مع تقييمات استثنائية تعكس التزامنا بالدقة والأمانة.",
      reviews: [
        {
          name: "أبو فهد القحطاني",
          location: "حي الملقا، الرياض",
          text: "ما شاء الله تبارك الله، تجربة نقل فيلا من حي الياسمين إلى الملقا تمت بكل احترافية. النجار ممتاز في فك غرف النوم الإيطالية والمطابخ، والعمال حرصوا على تغليف كل قطعة زجاجية. أنصح بهم بشدة.",
          service: "نقل فيلا كاملة مع الفك والتغليف",
          stars: 5,
        },
        {
          name: "م. سلطان الشمري",
          location: "حي الروضة، الرياض",
          text: "التزام رائع بالمواعيد، طلبت دينا نقل عفش ووصلتني في نصف ساعة. دينا مقفلة ونظيفة جداً وسعرهم كان مناسب ومنافس مقارنة بالشركات الثانية في الرياض.",
          service: "دينا نقل عفش سريعة",
          stars: 5,
        },
        {
          name: "أم عبد الله الدوسري",
          location: "حي الصحافة، الرياض",
          text: "أشكر طاقم العمل على تعاملهم الراقي وحرصهم على الأثاث، فكوا 4 مكيفات سبليت وركبوها في الشقة الجديدة وعملوها اختبار تبريد. خدمة ممتازة وأسعار واضحة بدون زيادة.",
          service: "نقل شقة وفك وتركيب مكيفات",
          stars: 5,
        },
        {
          name: "عبد العزيز التميمي",
          location: "حي العليا، الرياض",
          text: "تم نقل مكتب الشركة بالكامل خلال عطلة نهاية الأسبوع دون تعطيل الموظفين. تغليف الشاشات والأوراق كان دقيق جداً وتم ترقيم الصناديق بدقة.",
          service: "نقل مكاتب ومعدات تجارية",
          stars: 5,
        },
      ],
    },
    faq: {
      tagline: "إجابات واضحة ومباشرة",
      title: "الأسئلة الأكثر شيوعاً حول نقل العفش بالرياض",
      subtitle: "كل ما تود معرفته عن الأسعار، الضمانات، مواد التغليف، وتوقيت النقل.",
      items: [
        {
          q: "كم سعر نقل العفش داخل الرياض؟",
          a: "تعتمد تكلفة نقل العفش على حجم السكن (عدد الغرف)، عدد سيارات الدينا المطلوبة، الطابق ووجود مصعد، وما إذا كنت تحتاج فك وتركيب مكيفات وتغليف شامل. تبدأ أسعار الشقق الصغيرة عادة من 300 إلى 500 ريال، بينما الفلل والمنازل الكبيرة يتم تحديدها بدقة بعد المعاينة، ونضمن دائماً تقديم أفضل وأرخص سعر مع الحفاظ على أعلى جودة.",
        },
        {
          q: "هل توفرون سيارات دينا نقل عفش مقفلة؟",
          a: "نعم، كافة شاحناتنا وسيارات الدينا لدينا مقفلة ومجهزة من الداخل ببطانات قماشية وأحزمة تثبيت خاصة لحماية الأثاث تماماً من أشعة الشمس، الغبار، الأمطار، ومطبات الطرق.",
        },
        {
          q: "هل لديكم نجارون لفك وتركيب أثاث ايكيا والمطابخ؟",
          a: "بالتأكيد، لدينا طاقم من أمهر النجارين المتخصصين في فك وتركيب جميع أنواع غرف النوم الوطنية والأجنبية، وأثاث ايكيا، والمطابخ الجاهزة والتفصيل، بالإضافة لفنيين لتركيب الستائر والشاشات.",
        },
        {
          q: "هل تقدمون ضماناً على سلامة الأثاث أثناء النقل؟",
          a: "نعم، نتحمل المسؤولية الكاملة ونقدم ضماناً معتمداً على سلامة كافة القطع المنقولة ضد أي خدش أو كسر، بفضل استخدام مواد تغليف أصلية وطرق تحميل مدروسة.",
        },
        {
          q: "كم يستغرق نقل عفش الشقة أو الفيلا؟",
          a: "نقل الشقة العادية (2 - 3 غرف) يستغرق عادة بين 3 إلى 5 ساعات شاملة الفك والتغليف والنقل والتركيب. أما الفلل الكبيرة فتستغرق يوماً واحداً مع توزيع طاقم عمالة مدرب لتسريع الإنجاز.",
        },
        {
          q: "هل تقومون بنقل العفش خارج الرياض إلى مدن أخرى؟",
          a: "نعم، نقدم خدمات النقل بين المدن من الرياض إلى جدة، مكة المكرمة، الدمام، الخبر، القصيم، المدينة المنورة، تبوك وجميع مناطق المملكة بسيارات مجهزة للمسافات الطويلة.",
        },
      ],
    },
    contact: {
      tagline: "نحن هنا لخدمتك 24/7",
      title: "تواصل معنا واحصل على عرض سعر فوري",
      subtitle: "اتصل بنا مباشرة أو راسلنا عبر الواتساب، ومندوبنا جاهز للإجابة على استفساراتك فوراً.",
      form: {
        name: "الاسم الكريم",
        phone: "رقم الجوال (مثال: 0530328860)",
        service: "الخدمة المطلوبة",
        fromDistrict: "الحي المنقول منه",
        toDistrict: "الحي المنقول إليه",
        message: "تفاصيل إضافية (عدد الغرف، المكيفات، موعد النقل)",
        submitBtn: "إرسال الطلب عبر الواتساب",
        successMessage: "جاري تحويلك إلى الواتساب للتواصل المباشر...",
      },
      directCards: {
        callTitle: "الاتصال الهاتفي المباشر",
        callSubtitle: "تحدث فوراً مع مسؤول التنسيق والحجوزات",
        callBtn: "اتصل الآن: 0530328860",
        waTitle: "محادثة الواتساب الفورية",
        waSubtitle: "أرسل صور العفش واحصل على تسعيرة في دقائق",
        waBtn: "مراسلة عبر واتساب",
        hoursTitle: "ساعات العمل الرسمية",
        hoursVal: "نعمل 24 ساعة يومياً على مدار الأسبوع (بما فيها الجمعة والسبت)",
        locTitle: "المركز الرئيسي والتغطية",
        locVal: "الرياض، المملكة العربية السعودية - سياراتنا متواجدة في كافة الأحياء",
      },
    },
    footer: {
      aboutText: "شركة نقل عفش بالرياض متخصصة في خدمات نقل الأثاث السكني والتجاري، فك وتركيب غرف النوم والمطابخ، تغليف احترافي، وصيانة مكيفات بأحدث سيارات الدينا المقفلة في الرياض وكافة مدن المملكة.",
      quickLinks: "روابط سريعة",
      servicesTitle: "خدماتنا المميزة",
      coverageTitle: "مناطق الخدمة بالرياض",
      contactInfo: "معلومات الاتصال",
      allRightsReserved: "جميع الحقوق محفوظة © 2026 شركة نقل عفش وأثاث بالرياض.",
      ksaNote: "المملكة العربية السعودية - الرياض",
    },
  },

  en: {
    meta: {
      title: "Riyadh Movers & Packers | Reliable Furniture Moving, Dismantling & Packing 24/7",
      description: "Leading movers and packers in Riyadh, Saudi Arabia. Professional villa, apartment, and office relocation with master carpenters, heavy-duty packing, closed Dyna trucks, and AC installation at best rates.",
      keywords: "movers and packers in riyadh, furniture moving riyadh, riyadh moving company, house shifting riyadh, dyna moving truck riyadh, cheap movers riyadh, furniture packing and assembly riyadh, office relocation riyadh",
    },
    topBar: {
      phoneText: "+966 53 032 8860",
      hoursText: "Operating 24/7 - Round the Clock Service",
      locationText: "Riyadh, Saudi Arabia (Full City-Wide Coverage)",
      langName: "العربية",
    },
    nav: {
      services: "Services",
      fleet: "Fleet",
      districts: "Riyadh Districts",
      calculator: "Cost Estimator",
      process: "How It Works",
      faq: "FAQ",
      contact: "Contact Us",
      quoteBtn: "Get Free Quote",
    },
    mobileBar: {
      call: "Call Us",
      whatsapp: "WhatsApp",
    },
    hero: {
      badge: "Riyadh's #1 Rated Moving & Relocation Specialists",
      titleLine1: "Professional Movers & Packers",
      titleLine2: "In Riyadh With Modern Closed Dyna Trucks",
      subtitle: "Experience seamless, stress-free house and office relocation across Riyadh. Skilled carpenters, premium 3-layer bubble packaging, and 100% damage-free safety guarantee.",
      callNowBtn: "Call Now: 0530328860",
      whatsappBtn: "Chat on WhatsApp",
      calculateBtn: "Calculate Moving Cost",
      stats: {
        moves: "+12,500",
        movesLabel: "Successful Moves in Riyadh",
        satisfaction: "99.4%",
        satisfactionLabel: "Client Satisfaction Rate",
        coverage: "100%",
        coverageLabel: "Riyadh Districts Covered",
        crew: "24/7",
        crewLabel: "Immediate Crew Dispatch",
      },
      badges: {
        b1: "Certified Carpenters & Crew",
        b2: "Heavy-Duty Bubble & Box Packing",
        b3: "Weatherproof Closed Dyna Trucks",
        b4: "100% Zero-Damage Guarantee",
      },
    },
    services: {
      tagline: "Comprehensive Moving Solutions",
      title: "Our Moving & Packing Services in Riyadh",
      subtitle: "Tailored moving packages designed to make your relocation effortless, whether moving across the street or across the Kingdom.",
      items: [
        {
          id: "residential",
          title: "Apartment, Villa & Penthouse Moving",
          desc: "Complete household relocation service including meticulous room-by-room sorting, fragile item crating, and precise unpacking in your new home.",
          features: ["Bedrooms, Majlis & living room handling", "Padded wrapping for chandeliers & glassware", "Floor and corner protection during moves", "Hydraulic furniture lifters when required"],
          tag: "Most Popular",
        },
        {
          id: "assembly",
          title: "Furniture Dismantling & Professional Assembly",
          desc: "Expert carpenters proficient in IKEA systems, Middas, Italian bedroom sets, fitted modular kitchens, and custom wardrobe dismantle & assembly.",
          features: ["Master carpenters with specialized tooling", "Safe disassembly without structural damage", "Curtain, TV, mirror and painting wall-mounting", "Hinge realignment and drawer tuning"],
          tag: "Expert Handymen",
        },
        {
          id: "packaging",
          title: "Multi-Layer Protective Packing",
          desc: "Industrial-grade protection using air-bubble wrap, corrugated double-wall cartons, thermal stretch film, and shock-absorbing foam.",
          features: ["Heavy-duty boxes in multiple calibrated sizes", "Special custom foam cases for LED TVs & screens", "Hanger garment boxes for wrinkle-free clothes", "Dust, heat, and moisture-proof sealing"],
          tag: "Maximum Protection",
        },
        {
          id: "commercial",
          title: "Office & Corporate Relocation",
          desc: "Seamless commercial moving for corporate headquarters, branches, servers, archives, and workstations with zero operational downtime.",
          features: ["Coded numbering for confidential archives", "Conference table & ergonomic chair transport", "Anti-static packing for IT equipment & servers", "Weekend and overnight relocation slots"],
          tag: "Corporate Grade",
        },
        {
          id: "ac-services",
          title: "Split AC Disconnection & Re-installation",
          desc: "Certified HVAC technicians for uninstallation, transportation, re-fitting, freon gas top-up, and performance verification of all AC types.",
          features: ["Freon level check & gas recharge", "Insulated copper pipe fitting & extension", "Deep filter & blower wheel cleaning", "Cooling performance guarantee"],
          tag: "HVAC Specialists",
        },
        {
          id: "intercity",
          title: "Intercity Moving Across Saudi Arabia",
          desc: "Scheduled long-haul transport from Riyadh to Jeddah, Dammam, Khobar, Makkah, Madinah, Qassim, and Tabuk with real-time updates.",
          features: ["Heavy-duty long-haul enclosed trucks", "Tie-down strapping prevents transit shifting", "Direct door-to-door transit", "Express next-day delivery options"],
          tag: "Kingdom-Wide",
        },
      ],
    },
    districts: {
      tagline: "Total Capital Coverage",
      title: "Riyadh Districts We Service 24/7",
      subtitle: "Our trucks and moving crews are strategically stationed throughout Riyadh for ultra-fast 30-minute arrival times.",
      coverageNote: "Serving every municipal sector in Riyadh, plus surrounding governorates including Diriyah, Al Kharj, Muzahimiyah, and Rumah.",
      zones: [
        {
          region: "North Riyadh",
          highlight: "Fast arrival within 25 minutes",
          neighborhoods: ["Al Malqa", "Al Sahafa", "Al Yasmin", "Al Narjis", "Hittin", "Al Arid", "Al Rabie", "Al Wadi", "Al Ghadir", "Al Nafl", "Al Qairawan"],
        },
        {
          region: "East Riyadh",
          highlight: "Large Dyna fleet on standby",
          neighborhoods: ["Al Rawdah", "Al Hamra", "Al Yarmuk", "Al Munsiyah", "Ishbiliya", "Al Qadisiyyah", "Al Rimal", "Qurtubah", "Al Nahdah", "Al Khaleej"],
        },
        {
          region: "Central & Diplomatic Quarter",
          highlight: "VIP & Corporate Relocation Protocols",
          neighborhoods: ["Al Olaya", "Al Sulaimaniyah", "Al Wurud", "Al Malaz", "Al Murabba", "Diplomatic Quarter (DQ)", "Al Mathar", "Al Namuthajiyah"],
        },
        {
          region: "West Riyadh",
          highlight: "Permanent residential moving teams",
          neighborhoods: ["Dhahiat Laban", "Tuwaiq", "Al Suwaidi", "Al Uraija", "Diriyah", "Al Badi'ah", "Shubra", "Zahrat Laban"],
        },
        {
          region: "South Riyadh",
          highlight: "Budget-friendly moving packages",
          neighborhoods: ["Al Shifa", "Al Aziziyah", "Badr", "Al Dar Al Baida", "Al Hazm", "Al Marwah", "Al Mansurah", "Al Fawwaz"],
        },
      ],
    },
    fleet: {
      tagline: "Modern Moving Fleet",
      title: "Our Riyadh Moving Trucks & Dyna Vehicles",
      subtitle: "A fleet of clean, modern, fully covered trucks specially padded to protect your belongings from Riyadh's intense heat and road conditions.",
      vehicles: [
        {
          name: "Jumbo Enclosed & Padded Dyna (Large)",
          capacity: "Payload up to 5 Tons / 6.0m Box Length",
          idealFor: "Complete villas, multi-bedroom homes, large corporate offices",
          features: ["Thermally insulated, dust-tight sealed cargo box", "Padded side walls eliminate rub marks and scratches", "Hydraulic and mechanical ratchet tie-down straps", "Certified for long-distance intercity transit"],
        },
        {
          name: "Standard Covered Dyna Truck (Medium)",
          capacity: "Payload up to 3 Tons / 4.5m Box Length",
          idealFor: "2-4 bedroom apartments, standard household contents",
          features: ["Maneuverable in tight Riyadh residential streets", "Complete protection from road dust and sunlight", "Smooth non-slip flooring with anchor points", "Accompanied by full crew of carpenters and loaders"],
        },
        {
          name: "Express Pickup Truck (Wanait)",
          capacity: "Payload up to 1.5 Tons",
          idealFor: "Studio apartments, single room shifting, urgent appliance delivery",
          features: ["Rapid dispatch with economical price points", "Equipped with heavy-duty weatherproof tarpaulin", "Ideal for quick moves and single bulky items", "Includes driver and loader support"],
        },
      ],
    },
    calculator: {
      tagline: "Clear & Honest Pricing",
      title: "Instant Moving Cost Estimator",
      subtitle: "Select your home size and requirements to get an estimated cost, then confirm instantly via WhatsApp.",
      propertyType: "Home Size / Type",
      propertyOptions: [
        { label: "Studio / 1 Bedroom Apartment", value: "studio" },
        { label: "Standard Apartment (2 - 3 Bedrooms)", value: "apartment-small" },
        { label: "Large Apartment (4 - 5 Bedrooms)", value: "apartment-large" },
        { label: "Medium Villa / Duplex", value: "villa-medium" },
        { label: "Large Villa / Palace", value: "villa-large" },
        { label: "Commercial Office / Workspace", value: "office" },
      ],
      fromArea: "Current District (Pickup)",
      toArea: "Destination District (Drop-off)",
      extraServices: "Additional Services Required",
      acService: "Split AC Disconnection & Installation",
      packagingService: "Full Bubble Wrap & Carton Packaging",
      storageService: "Temporary Furniture Storage",
      estimatedCost: "Estimated Starting Cost:",
      sar: "SAR",
      getExactQuote: "Claim Estimate & Discount on WhatsApp",
      disclaimer: "* Estimates are indicative. Exact pricing depends on precise inventory, floor level, and elevator availability. We always guarantee Riyadh's best competitive price.",
    },
    process: {
      tagline: "Smooth 4-Step Journey",
      title: "How Our Riyadh Moving Process Works",
      subtitle: "Our systematic protocol guarantees your relocation is smooth, structured, and free of unpleasant surprises.",
      steps: [
        {
          stepNumber: "01",
          title: "Quick Booking & Inspection",
          desc: "Call or send a WhatsApp message with your details. We provide an instant quote or quick video survey to schedule your preferred date.",
        },
        {
          stepNumber: "02",
          title: "Precision Dismantling & Packing",
          desc: "Our team arrives on time. Carpenters disassemble wardrobes and beds, while specialists wrap all furniture in 3-layer bubble wrap and cartons.",
        },
        {
          stepNumber: "03",
          title: "Secure Loading & Enclosed Transit",
          desc: "Goods are loaded methodically into closed Dyna trucks and strapped securely to avoid movement on Riyadh's ring roads and expressways.",
        },
        {
          stepNumber: "04",
          title: "Unloading, Assembly & Setup",
          desc: "We unload at your new property, re-assemble all furniture, mount ACs, curtains, and TVs, and place everything according to your instructions.",
        },
      ],
    },
    testimonials: {
      tagline: "Client Endorsements",
      title: "What Riyadh Residents Say About Us",
      subtitle: "Proudly serving thousands of families and enterprises throughout Riyadh with top ratings on reliability, punctuality, and care.",
      reviews: [
        {
          name: "Abu Fahad Al-Qahtani",
          location: "Al Malqa, Riyadh",
          text: "Masha'Allah, shifting our villa from Al Yasmin to Al Malqa went flawlessly. The carpenters were experts with our Italian bedrooms and fitted kitchen. Truly top quality service in Riyadh.",
          service: "Complete Villa Move with Assembly",
          stars: 5,
        },
        {
          name: "Eng. Sultan Al-Shammari",
          location: "Al Rawdah, Riyadh",
          text: "Remarkable punctuality. I booked an emergency moving Dyna and it arrived within 30 minutes. Clean enclosed truck and very reasonable pricing compared to other movers.",
          service: "Express Moving Dyna Truck",
          stars: 5,
        },
        {
          name: "Dr. Mark Richardson",
          location: "Diplomatic Quarter (DQ), Riyadh",
          text: "As an expat relocating within Riyadh, communication was effortless in English. The team packed all delicate ceramics and glassware without a single scratch. Highly recommended!",
          service: "Expat House Relocation",
          stars: 5,
        },
        {
          name: "Abdulaziz Al-Tamimi",
          location: "Al Olaya, Riyadh",
          text: "They managed our corporate office relocation over the weekend. All computers, desks, and file archives were tagged and placed exactly where we wanted. Zero work interruption.",
          service: "Corporate Office Relocation",
          stars: 5,
        },
      ],
    },
    faq: {
      tagline: "Direct Answers",
      title: "Frequently Asked Questions",
      subtitle: "Everything you need to know about pricing, trucks, packaging materials, and delivery timelines.",
      items: [
        {
          q: "How much does moving furniture cost in Riyadh?",
          a: "Prices depend on the size of your residence, number of rooms, Dyna trucks needed, floor levels, elevator availability, and optional AC or packing services. Studio/small moves typically start around 300 to 500 SAR, while villas are quoted based on volume. We guarantee the most transparent and competitive rates in Riyadh.",
        },
        {
          q: "Are your moving Dyna trucks fully enclosed?",
          a: "Yes! All our Dyna trucks are closed-box vehicles equipped with padded interior linings and cargo tie-down straps to protect your furniture from Riyadh's high temperatures, dust storms, and road vibrations.",
        },
        {
          q: "Do you provide carpenters for IKEA and Italian furniture?",
          a: "Absolutely. We employ master carpenters specialized in dismantling and rebuilding all furniture varieties including IKEA modular units, Middas, bespoke dressing rooms, and custom kitchen cabinets.",
        },
        {
          q: "Is there a safety and zero-damage guarantee?",
          a: "Yes, we guarantee the safety of your furniture throughout the move. Using multi-layer bubble wrap, foam corner guards, and proper handling methods, we ensure zero scratches or damages.",
        },
        {
          q: "How long does a typical move take?",
          a: "A standard 2 to 3 bedroom apartment takes approximately 3 to 5 hours from start to finish (including dismantling, packing, moving, and reassembly). Full villas usually take one full day with an expanded crew.",
        },
        {
          q: "Do you offer moving services outside Riyadh to other cities?",
          a: "Yes, we operate regular intercity moving trips from Riyadh to Jeddah, Makkah, Dammam, Khobar, Qassim, Madinah, Tabuk, and all provinces across the Kingdom of Saudi Arabia.",
        },
      ],
    },
    contact: {
      tagline: "24/7 Available For You",
      title: "Get Your Free Moving Quote Now",
      subtitle: "Call us directly or send a WhatsApp message. Our customer coordinators are ready to assist you instantly.",
      form: {
        name: "Your Name",
        phone: "Mobile Number (e.g. 0530328860)",
        service: "Service Required",
        fromDistrict: "Moving From (District)",
        toDistrict: "Moving To (District)",
        message: "Additional details (number of rooms, AC count, preferred date)",
        submitBtn: "Send Inquiry via WhatsApp",
        successMessage: "Redirecting you to WhatsApp for instant confirmation...",
      },
      directCards: {
        callTitle: "Direct Phone Call",
        callSubtitle: "Speak immediately with our Riyadh dispatch coordinator",
        callBtn: "Call Now: 0530328860",
        waTitle: "Instant WhatsApp Chat",
        waSubtitle: "Send photos or inventory list for a fast quote within minutes",
        waBtn: "Chat on WhatsApp",
        hoursTitle: "Working Hours",
        hoursVal: "Open 24 Hours / 7 Days a week (including Fridays & weekends)",
        locTitle: "Headquarters & Area Coverage",
        locVal: "Riyadh, Kingdom of Saudi Arabia - Trucks stationed in all municipal zones",
      },
    },
    footer: {
      aboutText: "Leading movers and packers in Riyadh specializing in residential and commercial relocation, expert furniture dismantling and assembly, multi-layer protective packing, and AC servicing with modern closed Dyna trucks.",
      quickLinks: "Quick Navigation",
      servicesTitle: "Core Services",
      coverageTitle: "Service Coverage",
      contactInfo: "Contact Information",
      allRightsReserved: "All Rights Reserved © 2026 Riyadh Movers & Packers.",
      ksaNote: "Kingdom of Saudi Arabia - Riyadh",
    },
  },
};
