export interface RouteDetail {
  slug: string;
  name: { en: string; ar: string };
  origin: { en: string; ar: string };
  destination: { en: string; ar: string };
  distance: string;
  transitTime: string;
  priceRange: string;
  metaTitle: { en: string; ar: string };
  metaDescription: { en: string; ar: string };
  heroSubtitle: { en: string; ar: string };
  overview: { en: string[]; ar: string[] };
  fleetUsed: { en: string; ar: string };
  reverseRoute: {
    name: { en: string; ar: string };
    headline: { en: string; ar: string };
    description: { en: string; ar: string };
    departureSchedule: { en: string; ar: string };
    discountNotice: { en: string; ar: string };
  };
  highwaySpecs: {
    highwayName: { en: string; ar: string };
    checkpoints: { en: string; ar: string };
    climateProtection: { en: string; ar: string };
    weighStationCompliance: { en: string; ar: string };
  };
  features: Array<{
    title: { en: string; ar: string };
    desc: { en: string; ar: string };
  }>;
  process: Array<{
    step: string;
    title: { en: string; ar: string };
    desc: { en: string; ar: string };
  }>;
  faqs: Array<{
    q: { en: string; ar: string };
    a: { en: string; ar: string };
  }>;
}

export const ROUTES_DATA: Record<string, RouteDetail> = {
  "riyadh-to-jeddah": {
    slug: "riyadh-to-jeddah",
    name: { en: "Riyadh to Jeddah Movers", ar: "نقل عفش من الرياض إلى جدة" },
    origin: { en: "Riyadh", ar: "الرياض" },
    destination: { en: "Jeddah & Makkah Region", ar: "جدة ومكة المكرمة" },
    distance: "950 km",
    transitTime: "10 - 14 Hours (Express Overnight / Next-Day Delivery)",
    priceRange: "1,400 - 2,800 SAR",
    metaTitle: {
      en: "Riyadh to Jeddah Movers | Express Intercity Furniture Moving & Return Trips",
      ar: "نقل عفش من الرياض الى جدة | دينا نقل اثاث سريعة ومقفلة مع رحلات العودة والضمان",
    },
    metaDescription: {
      en: "Direct daily furniture moving from Riyadh to Jeddah and Jeddah to Riyadh. Closed Dyna trucks, 3-layer bubble packing, master carpenters, door-to-door delivery. Call 0530328860.",
      ar: "شركة نقل عفش من الرياض الى جدة ومن جدة الى الرياض يومياً. دينا مقفلة مجهزة لخط السفر، فك وتركيب غرف نوم، تغليف شامل ضد حرارة الطريق، وضمان سلامة 100%. اتصل 0530328860.",
    },
    heroSubtitle: {
      en: "Direct express highway logistics between the capital and the Red Sea bride via Makkah-Taif Highway 40 with dedicated enclosed Dyna trucks and scheduled return runs.",
      ar: "رحلات نقل يومية مباشرة وسريعة بين العاصمة وعروس البحر الأحمر جدة عبر طريق الحجاز السريع (طريق 40) بشاحنات دينا مجهزة للسفر ورحلات عودة منتظمة بأسعار مخفضة.",
    },
    overview: {
      en: [
        "Relocating household or commercial furniture across the 950 km highway from Riyadh to Jeddah requires reinforced protective packaging, long-haul vibration damping, and weather-sealed enclosed Dyna trucks.",
        "Riyadh Movers & Packers offers dedicated and consolidated transport options. Our crew packs and loads in Riyadh, drives safely across Highway 40, and unloads and reassembles every piece in your new home in Jeddah (Al Shati, Obhur, Al Marwah, Al Rawdah, Al Hamra, and all districts).",
        "We also run regular two-way return trips: moving from Jeddah back to Riyadh (نقل عفش من جدة إلى الرياض) with up to 25% backhaul discount for scheduled return slots.",
      ],
      ar: [
        "يتطلب نقل العفش لمسافة 950 كم من الرياض إلى جدة معايير أمان استثنائية لحماية الأثاث من حرارة الأسفلت الصحراوي ومطبات السفر الطويل؛ وهو ما نوفره من خلال أسطول دينا مغلق ومجهز بأحزمة تثبيت داخلية وبطانات مانعة للصدمات.",
        "نوفر رحلات نقل خاصة (دينا مستقلة بالكامل) أو رحلات مشتركة بأسعار اقتصادية، مع نجارين لفك الأثاث بالرياض وإعادة تركيبه بالكامل في جدة (أحياء أبحر، الشاطئ، المرجان، الصفا، الروضة، النسيم، وكافة أحياء جدة ومكة المكرمة).",
        "كما نوفر رحلات عودة منتظمة ومجدولة: نقل عفش من جدة إلى الرياض بخصومات تصل إلى 25% على شاحنات العودة المحجوزة مسبقاً مع توفير نفس طاقم الفك والتركيب المحترف.",
      ],
    },
    fleetUsed: {
      en: "High-Roof 4.5m Closed Jumbo Dyna Trucks with heavy tie-down tracks & cargo ratchet straps",
      ar: "شاحنات دينا جامبو مقفلة 4.5 متر بصندوق ألومنيوم معزول ومزودة بقضبان تثبيت وأحزمة شد قوية",
    },
    reverseRoute: {
      name: { en: "Jeddah to Riyadh Moving", ar: "نقل عفش من جدة إلى الرياض" },
      headline: { en: "Scheduled Return Trips from Jeddah to Riyadh", ar: "رحلات عودة منتظمة من جدة ومكة إلى الرياض" },
      description: {
        en: "Moving back from Jeddah or Makkah to Riyadh? Take advantage of our empty backhaul fleet. Our trucks return to Riyadh daily, providing the exact same premium white-glove service at discounted return rates.",
        ar: "هل تنتقل من جدة أو مكة المكرمة عائدًا إلى الرياض؟ استفد من أسطول العودة اليومي؛ نوفر نفس خدمات الفك والتغليف المزدوج وإعادة التركيب في الرياض بخصم يصل إلى 25% على رحلات الدينا الراجعة.",
      },
      departureSchedule: { en: "Daily Departures (Morning & Evening Shifts)", ar: "رحلات يومية منتظمة (فترة صباحية وفترة مسائية)" },
      discountNotice: { en: "Up to 25% backhaul discount on pre-booked return slots", ar: "خصم يصل إلى 25% على رحلات العودة المحجوزة مسبقاً" },
    },
    highwaySpecs: {
      highwayName: { en: "Highway 40 (Riyadh - Taif - Makkah - Jeddah Expressway)", ar: "طريق 40 السريع (طريق الحجاز السريع: الرياض - الطائف - مكة - جدة)" },
      checkpoints: { en: "Qiddiya Security Point, Halban, Zalim, Taif / Al-Hada, Shumaisi Control Station", ar: "نقطة تفتيش القدية، حلبان، ظلم، الطائف/الهدا، ونقطة الشميسي الأمنية بمدخل جدة" },
      climateProtection: {
        en: "Thermal insulation against high asphalt temperatures in Najd plateau, transitioning to moisture-resistant shrink film for Red Sea coastal humidity in Jeddah.",
        ar: "عزل حراري ضد حرارة الأسفلت المرتفعة بنجد، مع تغليف شرنك مقاوم للرطوبة البحرية وعوامل الجو الساحلية بجدة.",
      },
      weighStationCompliance: {
        en: "100% compliant with Transport General Authority (TGA) axle weight scales and Bayan electronic transport documentation.",
        ar: "التزام كامل بموازين الهيئة العامة للنقل وإصدار وثيقة النقل الإلكترونية عبر منصة بيان لضمان عبور قانوني وسلس.",
      },
    },
    features: [
      {
        title: { en: "Heavy-Duty Highway Packaging", ar: "تغليف مخصص لخط السفر الطويل" },
        desc: {
          en: "3 layers of heavy bubble wrap, corrugated cardboard, and stretch film protecting against desert highway heat and road vibration.",
          ar: "تغليف مضاعف بفقاعات هوائية 3 طبقات وكرتون مقوى لحماية الأثاث والزجاج من حرارة الأسفلت والاهتزازات طوال مسافة 950 كم.",
        },
      },
      {
        title: { en: "Direct Door-to-Door Delivery", ar: "توصيل مباشر من الباب إلى الباب" },
        desc: {
          en: "Loaded directly from your Riyadh villa/apartment and delivered straight into your Jeddah home without warehouse offloading delays.",
          ar: "يتم التحميل مباشرة من منزلك بالرياض والتفريغ في منزلك بجدة دون تفريغ وسيط في مستودعات لضمان سلامة وسرعة الوصول.",
        },
      },
      {
        title: { en: "Full Reassembly in Jeddah", ar: "فك بالرياض وتركيب كامل في جدة" },
        desc: {
          en: "Our carpenters travel with the shipment or coordinate with our Western Province crew to reassemble all bedrooms and dining sets.",
          ar: "نجارون متخصصون يعيدون تركيب غرف النوم والمطابخ والستائر في مسكنك الجديد بجدة فور وصول الشاحنة.",
        },
      },
    ],
    process: [
      {
        step: "01",
        title: { en: "Dismantling & Highway Packing", ar: "الفك والتغليف المزدوج بالرياض" },
        desc: {
          en: "Carpenters dismantle all bedrooms, majlis, and fragile items with reinforced carton boxing and corner bumpers.",
          ar: "تفكيك الغرف والمجالس وتغليف كل قطعة بالبلاستيك الفقاعي والكرتون المقوى وترقيم القطع.",
        },
      },
      {
        step: "02",
        title: { en: "Secure Highway Strapping", ar: "التحميل والربط المحكم داخل الدينا" },
        desc: {
          en: "Stowing items tightly inside the enclosed Dyna and locking them with heavy cargo ratchet straps.",
          ar: "رص الأثاث بطريقة هندسية داخل صندوق الدينا وتثبيته بأحزمة الشد لمنع أي حركة أثناء القيادة.",
        },
      },
      {
        step: "03",
        title: { en: "Overnight Transit to Jeddah", ar: "الانطلاق المباشر إلى جدة (10-14 ساعة)" },
        desc: {
          en: "Direct driving along Highway 40 with scheduled safety rest stops and live WhatsApp progress updates.",
          ar: "قيادة آمنة عبر طريق الرياض - الطائف - مكة - جدة السريع مع متابعة مستمرة للرحلة.",
        },
      },
      {
        step: "04",
        title: { en: "Unloading & Reassembly in Jeddah", ar: "التنزيل وإعادة التركيب في جدة" },
        desc: {
          en: "Delivered to your exact address in Jeddah, unloaded, assembled, and set up in each designated room.",
          ar: "الوصول لعنوانك بجدة، إدخال الأثاث وتوزيعه وتركيب كافة الغرف والستائر وتسليم المسكن جاهزاً.",
        },
      },
    ],
    faqs: [
      {
        q: {
          en: "How long does furniture moving take from Riyadh to Jeddah?",
          ar: "كم ساعة تستغرق رحلة نقل العفش من الرياض إلى جدة؟",
        },
        a: {
          en: "Express dedicated Dyna moves take approximately 10 to 14 hours transit time. Typically, packing and loading occur in the morning or afternoon in Riyadh, and delivery takes place the following morning directly at your new address in Jeddah.",
          ar: "تستغرق الرحلة في الشاحنة المخصصة من 10 إلى 14 ساعة تقريباً على الطريق السريع. عادة يتم التحميل نهاراً بالرياض والتسليم صباح اليوم التالي في جدة مباشرة.",
        },
      },
      {
        q: {
          en: "What is the cost of moving furniture from Riyadh to Jeddah?",
          ar: "كم سعر نقل العفش من الرياض إلى جدة؟",
        },
        a: {
          en: "Prices start from 1,400 SAR for a small apartment or dedicated Dyna load up to 2,800 SAR for full villa loads, including professional dismantling, 3-layer protective wrapping, highway transit, and complete reassembly in Jeddah.",
          ar: "تبدأ الأسعار من 1,400 ريال للشقق الصغيرة أو حمولة الدينا المستقلة، وتصل إلى 2,800 ريال للفلل الكبيرة، شاملة الفك والتغليف المزدوج والنقل والتركيب بجدة دون أي رسوم خفية.",
        },
      },
      {
        q: {
          en: "Do you offer moving from Jeddah back to Riyadh (نقل عفش من جدة إلى الرياض)?",
          ar: "هل توفرون خدمة نقل العفش من جدة إلى الرياض أيضاً؟",
        },
        a: {
          en: "Yes! We run regular two-way daily trips. Clients booking furniture moving from Jeddah to Riyadh receive a special backhaul discount of up to 20-25% on our return fleet, with full carpentry and assembly upon arrival in Riyadh.",
          ar: "نعم بالتأكيد! نوفر رحلات يومية منتظمة لنقل العفش من جدة ومكة المكرمة إلى كافة أحياء الرياض، ونقدم خصماً يصل إلى 25% على شاحنات العودة مع توفير نفس خدمات الفك والتغليف والتركيب وضمان الأمان.",
        },
      },
      {
        q: {
          en: "How do you protect fragile items and electronics against desert highway heat?",
          ar: "كيف تحمون التحف والشاشات والأجهزة من حرارة الطريق الصحراوي الطويل؟",
        },
        a: {
          en: "We use 5-ply export-grade corrugated boxes, heavy air-bubble cushioning, thermal foam wraps, and corner edge protectors. All boxes are strapped securely inside thermal-insulated aluminum Dyna bodies that block exterior radiant heat and dust.",
          ar: "نستخدم كراتين مقواة خماسية الطبقات، فقاعات هوائية سميكة، وألواح فوم عازلة لحماية الشاشات والزجاجيات. كما أن صناديق شاحناتنا معزولة حرارياً لمنع وصول درجات الحرارة المرتفعة والغبار إلى محتويات الأثاث.",
        },
      },
    ],
  },
  "riyadh-to-dammam": {
    slug: "riyadh-to-dammam",
    name: { en: "Riyadh to Dammam & Khobar", ar: "نقل عفش من الرياض إلى الدمام والخبر" },
    origin: { en: "Riyadh", ar: "الرياض" },
    destination: { en: "Eastern Province (Dammam, Khobar, Dhahran, Jubail)", ar: "المنطقة الشرقية (الدمام، الخبر، الظهران، الجبيل)" },
    distance: "400 km",
    transitTime: "4 - 6 Hours (Express Same-Day Delivery)",
    priceRange: "900 - 1,800 SAR",
    metaTitle: {
      en: "Riyadh to Dammam & Khobar Movers | Same-Day Furniture Delivery & Return Service",
      ar: "نقل عفش من الرياض الى الدمام والخبر | دينا سريعة في نفس اليوم ورحلات عودة",
    },
    metaDescription: {
      en: "Fast same-day furniture moving from Riyadh to Dammam, Khobar, Dhahran, and Jubail. Closed Dyna trucks, bedroom dismantling, bubble wrapping, and return trips. Call 0530328860.",
      ar: "شركة نقل عفش من الرياض الى الدمام والخبر والظهران والجبيل في نفس اليوم. دينا مقفلة وسريعة، فك وتركيب متقن، تغليف فقاعي، ورحلات عودة من الشرقية للرياض. اتصل 0530328860.",
    },
    heroSubtitle: {
      en: "Fast express same-day relocation along the modern Riyadh-Dammam Highway 40 East connecting the capital to the Eastern Province in 4 to 6 hours.",
      ar: "نقل عفش سريع ومباشر في نفس اليوم عبر طريق الرياض - الدمام السريع يربط العاصمة بكافة مدن المنطقة الشرقية خلال 4 إلى 6 ساعات فقط.",
    },
    overview: {
      en: [
        "Connecting Riyadh to the Eastern Province (Dammam, Al Khobar, Dhahran, and Jubail Industrial City) across 400 km of dual expressway, this route is ideal for same-day residential relocations and corporate transfers.",
        "Our moving trucks depart early morning from Riyadh, ensuring loading, highway transit, unloading, and complete bedroom/majlis reassembly in Dammam or Khobar are finished before the evening.",
        "We also provide daily return moving services: moving furniture from Dammam, Khobar, and Jubail back to Riyadh (نقل عفش من الدمام إلى الرياض) with discounted rates on our returning fleet.",
      ],
      ar: [
        "يربط طريق الرياض - الدمام السريع العاصمة بمدن المنطقة الشرقية (الدمام، الخبر، الظهران، الجبيل، والقطيف) على مسافة 400 كم؛ مما يتيح إتمام عملية النقل بالكامل في نفس اليوم بنجاح ويسر.",
        "تبدأ شاحناتنا بالتحميل صباحاً في الرياض، وتنطلق مباشرة لتصل إلى وجهتك بالشرقية بعد الظهر، ليقوم فنيونا بتفريغ الأثاث وإعادة تركيب كافة الغرف والأجهزة قبل حلول المساء.",
        "كما نغطي رحلات العودة اليومية من الشرقية إلى الرياض: نقل عفش من الدمام والخبر والجبيل إلى كافة أحياء الرياض بأسعار مميزة وجودة عالية.",
      ],
    },
    fleetUsed: {
      en: "Enclosed 4.2m & 4.5m Dyna Trucks with high side walls, tie-down tracks, and air-ride stability",
      ar: "شاحنات دينا 4.2 و 4.5 متر مقفلة بالكامل بصندوق معدني عازل للغبار وأحزمة تثبيت جانبية",
    },
    reverseRoute: {
      name: { en: "Dammam & Khobar to Riyadh Moving", ar: "نقل عفش من الدمام والخبر إلى الرياض" },
      headline: { en: "Daily Return Trips from Eastern Province to Riyadh", ar: "رحلات عودة يومية من الدمام والخبر والظهران إلى الرياض" },
      description: {
        en: "Relocating from Dammam, Khobar, or Jubail to Riyadh? Save up to 25% by taking advantage of our daily returning trucks. Our crews handle full packing, dismantling, and reassembly across all Riyadh neighborhoods.",
        ar: "هل تنتقل من مدن المنطقة الشرقية إلى الرياض؟ وفر حتى 25% من تكلفة النقل بحجز رحلات العودة اليومية لشاحناتنا، مع تقديم نفس التميز في الفك والتغليف والتركيب في الرياض.",
      },
      departureSchedule: { en: "Twice-Daily Runs (Morning 07:00 AM & Afternoon 02:00 PM)", ar: "رحلتان يومياً (فترة صباحية 7:00 ص وفترة مسائية 2:00 م)" },
      discountNotice: { en: "Special corporate and return household discounts up to 25%", ar: "خصومات خاصة على رحلات العودة ونقل موظفي الشركات تصل إلى 25%" },
    },
    highwaySpecs: {
      highwayName: { en: "Highway 40 East (Riyadh - Hofuf Junction - Dammam Expressway)", ar: "طريق 40 شرق السريع (طريق الرياض - الدمام السريع)" },
      checkpoints: { en: "Dahna Security Checkpoint, Judah, Hofuf Interchange, Abu Hadriyah / Dammam Entry Gate", ar: "نقطة تفتيش الدهناء، جودة، مفرق الهفوف، وبوابة مدخل الدمام - أبو حدرية" },
      climateProtection: {
        en: "Dust-sealed aluminum truck body against blowing desert sands across the Ad-Dahna red dunes, transitioning to salt-air humidity protection in coastal Arabian Gulf cities.",
        ar: "إغلاق محكم ضد زحف الرمال والعواصف الترابية في صحراء الدهناء، مع عوازل نايلون لحماية الأخشاب والأجهزة من رطوبة الخليج العربي.",
      },
      weighStationCompliance: {
        en: "Official weigh station clearances at Highway 40 scales with valid Bayan consignment documentation.",
        ar: "عبور فوري بموازين الشاحنات الرسمية على طريق الدمام بموجب وثائق الشحن الإلكترونية المعتمدة.",
      },
    },
    features: [
      {
        title: { en: "Same-Day Delivery & Setup", ar: "توصيل وتركيب في نفس اليوم" },
        desc: {
          en: "Morning loading in Riyadh means complete delivery, unloading, and furniture reassembly in Dammam by late afternoon.",
          ar: "التحميل صباحاً في الرياض يضمن وصول الشاحنة ظهراً وإتمام تركيب كافة الغرف في الدمام أو الخبر قبل المساء.",
        },
      },
      {
        title: { en: "Sandstorm Dust-Proofing", ar: "عزل كامل ضد غبار ورمال الطريق" },
        desc: {
          en: "Hermetically sealed Dyna cargo boxes prevent fine red sand from penetrating upholstery and mattresses during the Dahna crossing.",
          ar: "صناديق شاحنات محكمة الإغلاق ومبطنة تمنع تسرب ذرات الرمال الناعمة للأثاث والمفارش أثناء عبور رمال الدهناء.",
        },
      },
      {
        title: { en: "Industrial & Compound Gate Clearances", ar: "تصاريح دخول المجمعات والشركات" },
        desc: {
          en: "Our drivers hold valid regulatory documents for residential compounds and commercial zones in Jubail, Dhahran, and Khobar.",
          ar: "سائقونا وفنيونا مؤهلون بتصاريح نظامية وهوية مقيم سارية لدخول المجمعات السكنية والمناطق الصناعية بالجبيل والظهران.",
        },
      },
    ],
    process: [
      {
        step: "01",
        title: { en: "Morning Packing in Riyadh", ar: "الفك والتغليف الصباحي بالرياض" },
        desc: {
          en: "Carpenters arrive at 07:00 AM, dismantling bedrooms, packing dining sets, and wrapping sofas with heavy film.",
          ar: "وصول الطاقم في الصباح الباكر لفك غرف النوم والمجالس وتغليف كل قطعة بالبلاستيك المقوى والكرتون.",
        },
      },
      {
        step: "02",
        title: { en: "Highway 40 East Transit", ar: "الانطلاق عبر طريق الرياض - الدمام (4 ساعات)" },
        desc: {
          en: "Direct 400 km transit with constant speed control, smooth highway driving, and live coordinates sharing.",
          ar: "قيادة مباشرة وسلسة لمسافة 400 كم بسرعة نظامية تضمن وصول المنقولات سالمة دون أي اهتزازات.",
        },
      },
      {
        step: "03",
        title: { en: "Arrival & Setup in Dammam / Khobar", ar: "الوصول وإعادة التركيب بالشرقية" },
        desc: {
          en: "Arrival in the afternoon, room-by-room placement, and complete reassembly of all furniture and curtains.",
          ar: "وصول الشاحنة بعد الظهر، تنزيل الأثاث وتركيب كافة الغرف والستائر وتسليم المنزل جاهزاً للسكن.",
        },
      },
      {
        step: "04",
        title: { en: "Final Inspection & Sign-Off", ar: "المعاينة النهائية وضمان السلامة" },
        desc: {
          en: "Walkthrough with the client to verify every drawer, lock, and screw is aligned and undamaged.",
          ar: "معاينة شاملة مع العميل للتأكد من سلامة جميع القطع ومطابقتها التامة قبل إنهاء الخدمة.",
        },
      },
    ],
    faqs: [
      {
        q: {
          en: "Can a move from Riyadh to Dammam be completed on the same day?",
          ar: "هل يمكن إتمام نقل العفش من الرياض إلى الدمام في نفس اليوم؟",
        },
        a: {
          en: "Yes! Because the distance is approximately 400 km (4-5 hours drive), moves that begin in the morning in Riyadh are routinely delivered, unloaded, and reassembled on the same day in Dammam, Khobar, or Dhahran.",
          ar: "نعم بالتأكيد! لأن المسافة 400 كم فقط وتستغرق حوالي 4 ساعات قيادة، يتم إنجاز النقل بالكامل في نفس اليوم؛ نبدأ التحميل بالرياض صباحاً ونسلم المنزل جاهزاً بالدمام أو الخبر عصراً.",
        },
      },
      {
        q: {
          en: "How much does a Dyna truck cost from Riyadh to Dammam?",
          ar: "كم سعر دينا نقل عفش من الرياض إلى الدمام والخبر؟",
        },
        a: {
          en: "A dedicated closed Dyna from Riyadh to Dammam starts from 900 to 1,300 SAR for small/medium apartments, and up to 1,800 SAR for larger households with full dismantle, wrapping, and assembly included.",
          ar: "تبدأ أسعار الدينا المقفلة من الرياض إلى الدمام من 900 إلى 1,300 ريال للشقق الصغيرة، وتصل إلى 1,800 ريال للبيوت الكبيرة مع الفك والتركيب والتغليف والضمان.",
        },
      },
      {
        q: {
          en: "Do you offer moving from Dammam and Khobar back to Riyadh?",
          ar: "هل تنقلون العفش من الدمام والخبر والظهران إلى الرياض؟",
        },
        a: {
          en: "Yes! We run regular two-way daily shuttles. Customers moving from Dammam, Khobar, Jubail, or Dhahran to Riyadh can take advantage of our returning fleet at discounted rates with full carpentry and reassembly.",
          ar: "نعم! نوفر رحلات يومية لنقل العفش من الدمام والخبر والجبيل والظهران إلى كافة أحياء الرياض، ونمنح خصومات حقيقية على رحلات الدينا الراجعة مع تقديم كامل خدمات الفك والتغليف والتركيب.",
        },
      },
      {
        q: {
          en: "Can your trucks enter residential compounds in Khobar and Dhahran?",
          ar: "هل شاحناتكم وفريقكم يحملون تصاريح لدخول كمبوندات الخبر والظهران؟",
        },
        a: {
          en: "Yes. All our drivers and movers have official national digital Iqamas, commercial vehicle registrations, and safety gear, allowing smooth entry into Aramco residential compounds, gated communities, and industrial zones.",
          ar: "نعم، كافة سائقينا وعمالتنا يحملون إقامات نظامية وتأمين مركبات سارٍ، مما يسهل استخراج تصاريح الدخول الفورية للمجمعات السكنية المغلقة ومجمعات أرامكو بالظهران والخبر.",
        },
      },
    ],
  },
  "riyadh-to-qassim": {
    slug: "riyadh-to-qassim",
    name: { en: "Riyadh to Qassim (Buraidah & Unaizah)", ar: "نقل عفش من الرياض إلى القصيم (بريدة وعنيزة)" },
    origin: { en: "Riyadh", ar: "الرياض" },
    destination: { en: "Qassim Province (Buraidah, Unaizah, Ar Rass, Al Bukayriyah)", ar: "منطقة القصيم (بريدة، عنيزة، الرس، البكيرية)" },
    distance: "350 km",
    transitTime: "3.5 - 5 Hours (Same-Day Express Delivery)",
    priceRange: "800 - 1,600 SAR",
    metaTitle: {
      en: "Riyadh to Qassim Movers | Buraidah & Unaizah Furniture Relocation & Return Fleet",
      ar: "نقل عفش من الرياض الى القصيم وبريدة وعنيزة | دينا سريعة نفس اليوم ورحلات عودة",
    },
    metaDescription: {
      en: "Direct daily furniture moving from Riyadh to Qassim (Buraidah, Unaizah, Ar Rass) and return moves. Closed Dyna trucks, bubble wrap, dismantling and assembly. Call 0530328860.",
      ar: "شركة نقل عفش من الرياض الى القصيم وبريدة وعنيزة والرس ومن القصيم الى الرياض. دينا مقفلة وسريعة، فك وتركيب وتغليف متكامل، خدمة يومية مضمونة 100%. اتصل 0530328860.",
    },
    heroSubtitle: {
      en: "Rapid same-day intercity moving along Highway 65 connecting Riyadh to all Qassim governorates with dedicated Dyna trucks and daily return trips.",
      ar: "نقل عفش سريع ومباشر في نفس اليوم عبر طريق الرياض - القصيم السريع (طريق 65) لكافة محافظات منطقة القصيم مع رحلات عودة يومية بأسعار مخفضة.",
    },
    overview: {
      en: [
        "Relocating from Riyadh to Buraidah, Unaizah, Ar Rass, Al Bukayriyah, or Al Mithnab is streamlined with our daily express Dyna trucks traversing Highway 65.",
        "We provide swift door-to-door moving including furniture dismantling, high-grade bubble packing, transit protection, and complete reassembly upon arrival in Qassim within 4 to 5 hours.",
        "We also provide return moving services: moving furniture from Buraidah and Unaizah back to Riyadh (نقل عفش من القصيم إلى الرياض) at economical backhaul rates.",
      ],
      ar: [
        "نوفر رحلات نقل عفش يومية وسلسة بين مدينة الرياض ومحافظات القصيم (بريدة، عنيزة، الرس، المذنب، البكيرية، ورياض الخبراء) عبر طريق القصيم السريع (طريق 65).",
        "يقوم طاقمنا بفك غرف النوم والمطابخ والمجالس وتغليفها باحترافية، ونقلها بشاحنات دينا مقفلة ومحمية لتصل سالمة وتركب في مسكنك بالقصيم في نفس اليوم.",
        "كما نؤمن رحلات يومية بالاتجاه المعاكس: نقل عفش من القصيم إلى الرياض بأسعار مخفضة وتوفير كامل معدات التغليف وفنيي النجارة.",
      ],
    },
    fleetUsed: {
      en: "Closed Dyna Trucks (4.2m & 4.5m) with protective cushioned cargo bays and floor carpeting",
      ar: "سيارات دينا مقفلة 4.2 و 4.5 متر مجهزة بحشوات داخلية وأرضيات مبطنة وأحزمة تثبيت",
    },
    reverseRoute: {
      name: { en: "Qassim to Riyadh Moving", ar: "نقل عفش من القصيم إلى الرياض" },
      headline: { en: "Daily Express Backhaul Service from Qassim to Riyadh", ar: "رحلات عودة يومية وسريعة من بريدة وعنيزة إلى الرياض" },
      description: {
        en: "Moving home from Qassim to Riyadh? Book our returning trucks to save significantly while enjoying the same turnkey dismantling, heavy wrapping, and full room assembly in the capital.",
        ar: "تنتقل من القصيم إلى الرياض؟ احجز إحدى شاحناتنا العائدة يومياً من بريدة وعنيزة إلى الرياض لتستفيد من أفضل الأسعار مع الحفاظ على أعلى معايير التغليف والتركيب.",
      },
      departureSchedule: { en: "Daily Departures (Morning 08:00 AM & Evening 04:00 PM)", ar: "رحلات يومية منتظمة (صباحاً 8:00 ص وعصراً 4:00 م)" },
      discountNotice: { en: "Up to 20% savings on scheduled return moving trips", ar: "خصم يصل إلى 20% على رحلات العودة المجدولة مسبقاً" },
    },
    highwaySpecs: {
      highwayName: { en: "Highway 65 (Riyadh - Al Majma'ah - Qassim Expressway)", ar: "طريق 65 السريع (طريق الرياض - المجمعة - القصيم السريع)" },
      checkpoints: { en: "Al-Majma'ah Security Station, Al-Ghat Overpass, Umm Sidrah Control, Buraidah Southern Ring", ar: "نقطة تفتيش المجمعة، جسر الغاط، مركز أم سدرة، والدائري الجنوبي لبريدة وعنيزة" },
      climateProtection: {
        en: "Thermal multi-layer film shielding against northern desert dust and severe summer heat across the central plateau.",
        ar: "تغليف حراري متعدد الطبقات للحماية من عواصف الغبار الصيفية ودرجات الحرارة المرتفعة على امتداد هضبة نجد.",
      },
      weighStationCompliance: {
        en: "Full compliance with MOT weight checkpoints and Bayan electronic transport manifests.",
        ar: "التزام تام بمحطات وزن المركبات التابعة لوزارة النقل مع إصدار وثيقة بيان الإلكترونية.",
      },
    },
    features: [
      {
        title: { en: "Rapid 3.5-Hour Highway Transit", ar: "وصول سريع خلال 3.5 إلى 4 ساعات" },
        desc: {
          en: "Short distance enables stress-free morning loading in Riyadh and mid-day completion in Qassim.",
          ar: "قرب المسافة يتيح بدء التحميل صباحاً والانتهاء من ترتيب وتركيب الأثاث في القصيم بعد الظهر.",
        },
      },
      {
        title: { en: "All-Governorates Coverage", ar: "تغطية شاملة لكافة محافظات القصيم" },
        desc: {
          en: "Direct delivery to Buraidah, Unaizah, Ar Rass, Al Bukayriyah, Al Mithnab, and Badaya with zero transfers.",
          ar: "توصيل مباشر إلى بريدة، عنيزة، الرس، البكيرية، المذنب، والبدائع دون أي تنزيل وسيط.",
        },
      },
      {
        title: { en: "Master Carpentry & Kitchen Setup", ar: "نجارة وفك وتركيب مطابخ وغرف" },
        desc: {
          en: "Carpenters handle complete bedroom breakdown and reassembly, including IKEA, Turkish, and classic models.",
          ar: "فنيون نجارون متخصصون في فك وتركيب المطابخ وغرف النوم التركية وايكيا والمجالس بدقة متناهية.",
        },
      },
    ],
    process: [
      {
        step: "01",
        title: { en: "Packing in Riyadh", ar: "الفك والتغليف بالرياض" },
        desc: {
          en: "Dismantling bedrooms and wrapping furniture in double-layer bubble wrap and stretch film.",
          ar: "فك الغرف والمطابخ وتغليفها بالنايلون والفقاعات والكرتون المقوى وترقيم القطع.",
        },
      },
      {
        step: "02",
        title: { en: "Highway 65 Drive", ar: "الانطلاق عبر طريق القصيم 65" },
        desc: {
          en: "Direct, safe highway drive with smooth cruising speed across 350 km.",
          ar: "قيادة مباشرة وسلسة بسرعة نظامية عبر طريق الرياض - القصيم السريع.",
        },
      },
      {
        step: "03",
        title: { en: "Full Setup in Qassim", ar: "التركيب والتسليم بالقصيم" },
        desc: {
          en: "Unloading, room placement, and complete reassembly in your new home in Buraidah or Unaizah.",
          ar: "تنزيل الأثاث وإعادة تركيبه بالكامل في مسكنك ببريدة أو عنيزة أو الرس قبل حلول المساء.",
        },
      },
      {
        step: "04",
        title: { en: "Handover & Guarantee Inspection", ar: "التسليم وفحص الضمان" },
        desc: {
          en: "Verifying every item is safely in place and free from any transport marks.",
          ar: "التأكد من رضاء العميل التام وسلامة كافة المنقولات وفق عقد الضمان المعتمد.",
        },
      },
    ],
    faqs: [
      {
        q: {
          en: "Do you deliver to both Buraidah and Unaizah in Qassim?",
          ar: "هل تنقلون العفش إلى كل من بريدة وعنيزة والرس؟",
        },
        a: {
          en: "Yes, our moving coverage spans all cities and governorates of Qassim, delivering right to your door in Buraidah, Unaizah, Ar Rass, Al Bukayriyah, Al Mithnab, and surrounding towns.",
          ar: "نعم، نغطي كافة مدن ومحافظات منطقة القصيم بلا استثناء (بريدة، عنيزة، الرس، البكيرية، رياض الخبراء، البدائع، والمذنب) بتوصيل مباشر إلى باب منزلك.",
        },
      },
      {
        q: {
          en: "How much does a moving truck from Riyadh to Qassim cost?",
          ar: "كم سعر نقل العفش من الرياض إلى القصيم؟",
        },
        a: {
          en: "Prices start from 800 to 1,200 SAR for an apartment load, and reach 1,600 SAR for larger houses with full packing materials, dismantling, and reassembly included.",
          ar: "تبدأ الأسعار من 800 إلى 1,200 ريال لحمولة الشقق، وتصل إلى 1,600 ريال للبيوت الكبيرة شاملة الفك والتغليف المزدوج والنقل وإعادة التركيب.",
        },
      },
      {
        q: {
          en: "Can we book a return move from Qassim back to Riyadh?",
          ar: "هل يمكن حجز دينا لنقل العفش من القصيم إلى الرياض (رحلة عودة)؟",
        },
        a: {
          en: "Yes! We run regular two-way daily trips. You can easily book a return Dyna from Buraidah or Unaizah to Riyadh with special backhaul savings up to 20%.",
          ar: "نعم بالتأكيد! نوفر رحلات يومية من بريدة وعنيزة إلى الرياض، ونقدم خصماً يصل إلى 20% على شاحنات العودة مع توفير نفس طاقم النجارة والتغليف وضمان السلامة.",
        },
      },
      {
        q: {
          en: "Are major home appliances like refrigerators and ACs handled?",
          ar: "هل يشمل النقل فك وتركيب الأجهزة الكهربائية والمكيفات؟",
        },
        a: {
          en: "Yes, our technicians disconnect appliances, secure refrigerator compressors with upright strapping, and handle split AC disconnection upon request.",
          ar: "نعم، يقوم فنيونا بفصل وتغليف الثلاجات والمكيفات والغسالات وتثبيتها بشكل عمودي محكم داخل الشاحنة لضمان عدم تأثر محركاتها أثناء الرحلة.",
        },
      },
    ],
  },
  "riyadh-to-abha": {
    slug: "riyadh-to-abha",
    name: { en: "Riyadh to Abha & Khamis Mushait", ar: "نقل عفش من الرياض إلى أبها وخميس مشيط" },
    origin: { en: "Riyadh", ar: "الرياض" },
    destination: { en: "Asir Province (Abha, Khamis Mushait, Najran, Jizan)", ar: "منطقة عسير والجنوب (أبها، خميس مشيط، نجران، جازان)" },
    distance: "1,000 km",
    transitTime: "12 - 16 Hours (Long-Haul Specialized Mountain Transit)",
    priceRange: "1,600 - 3,200 SAR",
    metaTitle: {
      en: "Riyadh to Abha Movers | Khamis Mushait & Southern Province Relocation & Return Fleet",
      ar: "نقل عفش من الرياض الى ابها وخميس مشيط | دينا نقل عفش للجنوب ورحلات عودة",
    },
    metaDescription: {
      en: "Specialized long-haul furniture movers from Riyadh to Abha, Khamis Mushait, and return trips to Riyadh. Padded Dyna trucks, 3-layer bubble packing, safety guarantee. Call 0530328860.",
      ar: "شركة نقل عفش من الرياض الى ابها وخميس مشيط وجازان والجنوب ومن ابها للرياض. دينا مقفلة ومجهزة لخطوط السفر الطويلة، تغليف مضاعف، فك وتركيب متقن. اتصل 0530328860.",
    },
    heroSubtitle: {
      en: "Heavy-duty long-haul furniture transport across the southern corridor to the Asir region with reinforced packing against mountain elevations, winding curves, and scheduled return trips.",
      ar: "شحن ونقل عفش احترافي للخطوط الجنوبية الطويلة إلى منطقة عسير بشاحنات دينا مجهزة للتعامل مع المنعطفات والارتفاعات الجبلية مع رحلات عودة أسبوعية منتظمة.",
    },
    overview: {
      en: [
        "Moving furniture 1,000 km south from Riyadh to Abha and Khamis Mushait requires exceptional cargo stabilization to safely navigate mountain passes (Aqabat), sharp bends, and altitude changes from 600m to over 2,200m above sea level.",
        "We utilize heavy tie-down ratchets, thick furniture padding blankets, and reinforced corner bumpers so that delicate majlis sets, wooden wardrobes, and glass tables arrive in pristine condition.",
        "We also offer regular return trips: moving furniture from Abha and Khamis Mushait back to Riyadh (نقل عفش من أبها إلى الرياض) with up to 25% savings on returning trucks.",
      ],
      ar: [
        "يتطلب نقل الأثاث لمسافة 1,000 كم جنوباً نحو أبها وخميس مشيط عناية فائقة في تثبيت الحمولة لمواجهة المنعطفات والعقبات الجبلية وتغير الارتفاع التضاريسي من 600 متر في نجد إلى أكثر من 2,200 متر بعسير.",
        "نستخدم أحزمة شد صناعية قوية وبطانات فوم سميكة لمنع أي احتكاك أو انزلاق بين قطع الأثاث داخل الدينا، مع نجارين لفك الأثاث في الرياض وإعادة تركيبه بالكامل في منزلك بالجنوب.",
        "كما نؤمن رحلات عودة أسبوعية منتظمة: نقل عفش من أبها وخميس مشيط إلى كافة أحياء الرياض بأسعار تنافسية وضمان شامل.",
      ],
    },
    fleetUsed: {
      en: "Heavy-Duty Closed Jumbo Dyna Trucks fitted with internal cargo rails and anti-shift bracing",
      ar: "شاحنات دينا مغلقة ومصفحة مع قضبان تثبيت داخلية ودعامات مانعة لانزلاق الأثاث في الطرق الجبلية",
    },
    reverseRoute: {
      name: { en: "Abha & Asir to Riyadh Moving", ar: "نقل عفش من أبها وخميس مشيط إلى الرياض" },
      headline: { en: "Scheduled Return Trips from Asir to Riyadh", ar: "رحلات عودة منتظمة من أبها وخميس مشيط إلى الرياض" },
      description: {
        en: "Moving back from the Southern Province to Riyadh? Benefit from our scheduled returning trucks. Our experienced drivers and carpenters handle the complete relocation back to the capital with substantial cost savings.",
        ar: "هل تنتقل من أبها أو خميس مشيط أو جازان عائدًا إلى الرياض؟ احجز معنا في رحلات العودة واستفد من خصم مميز يصل إلى 25% مع توفير فنيي النجارة والتغليف والتركيب الكامل.",
      },
      departureSchedule: { en: "3 Weekly Scheduled Return Departures (Sat, Mon, Wed)", ar: "3 رحلات أسبوعية مجدولة (السبت، الإثنين، الأربعاء)" },
      discountNotice: { en: "Save up to 25% on return legs compared to one-way dedicated rates", ar: "وفر حتى 25% على رحلات العودة مقارنة بأسعار الحجز الفردي" },
    },
    highwaySpecs: {
      highwayName: { en: "Highway 10 & Route 255 (Riyadh - Wadi Ad-Dawasir - Asir Highway)", ar: "طريق 10 وطريق 255 (طريق الرياض - وادي الدواسر - خميس مشيط - أبها)" },
      checkpoints: { en: "Al-Kharj Exit, Al-Sulayyil, Wadi Ad-Dawasir, Tathleeth, Khamis Mushait Northern Gate", ar: "نقطة تفتيش الخرج، السليل، وادي الدواسر، تثليث، وبوابة خميس مشيط الشمالية" },
      climateProtection: {
        en: "Protective packaging engineered for sudden climate changes: dry desert heat along Wadi Ad-Dawasir to cool, foggy mountain moisture in Abha.",
        ar: "تغليف هندسي يتحمل التغير المناخي المفاجئ: من حرارة وجفاف وادي الدواسر إلى برودة وضباب ورطوبة جبال عسير وأبها.",
      },
      weighStationCompliance: {
        en: "Strict axle-load distribution meeting all southern corridor transport inspection regulations.",
        ar: "توزيع دقيق لكتلة الحمولات ومطابقة لكافة نقاط تفتيش الأوزان ومحطات النقل على الخط الجنوبي.",
      },
    },
    features: [
      {
        title: { en: "Mountain-Road Cargo Stabilization", ar: "تثبيت فائق الأمان للمنعطفات الجبلية" },
        desc: {
          en: "Every heavy wardrobe and sofa is braced and strapped to prevent movement on mountain ascents and steep descents.",
          ar: "تثبيت كل قطعة أثاث ودولاب وكنب بأحزمة مخصصة لضمان ثباتها التام أثناء صعود ونزول العقبات الجبلية.",
        },
      },
      {
        title: { en: "Extreme Weather Thermal Protection", ar: "حماية عازلة للطقس المتقلب" },
        desc: {
          en: "Multi-layered water-repellent film prevents fog condensation from affecting wood veneers upon entering the highlands.",
          ar: "أغشية بلاستيكية عازلة تمنع تكثف الرطوبة والضباب على قشور وأخشاب الأثاث عند دخول مرتفعات عسير.",
        },
      },
      {
        title: { en: "Dedicated Two-Driver Crews", ar: "طاقم سائقين متناوب للخط الطويل" },
        desc: {
          en: "Long 1,000 km trips feature alternating licensed drivers to guarantee safe, alert transit without driver fatigue.",
          ar: "توظيف سائقين متناوبين للرحلات الطويلة لضمان قيادة يقظة ومريحة وسلامة تامة للحمولة طوال مسافة 1,000 كم.",
        },
      },
    ],
    process: [
      {
        step: "01",
        title: { en: "Reinforced Packaging in Riyadh", ar: "التغليف المقوى بالرياض" },
        desc: {
          en: "Double bubble wrap, high-density edge foam, and heavy corrugated cardboard for all furniture sets.",
          ar: "تغليف فقاعي مزدوج وكرتون سميك لحماية الزوايا والألواح الخشبية من صدمات السفر الطويل.",
        },
      },
      {
        step: "02",
        title: { en: "Long-Haul Highway Drive", ar: "رحلة السفر الطويل للجنوب (12-16 ساعة)" },
        desc: {
          en: "Controlled, steady transit via Riyadh - Wadi Ad-Dawasir - Khamis Mushait with regular safety stops.",
          ar: "قيادة متوازنة ومراقبة عبر طريق الرياض - وادي الدواسر - عسير مع توقفات دورية لفحص الأحزمة.",
        },
      },
      {
        step: "03",
        title: { en: "Arrival & Setup in Abha / Khamis", ar: "التسليم والتركيب في أبها وخميس مشيط" },
        desc: {
          en: "Direct delivery to your residence, full room placement, and complete bedroom and living room assembly.",
          ar: "الوصول إلى عنوانك، تنزيل الأثاث، وإعادة تركيب غرف النوم والمجالس والمطابخ بالكامل.",
        },
      },
      {
        step: "04",
        title: { en: "Quality Check & Handover", ar: "المعاينة وتسليم الضمان" },
        desc: {
          en: "Client checks every assembled item, confirming zero scratches or transport damage.",
          ar: "معاينة مشتركة لكافة المنقولات للتأكد من وصولها سالمة 100% وإغلاق محضر النقل.",
        },
      },
    ],
    faqs: [
      {
        q: {
          en: "How do you protect fragile items on the long trip to Abha?",
          ar: "كيف تحمون التحف والزجاجيات في طريق السفر الطويل إلى أبها؟",
        },
        a: {
          en: "Fragile items are packed into 5-ply export carton boxes lined with shock-absorbing foam, layered in bubble wrap, and strapped in the central balance zone of the truck to eliminate road vibration impacts.",
          ar: "توضع الزجاجيات والتحف داخل كراتين خماسية الطبقات مبطنة برولات الفقاعات وتوضع في منتصف الشاحنة لتفادي أي اهتزازات ناتجة عن مطبات الطريق أو منعطفات العقبات.",
        },
      },
      {
        q: {
          en: "How long does the move from Riyadh to Abha take?",
          ar: "كم ساعة تستغرق رحلة نقل العفش من الرياض إلى أبها وخميس مشيط؟",
        },
        a: {
          en: "Transit time is typically 12 to 16 hours. Loading takes place on Day 1 in Riyadh, the truck departs via the southern highway, and delivery and reassembly are carried out on Day 2 in Abha or Khamis Mushait.",
          ar: "تستغرق الرحلة عادة من 12 إلى 16 ساعة؛ يتم التحميل والتغليف في اليوم الأول بالرياض، وتنطلق الشاحنة لتصل وتفرغ وتُركب الأثاث في اليوم الثاني بأبها أو خميس مشيط.",
        },
      },
      {
        q: {
          en: "What is the price range for moving from Riyadh to Abha and Khamis Mushait?",
          ar: "كم تكلفة نقل العفش من الرياض إلى أبها وخميس مشيط؟",
        },
        a: {
          en: "Prices start from 1,600 SAR for an apartment load or dedicated Dyna and up to 3,200 SAR for full villa transfers, encompassing comprehensive dismantling, heavy packing, highway transit, and full assembly at your destination.",
          ar: "تبدأ الأسعار من 1,600 ريال للشقق الصغيرة أو حمولة الدينا وتصل إلى 3,200 ريال للفلل الكبيرة، شاملة الفك والتغليف المزدوج والنقل والتأمين وإعادة التركيب بأبها أو خميس مشيط.",
        },
      },
      {
        q: {
          en: "Do you provide moving services from Abha or Khamis Mushait back to Riyadh?",
          ar: "هل توفرون نقل عفش من أبها وخميس مشيط إلى الرياض؟",
        },
        a: {
          en: "Yes! We run regular weekly return trips from the Southern Province (Abha, Khamis Mushait, Jizan, and Najran) back to Riyadh, offering up to 25% discount on returning trucks with full carpentry services in the capital.",
          ar: "نعم بالتأكيد! نوفر رحلات عودة منتظمة أسبوعياً لنقل العفش من أبها وخميس مشيط وجازان ونجران إلى الرياض بخصومات تصل إلى 25% مع توفير فنيي النجارة والتركيب في الرياض.",
        },
      },
    ],
  },
  "riyadh-to-al-kharj": {
    slug: "riyadh-to-al-kharj",
    name: { en: "Riyadh to Al Kharj (Both Ways)", ar: "نقل عفش من الرياض إلى الخرج (وبالعكس)" },
    origin: { en: "Riyadh / Al Kharj", ar: "الرياض / الخرج" },
    destination: { en: "Al Kharj / Riyadh (Two-Way Service)", ar: "الخرج / الرياض (خدمة يومية بالاتجاهين)" },
    distance: "85 km",
    transitTime: "60 - 90 Minutes (Express Direct Delivery)",
    priceRange: "400 - 850 SAR",
    metaTitle: {
      en: "Riyadh to Al Kharj Movers | Two-Way Daily Relocation & Express Shuttles",
      ar: "نقل عفش من الرياض الى الخرج ومن الخرج الى الرياض | دينا سريعة يومياً بالاتجاهين",
    },
    metaDescription: {
      en: "Fast daily moving service between Riyadh and Al Kharj (both ways). Closed Dyna trucks, bedroom dismantling, bubble wrap packing, fast 45-min dispatch. Call 0530328860.",
      ar: "أفضل خدمة نقل عفش من الرياض الى الخرج ومن الخرج الى الرياض يومياً. دينا مقفلة وسريعة، فك وتركيب غرف نوم، تغليف أصلي، وأسعار تبدأ من 400 ريال. اتصل 0530328860.",
    },
    heroSubtitle: {
      en: "Continuous two-way express shuttle along the Riyadh-Kharj Expressway (85 km) with immediate 45-minute truck dispatch and affordable commuter rates.",
      ar: "رحلات نقل يومية مكوكية بالاتجاهين عبر طريق الرياض - الخرج السريع (85 كم) مع وصول سريع خلال 45 دقيقة وأسعار اقتصادية تبدأ من 400 ريال.",
    },
    overview: {
      en: [
        "Connecting the capital to Al Kharj governorate, this 85 km expressway route allows rapid same-day moving for residential villas, apartments, farmhouses, and military/governmental personnel.",
        "We offer daily two-way service: moving furniture from Riyadh to Al Kharj, as well as moving from Al Kharj back to Riyadh (نقل عفش من الخرج الى الرياض) at affordable direct rates.",
        "With multiple Dyna trucks stationed on the southern corridor, we can provide dispatch within 45 to 60 minutes for emergency or scheduled moves.",
      ],
      ar: [
        "يربط طريق الخرج السريع العاصمة بمحافظة الخرج لمسافة 85 كم فقط، مما يجعل عملية النقل سريعة وسلسة للموظفين والعائلات والمزارع المنتقلة بين المدينتين.",
        "نوفر خدمة يومية مكوكية بالاتجاهين: نقل عفش من الرياض إلى الخرج، ونقل عفش من الخرج إلى الرياض بأرخص الأسعار مع نجارين متخصصين في الفك والتركيب والتغليف.",
        "بفضل تمركز شاحناتنا بالقرب من جنوب الرياض ومدخل الخرج، نضمن وصول الدينا خلال 45 إلى 60 دقيقة من تأكيد الحجز.",
      ],
    },
    fleetUsed: {
      en: "Standard & Large Closed Dyna Trucks equipped for quick inter-governorate express runs",
      ar: "شاحنات دينا مقفلة ومجهزة للنقل السريع والمباشر بين الرياض ومحافظة الخرج",
    },
    reverseRoute: {
      name: { en: "Al Kharj to Riyadh Moving", ar: "نقل عفش من الخرج إلى الرياض" },
      headline: { en: "Daily Dedicated Shuttles from Al Kharj to All Riyadh Districts", ar: "خدمة يومية مكوكية لنقل العفش من الخرج إلى كافة أحياء الرياض" },
      description: {
        en: "Moving from Al Kharj to Riyadh? Our trucks run both ways multiple times every day. We provide complete home dismantling in Al Kharj, fast 1-hour highway transit, and meticulous reassembly in any Riyadh neighborhood.",
        ar: "هل تنتقل من الخرج إلى الرياض؟ شاحناتنا تعمل يومياً بالاتجاهين لنقل عفشك من أحياء الخرج (الخزامى، الأندلس، الجامعة، الخالدية) إلى كافة أحياء شمال وشرق وغرب وجنوب الرياض مع الفك والتركيب والتغليف الكامل.",
      },
      departureSchedule: { en: "Continuous Hourly Shuttle Service", ar: "رحلات مكوكية مستمرة على مدار الساعة" },
      discountNotice: { en: "Direct local commuter pricing starting from just 400 SAR", ar: "أسعار محلية مباشرة تبدأ من 400 ريال فقط" },
    },
    highwaySpecs: {
      highwayName: { en: "Highway 65 South (Riyadh - Al Kharj Expressway)", ar: "طريق 65 جنوب السريع (طريق الرياض - الخرج السريع)" },
      checkpoints: { en: "Southern Riyadh Exit Checkpoint, Heet Station, Al Kharj Industrial / University Interchange", ar: "نقطة تفتيش مخرج جنوب الرياض، محطة هيت، ومفرق جامعة سطام والمنطقة الصناعية بالخرج" },
      climateProtection: {
        en: "Thermal insulation and sealed enclosed cargo box preventing desert dust accumulation during high summer winds.",
        ar: "صندوق شاحنة معزول ومحكم الإغلاق يحمي الأثاث والمفارش من ذرات الغبار وحرارة الصيف الشديدة.",
      },
      weighStationCompliance: {
        en: "Continuous compliance with traffic checkpoints along the southern corridor.",
        ar: "مطابقة نظامية وفحص دوري على مسار طريق الخرج السريع.",
      },
    },
    features: [
      {
        title: { en: "Two-Way Daily Operation", ar: "خدمة يومية بالاتجاهين (ذهاباً وإياباً)" },
        desc: {
          en: "Daily routes from Riyadh to Al Kharj and from Al Kharj back to Riyadh with equal speed and care.",
          ar: "رحلات منتظمة ومستمرة لنقل العفش من الرياض إلى الخرج، وكذلك نقل عفش من الخرج إلى أحياء الرياض.",
        },
      },
      {
        title: { en: "Fast 60-Minute Highway Transit", ar: "وصول سريع خلال 60 دقيقة فقط" },
        desc: {
          en: "The short 85 km distance enables door-to-door delivery and setup in under half a day.",
          ar: "المسافة القصيرة (85 كم) تتيح فك ونقل وتركيب كامل المسكن خلال نصف يوم وبأقل مجهود.",
        },
      },
      {
        title: { en: "Economy Affordable Rates", ar: "أسعار اقتصادية تنافسية" },
        desc: {
          en: "Budget-friendly moving starting from 400 SAR with full professional packing and carpentry options.",
          ar: "أسعار تنافسية تبدأ من 400 ريال مع خيارات شاملة للفك والتركيب والتغليف الاحترافي.",
        },
      },
    ],
    process: [
      {
        step: "01",
        title: { en: "Pickup & Packing", ar: "الفك والتغليف المتقن" },
        desc: {
          en: "Quick packing and stowing inside the Dyna with protective blankets and straps.",
          ar: "فك غرف النوم والمجالس وتغليفها بالنايلون والفقاعات ورصها بإحكام داخل الدينا.",
        },
      },
      {
        step: "02",
        title: { en: "Express Drive (60 mins)", ar: "الانطلاق السريع (60 دقيقة)" },
        desc: {
          en: "Direct highway transit via Highway 65 South with zero detours.",
          ar: "قيادة مباشرة عبر طريق الخرج السريع دون أي توقف أو تأخير.",
        },
      },
      {
        step: "03",
        title: { en: "Delivery & Setup", ar: "التنزيل والتركيب الفوري" },
        desc: {
          en: "Immediate room assembly, curtain installation, and furniture placement in the new home.",
          ar: "تنزيل الأثاث وإعادة تركيب كافة الغرف والستائر في المسكن الجديد فور الوصول.",
        },
      },
      {
        step: "04",
        title: { en: "Final Handover", ar: "المعاينة والتسليم النهائي" },
        desc: {
          en: "Checking all assembled items with the client to verify 100% satisfaction.",
          ar: "التأكد من اكتمال كافة الأعمال ورضاء العميل التام قبل مغادرة الفريق.",
        },
      },
    ],
    faqs: [
      {
        q: {
          en: "Do you offer moving from Al Kharj back to Riyadh (نقل عفش من الخرج الى الرياض)?",
          ar: "هل تنقلون العفش من الخرج إلى الرياض أيضاً؟",
        },
        a: {
          en: "Yes! We run regular two-way daily services: moving from Riyadh to Al Kharj and from Al Kharj back to all districts of Riyadh with full dismantling, wrapping, and reassembly.",
          ar: "نعم بالتأكيد! نوفر سيارات دينا يومياً لنقل العفش من الخرج إلى الرياض (شمال وشرق وغرب وجنوب الرياض) مع الفك والتركيب والتغليف بنفس الكفاءة والضمان وبأسعار تبدأ من 400 ريال.",
        },
      },
      {
        q: {
          en: "How quickly can a moving truck arrive in Al Kharj or Riyadh?",
          ar: "كم من الوقت يستغرق وصول الشاحنة بعد تأكيد الطلب؟",
        },
        a: {
          en: "We can dispatch a Dyna truck within 45 to 60 minutes across southern Riyadh and central Al Kharj neighborhoods thanks to our dedicated regional shuttles.",
          ar: "بفضل انتشار سياراتنا على مدخل الرياض الجنوبي ومحافظة الخرج، يمكننا إرسال دينا خلال 45 إلى 60 دقيقة فقط من طلب الخدمة.",
        },
      },
      {
        q: {
          en: "What is the cost of moving from Riyadh to Al Kharj?",
          ar: "كم تكلفة نقل العفش بين الرياض والخرج؟",
        },
        a: {
          en: "Prices start from 400 to 600 SAR for small/medium apartments, and up to 850 SAR for full villa loads with professional carpentry and packing materials included.",
          ar: "تبدأ الأسعار من 400 إلى 600 ريال للشقق الصغيرة والمتوسطة، وتصل إلى 850 ريال للفلل الكبيرة شاملة الفك والتركيب والتغليف.",
        },
      },
      {
        q: {
          en: "Can you move furniture to farms and rest houses in Al Kharj?",
          ar: "هل تنقلون الأثاث إلى المزارع والاستراحات في ضواحي الخرج؟",
        },
        a: {
          en: "Yes, we regularly service farms, villas, and rest houses throughout Al Kharj, Dilam, and surrounding agricultural areas with rugged, reliable trucks.",
          ar: "نعم، نغطي المزارع والاستراحات والفلل في كافة ضواحي الخرج والدلم والمناطق الزراعية المجاورة بسيارات مجهزة لكافة أنواع الطرق.",
        },
      },
    ],
  },
};
