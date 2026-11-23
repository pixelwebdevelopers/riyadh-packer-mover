export interface PriceItem {
  id: string;
  residenceType: { en: string; ar: string };
  rooms: { en: string; ar: string };
  priceRange: string;
  crewSize: { en: string; ar: string };
  truckType: { en: string; ar: string };
  duration: { en: string; ar: string };
  includes: {
    en: string[];
    ar: string[];
  };
  recommendedFor: { en: string; ar: string };
}

export interface AddonPrice {
  service: { en: string; ar: string };
  price: string;
  unit: { en: string; ar: string };
  note: { en: string; ar: string };
}

export const PRICING_TABLE: PriceItem[] = [
  {
    id: "studio",
    residenceType: { en: "Studio / Single Room", ar: "استوديو / غرفة واحدة" },
    rooms: { en: "1 Room + Small Kitchen", ar: "غرفة نوم واحدة + مطبخ صغير" },
    priceRange: "300 - 450 SAR",
    crewSize: { en: "2 Skilled Crew + Driver", ar: "2 عمال محترفين + سائق" },
    truckType: { en: "1 Medium Dyna (Closed)", ar: "دينا وسط مقفلة ومجهزة" },
    duration: { en: "2 - 3 Hours", ar: "2 إلى 3 ساعات" },
    includes: {
      en: [
        "Bed and wardrobe dismantle & assembly",
        "Protective stretch wrap for mattress & sofa",
        "Loading, transport, and unloading",
        "Room placement in the new residence",
      ],
      ar: [
        "فك وتركيب السرير والدولاب بدقة",
        "تغليف نايلون حراري للمرتبة والكنب",
        "التحميل والتنزيل والترتيب داخل الغرفة",
        "ضمان سلامة الأثاث طوال الطريق",
      ],
    },
    recommendedFor: {
      en: "Singles, students, or single room relocations",
      ar: "العزاب والطلاب أو النقل السريع لغرفة مستقلة",
    },
  },
  {
    id: "2-bedroom",
    residenceType: { en: "2-Bedroom Apartment", ar: "شقة غرفتين وصالة" },
    rooms: { en: "2 Bedrooms + Salon + Kitchen", ar: "غرفتين نوم + صالة + مطبخ" },
    priceRange: "450 - 650 SAR",
    crewSize: { en: "3 Skilled Crew + Carpenter", ar: "3 عمال + نجار متخصص" },
    truckType: { en: "1 Large Dyna (4.5m Closed)", ar: "دينا كبيرة مقفلة 4.5 متر" },
    duration: { en: "3 - 5 Hours", ar: "3 إلى 5 ساعات" },
    includes: {
      en: [
        "Complete bedroom furniture disassembly & setup",
        "Padded wrapping for salon sofas and TV screens",
        "Careful loading and secure strap fastening",
        "Placement and re-leveling of wardrobes",
      ],
      ar: [
        "فك وتركيب غرفتي النوم بواسطة نجار أثاث",
        "تغليف كنب الصالة وشاشات التلفزيون بفقاعات هوائية",
        "تحميل محكم وتثبيت بالأحزمة المانعة للاهتزاز",
        "توزيع الأثاث ووزن الأبواب والأدراج في الشقة الجديدة",
      ],
    },
    recommendedFor: {
      en: "Small families and executive apartments",
      ar: "العائلات الصغيرة والشقق السكنية في أحياء الرياض",
    },
  },
  {
    id: "3-bedroom",
    residenceType: { en: "3-Bedroom Apartment", ar: "شقة 3 غرف وصالة (الأكثر طلباً)" },
    rooms: { en: "3 Bedrooms + Majlis + Kitchen", ar: "3 غرف نوم + مجلس + صالة ومطبخ" },
    priceRange: "650 - 950 SAR",
    crewSize: { en: "4 - 5 Specialized Movers & Carpenters", ar: "4 إلى 5 عمال ونجارين متخصصين" },
    truckType: { en: "1 Large Jumbo Dyna or 2 Trips", ar: "دينا جامبو كبيرة مقفلة أو رحلتين" },
    duration: { en: "4 - 6 Hours", ar: "4 إلى 6 ساعات" },
    includes: {
      en: [
        "Master bedroom, kids room & guest bedroom dismantling",
        "Full majlis & upholstery bubble packaging",
        "Fitted kitchen cabinet removal (optional adjust)",
        "Disconnection and transit protection for appliances",
        "Curtain and wall shelf reinstallations",
      ],
      ar: [
        "فك وتركيب غرفة النوم الرئيسية، الأطفال، والضيوف",
        "تغليف المجلس العربي والكنب بفقاعات 3 طبقات",
        "فك ونقل دواليب المطبخ مع ترقيم المقاطع",
        "حماية الأجهزة الكهربائية (الثلاجة، الغسالة، الشاشات)",
        "تركيب الستائر والبراويز ورفوف الحائط",
      ],
    },
    recommendedFor: {
      en: "Standard family apartments and mid-size residences",
      ar: "معظم العائلات السعودية والمقيمة في شقق الرياض",
    },
  },
  {
    id: "4-bedroom-floor",
    residenceType: { en: "4-Bedroom or Full Floor", ar: "شقة 4 غرف أو دور سكني كامل" },
    rooms: { en: "4+ Bedrooms + Majlis + Dining", ar: "4 غرف + مجلس رجال + مقلط وصالة" },
    priceRange: "950 - 1,450 SAR",
    crewSize: { en: "5 - 6 Master Carpenters & Crew", ar: "5 إلى 6 فنيين وعمال مع مشرف موقع" },
    truckType: { en: "2 Large Dyna Trucks", ar: "2 سيارة دينا كبيرة مقفلة بالكامل" },
    duration: { en: "5 - 8 Hours", ar: "5 إلى 8 ساعات (نفس اليوم)" },
    includes: {
      en: [
        "Full multi-room carpentry dismantling & assembly",
        "Complete 3-layer bubble + heavy corrugated carton pack",
        "Chandelier and delicate crystal protection",
        "Dual truck parallel loading for maximum speed",
        "Detailed floor plan room-by-room setup",
      ],
      ar: [
        "فك وإعادة تركيب كافة الغرف والمجالس ومكاتب العمل",
        "تغليف كرتوني وفقاعي أصلي لكافة التحف والزجاجيات",
        "حماية خاصة للنجف والمرايا والأجهزة الدقيقة",
        "تحميل متزامن بسيارتين دينا لتقليص وقت النقل",
        "ترتيب وتنظيم الأثاث في الدور الجديد غرفة بغرفة",
      ],
    },
    recommendedFor: {
      en: "Large apartments, independent villas floors, townhouses",
      ar: "الأدوار السكنية المستقلة والشقق الواسعة والدوبلكسات",
    },
  },
  {
    id: "villa",
    residenceType: { en: "Duplex or Full Villa", ar: "فيلا دوبلكس أو مستقلة" },
    rooms: { en: "Complete Villa (2-3 Floors)", ar: "فيلا متكاملة (دورين إلى 3 أدوار)" },
    priceRange: "1,500 - 2,800+ SAR",
    crewSize: { en: "6 - 8 Specialists + Field Supervisor", ar: "طاقم كامل 6 إلى 8 فنيين + مشرف ميداني" },
    truckType: { en: "2 - 3 Jumbo Dyna Trucks (Continuous)", ar: "2 إلى 3 شاحنات دينا مقفلة مجهزة" },
    duration: { en: "Full Day / Turnkey Protocol", ar: "يوم عمل كامل / تسليم مفتاح" },
    includes: {
      en: [
        "Dedicated project supervisor coordinating moving",
        "Multi-layer heavy duty packaging for high-value furniture",
        "Comprehensive bedroom, kitchen & majlis re-engineering",
        "Outdoor furniture and storage room handling",
        "Final cleanup and debris/carton removal after unpacking",
      ],
      ar: [
        "مشرف ميداني مخصص لإدارة وتوجيه مراحل الانتقال",
        "تغليف ممتاز وفاخر للقطع الثمينة والتحف والرخام",
        "فك وتركيب كافة غرف النوم والمطابخ والستائر والمكيفات",
        "نقل أثاث الحوش والجلسات الخارجية والمستودعات",
        "إزالة مخلفات التغليف والكراتين بعد إنهاء التركيب",
      ],
    },
    recommendedFor: {
      en: "Modern villas in North & East Riyadh, diplomatic residences",
      ar: "الفلل والقصور في شمال وشرق الرياض والمجمعات السكنية",
    },
  },
];

export const ADDON_PRICING: AddonPrice[] = [
  {
    service: {
      en: "Split AC Dismantle & Re-Installation",
      ar: "فك وتركيب مكيف سبليت (فني تكييف متخصص)",
    },
    price: "120 - 150 SAR",
    unit: { en: "Per Unit", ar: "لكل جهاز" },
    note: {
      en: "Includes Freon lockdown, mounting bracket reinstallation & electrical testing",
      ar: "يشمل حبس الفريون للحفاظ على الغاز، تثبيت الحوامل واختبار التبريد",
    },
  },
  {
    service: {
      en: "Kitchen Dismantle, Adjustment & Assembly",
      ar: "فك وتعديل وتركيب دواليب المطبخ",
    },
    price: "250 - 450 SAR",
    unit: { en: "Per Standard Kitchen", ar: "للمطبخ العادي / حسب الأمتار" },
    note: {
      en: "Cut and resize adjustments to fit the new kitchen space dimensions",
      ar: "قص وتعديل الرخام أو الخشب لمطابقة مقاسات المطبخ الجديد بدقة",
    },
  },
  {
    service: {
      en: "Heavy-Duty Corrugated Carton Boxes (Pack of 10)",
      ar: "كراتين نقل وتخزين مقواة 5 طبقات (10 كراتين)",
    },
    price: "100 - 120 SAR",
    unit: { en: "Set of 10", ar: "حزمة 10 كراتين" },
    note: {
      en: "Extra-strong 5-ply cartons for clothes, books, kitchenware & kitchen fragile",
      ar: "كراتين سميكة تتحمل الأوزان ومخصصة للصحون، الملابس والكتب",
    },
  },
  {
    service: {
      en: "Hydraulic Furniture Crane / Exterior Lift",
      ar: "ونش رفع الأثاث الهيدروليكي الخارجي",
    },
    price: "400 - 600 SAR",
    unit: { en: "Per Hour / Job", ar: "للعملية / الطوابق المرتفعة" },
    note: {
      en: "Recommended for 4th floor and above or narrow building staircases",
      ar: "للأدوار العليا والعمائر التي لا يتوفر بها مصعد أو ضيق الدرج",
    },
  },
];

export const PRICE_FACTORS = [
  {
    factor: { en: "Floors & Elevator Access", ar: "الطابق وتوفر المصعد" },
    desc: {
      en: "Ground floor or building with wide elevators requires less manual hauling time than 3rd or 4th floors with narrow staircase stairs.",
      ar: "النقل من دور أرضي أو عمارة بها مصعد واسع يوفر الوقت والجهد مقارنة بالصعود والنزول عبر الأدراج الضيقة في الأدوار المرتفعة.",
    },
  },
  {
    factor: { en: "Carpentry & Dismantling Volume", ar: "حجم أعمال النجارة والفك والتركيب" },
    desc: {
      en: "Number of modular wardrobes, complex IKEA sets, fitted dressing rooms, and custom kitchen units that require precision carpentry hours.",
      ar: "عدد غرف النوم والدواليب التفصيل أو أثاث ايكيا ومطابخ الصاج أو الألمنيوم التي تتطلب وقتاً أطول في الفك والتركيب.",
    },
  },
  {
    factor: { en: "Packaging Grade & Materials", ar: "نوع ومستوى مواد التغليف المطلوبة" },
    desc: {
      en: "Basic bubble wrap for electronics vs. full premium multi-layer foam, corrugated edge protectors, and fragile kitchenware sorting cartons.",
      ar: "التغليف العادي لحماية الأجهزة والكنب مقابل التغليف الشامل ذو 3 طبقات للتحف والزجاجيات والصيني والأجهزة الحساسة.",
    },
  },
  {
    factor: { en: "Distance & Travel Logistics", ar: "مسافة النقل بين الأحياء أو المدن" },
    desc: {
      en: "Moving within the same neighborhood (e.g. Al Malqa to Al Yasmin) vs. long crossing (Al Shifa to Al Narjis, 45+ km) or intercity to Jeddah/Dammam.",
      ar: "النقل داخل نفس الحي أو الأحياء المجاورة يستغرق وقتاً أقل من قطع مسافات طويلة بين أطراف الرياض (كالنقل من الشفا إلى النرجس 45 كم).",
    },
  },
];
