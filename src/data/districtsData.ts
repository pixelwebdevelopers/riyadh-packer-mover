import {
  DISTRICT_REGISTRY,
  DistrictLayoutVariant,
  DistrictSummary,
  RiyadhZoneKey,
} from "./districtRegistry";
import { DISTRICTS_BATCH_1 } from "./districtsBatch1";
import { DISTRICTS_BATCH_2 } from "./districtsBatch2";
import { DISTRICTS_BATCH_3 } from "./districtsBatch3";
import { DISTRICTS_BATCH_4 } from "./districtsBatch4";
import { DISTRICTS_BATCH_5 } from "./districtsBatch5";
import { DISTRICTS_BATCH_6 } from "./districtsBatch6";
import { DISTRICTS_BATCH_7 } from "./districtsBatch7";
import { DISTRICTS_BATCH_8 } from "./districtsBatch8";
import { DISTRICTS_BATCH_9 } from "./districtsBatch9";
import { DISTRICTS_BATCH_10 } from "./districtsBatch10";
import { DISTRICTS_BATCH_11 } from "./districtsBatch11";
import { DISTRICTS_BATCH_12 } from "./districtsBatch12";
import { DISTRICTS_BATCH_13 } from "./districtsBatch13";
import { DISTRICTS_BATCH_14 } from "./districtsBatch14";
import { DISTRICTS_BATCH_15 } from "./districtsBatch15";
import { DISTRICTS_BATCH_16 } from "./districtsBatch16";
import { DISTRICTS_BATCH_17 } from "./districtsBatch17";
import { DISTRICTS_BATCH_18 } from "./districtsBatch18";
import { DISTRICTS_BATCH_19 } from "./districtsBatch19";
import { DISTRICTS_BATCH_20 } from "./districtsBatch20";

export interface DistrictDetail {
  slug: string;
  published?: boolean;
  zoneKey?: RiyadhZoneKey;
  layoutVariant?: DistrictLayoutVariant;
  heroImage?: string;
  name: { en: string; ar: string };
  arabicName: string;
  zone: { en: string; ar: string };
  metaTitle: { en: string; ar: string };
  metaDescription: { en: string; ar: string };
  heroSubtitle: { en: string; ar: string };
  overview: { en: string[]; ar: string[] };
  keyRoads: string[];
  housingType: { en: string; ar: string };
  logisticsNotes: { en: string; ar: string };
  startingPrice: string;
  typicalDuration: string;
  sampleJob: {
    title: { en: string; ar: string };
    details: { en: string; ar: string };
    price: string;
  };
  accessTips?: { en: string[]; ar: string[] };
  serviceHighlights?: Array<{
    title: { en: string; ar: string };
    desc: { en: string; ar: string };
  }>;
  nearbySlugs?: string[];
  faqs: Array<{
    q: { en: string; ar: string };
    a: { en: string; ar: string };
  }>;
}

export const DISTRICTS_DATA: Record<string, DistrictDetail> = {
  "al-malqa": {
    slug: "al-malqa",
    name: { en: "Al Malqa District", ar: "حي الملقا" },
    arabicName: "الملقا",
    zone: { en: "North Riyadh", ar: "شمال الرياض" },
    metaTitle: {
      en: "Movers in Al Malqa Riyadh | Fast Moving & Dyna Truck",
      ar: "نقل عفش حي الملقا بالرياض | دينا نقل اثاث مع الفك والتركيب",
    },
    metaDescription: {
      en: "Top-rated moving and packing company in Al Malqa, North Riyadh. Villa and apartment relocation, master carpenters, clean closed Dyna trucks, and instant dispatch. Call 0530328860.",
      ar: "شركة نقل عفش بحي الملقا شمال الرياض. فك وتركيب غرف نوم وايكيا، دينا مقفلة وسريعة، تغليف كرتوني وحراري لفلل وشقق الملقا. اتصل الآن 0530328860.",
    },
    heroSubtitle: {
      en: "Dedicated residential and villa relocation crews stationed on King Salman Road and Anas Bin Malik Street with fast 20-minute arrival across Al Malqa.",
      ar: "فرق نقل متخصصة لفلل وشقق حي الملقا الفاخرة، متواجدة بالقرب من طريق الملك سلمان وطريق أنس بن مالك لسرعة الوصول خلال 20 دقيقة.",
    },
    overview: {
      en: [
        "Al Malqa is one of North Riyadh's most prestigious and active residential districts, characterized by luxury duplex villas, modern apartment compounds, and high-end residential towers.",
        "Our specialized Al Malqa moving crews are trained to handle wide modular wardrobes, delicate majlis furniture, and high-value appliances with customized floor and wall protection to ensure zero scratches during transit.",
      ],
      ar: [
        "يعتبر حي الملقا من أرقى وأنشط أحياء شمال الرياض، ويتميز بانتشار الفلل الحديثة، المجمعات السكنية الفاخرة، والشقق المودرن ذات التشطيبات العالية.",
        "توفر شركتنا دينا مقفلة مجهزة خصيصاً لحي الملقا مع نجارين محترفين لفك وتركيب أثاث غرف النوم الإيطالية وأثاث ايكيا، مع توفير مواد تغليف فقاعية لحماية الأرضيات والرخام والباركيه من أي خدش.",
      ],
    },
    keyRoads: [
      "King Salman Road (طريق الملك سلمان)",
      "Anas Ibn Malik Street (طريق أنس بن مالك)",
      "Prince Turki Al Awwal (طريق الأمير تركي الأول)",
      "Northern Ring Road (الطريق الدائري الشمالي)",
    ],
    housingType: {
      en: "Luxury detached villas, duplexes & premium gated residential complexes",
      ar: "فلل مستقلة فاخرة، دبلكسات، وشقق سكنية ومجمعات كمباوند راقية",
    },
    logisticsNotes: {
      en: "Wide paved access streets, though some gated compounds require prior security clearance. Hydraulic elevators arranged for upper penthouse floors.",
      ar: "شوارع الحي فسيحة وتسمح بدخول الدينا بسهولة، مع وجود تصاريح دخول للمجمعات السكنية المغلقة وخدمة ونش رفع للأدوار العليا.",
    },
    startingPrice: "350 - 850 SAR",
    typicalDuration: "3 - 5 Hours",
    sampleJob: {
      title: {
        en: "4-Bedroom Villa Relocation within Al Malqa",
        ar: "نقل أثاث فيلا 4 غرف نوم داخل حي الملقا",
      },
      details: {
        en: "2 Large Dyna trucks, 5 crew members, dismantling of master bedroom and Italian dining room, 3-layer bubble packaging, and reassembly in 5 hours.",
        ar: "تمت الاستعانة بشاحنتين دينا مقفلة مع 5 فنيين، فك غرفة نوم رئيسية وسفرة طعام إيطالية، تغليف كامل للمفروشات والرخام، وإعادة تركيبها خلال 5 ساعات.",
      },
      price: "1,200 SAR",
    },
    faqs: [
      {
        q: {
          en: "How quickly can a moving Dyna arrive in Al Malqa?",
          ar: "كم يستغرق وصول دينا نقل العفش إلى حي الملقا؟",
        },
        a: {
          en: "Because our trucks are regularly positioned along Anas Ibn Malik and King Salman Roads, our average arrival time in Al Malqa is 20 to 25 minutes.",
          ar: "نظراً لتمركز سياراتنا باستمرار على محور طريق أنس بن مالك وطريق الملك سلمان، نصل إلى موقعك في حي الملقا خلال 20 إلى 25 دقيقة فقط.",
        },
      },
      {
        q: {
          en: "Do your carpenters assemble modern and IKEA bedrooms in Al Malqa?",
          ar: "هل يتوفر نجارون متخصصون في أثاث ايكيا والغرف التركية بالملقا؟",
        },
        a: {
          en: "Yes, our carpenters specialize in modern flat-pack and custom wood furniture including IKEA wardrobes, sliding door closets, and fitted kitchens.",
          ar: "نعم، طاقمنا يضم نجارين ماهرين في فك وتركيب غرف نوم ايكيا، الدواليب السحاب، والمطابخ التفصيل، مع وزن الأبواب والأدراج بدقة.",
        },
      },
      {
        q: {
          en: "Do you handle security gate permits for gated compounds in Al Malqa?",
          ar: "هل تتولون إجراءات الدخول للمجمعات السكنية المغلقة في الملقا؟",
        },
        a: {
          en: "Yes, our drivers and crew carry verified Iqamas and company credentials. We provide truck plate numbers in advance to your compound security office to ensure seamless entry.",
          ar: "نعم، يحمل طاقمنا إقامات نظامية وتصاريح رسمية، ونزود إدارة أمن الكمباوند أو المجمع السكني بأرقام لوحات الشاحنات مسبقاً لتسهيل الدخول دون أي تأخير.",
        },
      },
      {
        q: {
          en: "Can you hoist large furniture to upper penthouse floors in Al Malqa?",
          ar: "هل يمكنكم رفع الأثاث الكبير للشقق العلوية والروف في الملقا؟",
        },
        a: {
          en: "Yes. For penthouses and duplex villas with narrow interior stairwells, we can deploy an exterior hydraulic furniture hoist (winch) capable of lifting bulky sofas and mattresses safely up to the 7th floor.",
          ar: "نعم، نوفر خدمة ونش رفع هيدروليكي خارجي لرفع المجالس والكنب والقطع الكبيرة للشقق العلوية والروف في حال ضيق المصعد الداخلي أو السلالم.",
        },
      },
    ],
  },
  "al-yasmin": {
    slug: "al-yasmin",
    name: { en: "Al Yasmin District", ar: "حي الياسمين" },
    arabicName: "الياسمين",
    zone: { en: "North Riyadh", ar: "شمال الرياض" },
    metaTitle: {
      en: "Movers in Al Yasmin Riyadh | Reliable Furniture Moving",
      ar: "نقل عفش حي الياسمين بالرياض | دينا نقل اثاث مع التغليف والتركيب",
    },
    metaDescription: {
      en: "Professional movers and packers in Al Yasmin, North Riyadh. Villa moving, apartment shifting, skilled carpenters, and closed Dyna trucks. Call 0530328860.",
      ar: "أفضل شركة نقل عفش بحي الياسمين بالرياض. سيارات دينا مجهزة، نجارين فك وتركيب، تغليف فقاعي وكرتون، خدمة 24 ساعة. اتصل الآن 0530328860.",
    },
    heroSubtitle: {
      en: "Complete house and apartment moving solutions along Abu Bakr Al Siddiq Road and King Abdulaziz Road with guaranteed damage-free furniture transit.",
      ar: "خدمات نقل منزلية وشقق متكاملة على طريق أبي بكر الصديق وطريق الملك عبد العزيز، مع حماية أكيدة وضمان سلامة الأثاث.",
    },
    overview: {
      en: [
        "Al Yasmin is a rapidly expanding family-centric district in North Riyadh, housing modern residential apartments, villas, and newly completed properties.",
        "Our moving service in Al Yasmin is tailored for families upgrading their homes or shifting between apartments, providing clean closed Dyna trucks and master carpenters.",
      ],
      ar: [
        "يعد حي الياسمين من أكثر أحياء شمال الرياض جذباً للعائلات، بفضل تنوع مبانيه بين الفلل الحديثة والشقق السكنية الجديدة ذات التصاميم الراقية.",
        "نوفر لعملائنا في حي الياسمين حلول نقل مريحة تبدأ من توريد الكراتين ومواد التغليف، وتفكيك غرف النوم والمطابخ، ونقلها بشاحنات مقفلة تحمي العفش من الغبار وأشعة الشمس.",
      ],
    },
    keyRoads: [
      "Abu Bakr As-Siddiq Road (طريق أبي بكر الصديق)",
      "King Abdulaziz Road (طريق الملك عبد العزيز)",
      "Al-Thumama Road (طريق الثمامة / التخصصي)",
      "Anas Ibn Malik Street (طريق أنس بن مالك)",
    ],
    housingType: {
      en: "Modern family villas, residential apartment buildings, and new developments",
      ar: "فلل عائلية حديثة، عمائر شقق تمليك وإيجار راقية",
    },
    logisticsNotes: {
      en: "Easy truck parking and straightforward street layout. Building elevators are common for 2nd and 3rd floor apartments.",
      ar: "شوارع واسعة ومواقف ميسرة لسيارات الدينا. أغلب عمائر الشقق مزودة بمصاعد حديثة مما يسرع عملية النقل.",
    },
    startingPrice: "350 - 750 SAR",
    typicalDuration: "3 - 4.5 Hours",
    sampleJob: {
      title: {
        en: "3-Bedroom Apartment Move to Al Yasmin",
        ar: "نقل شقة 3 غرف وصالة إلى حي الياسمين",
      },
      details: {
        en: "1 Jumbo Dyna, 4 movers, bedroom assembly, salon packing, and kitchen stove/fridge placement.",
        ar: "دينا جامبو كبيرة مع 4 عمال، فك وتركيب غرفتي نوم ومجلس، تغليف الأجهزة الكهربائية، وإنجاز النقل في 4 ساعات.",
      },
      price: "650 SAR",
    },
    faqs: [
      {
        q: {
          en: "How much does it cost to move a 3-bedroom apartment in Al Yasmin?",
          ar: "كم تكلفة نقل عفش شقة 3 غرف في حي الياسمين؟",
        },
        a: {
          en: "A standard 3-bedroom apartment move in Al Yasmin typically ranges between 600 and 850 SAR, including dismantle, assembly, and protective wrapping.",
          ar: "تتراوح تكلفة نقل شقة 3 غرف نوم وصالة في حي الياسمين عادة بين 600 و850 ريال شاملة الفك والتركيب والتغليف الفقاعي.",
        },
      },
      {
        q: {
          en: "Can you modify and reinstall fitted kitchens in Al Yasmin apartments?",
          ar: "هل تقومون بتعديل وقص المطابخ لتناسب شقق حي الياسمين الجديدة؟",
        },
        a: {
          en: "Yes, our carpenters carry precision cutting saws to adjust kitchen cabinets, reinstall granite or marble countertops, and reconnect the sink plumbing.",
          ar: "نعم، يتوفر لدينا نجارون فنيون لقص وتعديل مقاسات دواليب المطابخ ورخام السطح لتلائم أبعاد المطبخ الجديد في حي الياسمين وتوصيل السباكة بأمان.",
        },
      },
      {
        q: {
          en: "How do you protect building elevator cabins during moving in Al Yasmin?",
          ar: "كيف تحافظون على مصاعد عمائر الياسمين من الخدوش أثناء نقل الأثاث؟",
        },
        a: {
          en: "We line elevator interior walls with heavy padded blankets and cardboard runners to ensure mirrors and stainless-steel panels remain scratch-free throughout loading.",
          ar: "نقوم بتبطين جدران المصعد الداخلية بالبطانيات القماشية المخصصة لمنع أي تجريح للمرايا أو الألواح المعدنية وضمان نظافة وسلامة المصعد تماماً.",
        },
      },
      {
        q: {
          en: "Do you offer evening moving slots to avoid heat along King Abdulaziz Road?",
          ar: "هل توفرون مواعيد نقل مسائية لتفادي حرارة النهار وزحمة طريق الملك عبد العزيز؟",
        },
        a: {
          en: "Yes, we run regular evening and night shifts (from 07:30 PM to midnight) which many Al Yasmin residents prefer for cooler loading conditions and quiet parking.",
          ar: "نعم، نقدم فترات نقل مسائية تبدأ بعد صلاة العشاء، وهي خيار مفضل للكثير من عائلات الياسمين لتفادي حرارة الشمس وسهولة حركة السير.",
        },
      },
    ],
  },
  "hittin": {
    slug: "hittin",
    name: { en: "Hittin District", ar: "حي حطين" },
    arabicName: "حطين",
    zone: { en: "North-West Riyadh", ar: "شمال غرب الرياض" },
    metaTitle: {
      en: "Movers in Hittin Riyadh | Luxury Villa & House Relocation",
      ar: "نقل عفش حي حطين بالرياض | نقل اثاث فلل وقصور فاخرة",
    },
    metaDescription: {
      en: "Premier movers and packers in Hittin, Riyadh. Specialized in luxury villas, diplomatic residences, fragile crystal chandeliers, and master carpentry. Call 0530328860.",
      ar: "أفضل شركة نقل عفش بحي حطين شمال الرياض. متخصصون في نقل أثاث الفلل والقصور، فك وتركيب غرف النوم، وتغليف التحف والرخام. اتصل الآن 0530328860.",
    },
    heroSubtitle: {
      en: "White-glove moving services near Riyadh Boulevard and Northern Ring Road for upscale villas and diplomatic family residences.",
      ar: "خدمة نقل عفش VIP فاخرة بالقرب من بوليفارد الرياض والدائري الشمالي للفلل والقصور والمنازل الراقية.",
    },
    overview: {
      en: [
        "Hittin is synonymous with high-end luxury living in Riyadh, hosting extensive villa compounds and architectural marvels near Riyadh Boulevard.",
        "Moving in Hittin demands heightened delicacy, premium multi-layer foam packing, and careful carpentry handling for Italian furnishings, chandeliers, and custom marble tables.",
      ],
      ar: [
        "يتميز حي حطين بمكانته الراقية واحتوائه على أفخم الفلل والقصور والكمباوندات في الرياض بالقرب من منطقة البوليفارد.",
        "يتطلب نقل العفش في حي حطين عناية خاصة وخبرة في التعامل مع الأثاث الكلاسيكي والمودرن المستورد، الرخام، والنجف الكريستالي، وهو ما يوفره فريقنا المتخصص.",
      ],
    },
    keyRoads: [
      "Northern Ring Road (الطريق الدائري الشمالي)",
      "Prince Turki Al Awwal (طريق الأمير تركي الأول)",
      "King Khalid Road (طريق الملك خالد)",
    ],
    housingType: {
      en: "Extensive luxury villas, private palaces, and gated upscale compounds",
      ar: "فلل فاخرة واسعة، قصور، ومجمعات سكنية مغلقة",
    },
    logisticsNotes: {
      en: "Strict gate security in private compounds. Padded trucks and floor surface protection mats deployed as standard.",
      ar: "تتطلب بعض المجمعات السكنية تنسيقاً مسبقاً. نستخدم بطانات حماية للأرضيات والرخام لمنع أي علامات أو خدوش.",
    },
    startingPrice: "500 - 1,800+ SAR",
    typicalDuration: "4 - 7 Hours",
    sampleJob: {
      title: {
        en: "Full Villa Move in Hittin (Luxury Setup)",
        ar: "نقل أثاث فيلا متكاملة بحي حطين",
      },
      details: {
        en: "3 Dyna trips, 7 carpenters and movers, full bubble and carton wrapping for 5 bedrooms and salon, completed damage-free.",
        ar: "3 شاحنات دينا مقفلة مع 7 فنيين ومشرف موقع، تغليف 5 غرف نوم ومجلس وصوالين، نقل كامل بدون أي خدش.",
      },
      price: "1,850 SAR",
    },
    faqs: [
      {
        q: {
          en: "Do you protect chandeliers and marble tables during moving in Hittin?",
          ar: "هل توفرون حماية خاصة للنجف والرخام والتحف في حي حطين؟",
        },
        a: {
          en: "Yes, our luxury relocation protocol includes custom carton framing, multi-layer bubble wrap, and shock-absorbent blankets for chandeliers and marble.",
          ar: "نعم، نعتمد بروتوكول حماية متقدم يشمل تغليف النجف والتحف والأسطح الرخامية بصناديق مخصصة وفقاعات هوائية سميكة لضمان سلامتها 100%.",
        },
      },
      {
        q: {
          en: "How do you navigate peak Boulevard season traffic around Hittin?",
          ar: "كيف تتعاملون مع مواسم زحمة البوليفارد ومحيط حي حطين؟",
        },
        a: {
          en: "Our dispatch managers coordinate moves via Prince Turki Al Awwal and King Khalid Road during morning off-peak hours (09:00 AM to 02:00 PM), bypassing event congestion.",
          ar: "نقوم بجدولة النقل عبر مسارات موازية على طريق الملك خالد والأمير تركي الأول في ساعات الهدوء الصباحية لتفادي أي اختناقات مرورية في مواسم الفعاليات.",
        },
      },
      {
        q: {
          en: "Do your movers use floor protection runners on natural marble and parquet in Hittin villas?",
          ar: "هل تفرشون حماية للأرضيات الرخامية والباركيه في فلل حطين؟",
        },
        a: {
          en: "Yes, we lay non-slip padded carpet runners across entrances, corridors, and staircases before carrying heavy bedroom units or majlis frames.",
          ar: "نعم، نقوم بفرش ممرات مطاطية وكرتونية عازلة على كافة المداخل والممرات والسلالم لمنع ملامسة الأقدام أو الأثاث للرخام الطبيعي أو الباركيه.",
        },
      },
      {
        q: {
          en: "Can you provide female packing coordinators for private villa quarters in Hittin?",
          ar: "هل يمكن توفير خصوصية تامة لترتيب غرف الملابس الخاصة في فلل حطين؟",
        },
        a: {
          en: "Yes, we respect the utmost privacy. We provide pre-delivered wardrobe boxes so homeowners can pack their private garments, while our crew handles heavy dismantling afterwards.",
          ar: "نعم، نوفر كراتين ملابس مسبقة الدفع تسمح لأهل المنزل بتعبئة مقتنياتهم الخاصة بأنفسهم، ولا يدخل فريق العمل إلا للغرف المفرغة والمجهزة للفك والنقل.",
        },
      },
    ],
  },
  "al-narjis": {
    slug: "al-narjis",
    name: { en: "Al Narjis District", ar: "حي النرجس" },
    arabicName: "النرجس",
    zone: { en: "North Riyadh", ar: "شمال الرياض" },
    metaTitle: {
      en: "Movers in Al Narjis Riyadh | Fast Dyna Moving Trucks",
      ar: "نقل عفش حي النرجس بالرياض | دينا نقل اثاث فك وتركيب وتغليف",
    },
    metaDescription: {
      en: "Reliable moving company in Al Narjis, North Riyadh. Fast Dyna dispatch along Othman Bin Affan and King Salman Roads. 24/7 service. Call 0530328860.",
      ar: "شركة نقل عفش متخصصة بحي النرجس شمال الرياض. سيارات دينا مقفلة، فك وتركيب غرف نوم ومطابخ، تغليف متكامل. اتصل الآن 0530328860.",
    },
    heroSubtitle: {
      en: "Immediate moving dispatch across all Al Narjis squares and sectors (Kilo 1 to Kilo 7) with modern closed Dyna vehicles.",
      ar: "تحرك فوري لسيارات النقل في كافة مربعات ومخططات حي النرجس (من الكيلو الأول حتى الكيلو السابع) بسيارات دينا مقفلة.",
    },
    overview: {
      en: [
        "Al Narjis is one of Riyadh's fastest developing northern neighborhoods, witnessing thousands of family relocations into newly built villas and modern apartments.",
        "We maintain daily moving routes across Al Narjis, offering quick scheduling, precise carpentry, and protective packaging tailored for new homes.",
      ],
      ar: [
        "يشهد حي النرجس حركة إعمار وانتقال سكني غير مسبوقة شمال الرياض، حيث تنتقل مئات العائلات أسبوعياً إلى الفلل الجديدة والشقق الحديثة.",
        "نخصص فرق عمل يومية في حي النرجس لتلبية طلبات النقل السريع، مع نجارين متخصصين في تركيب غرف النوم الجديدة والتأكد من تثبيت الستائر والمكيفات.",
      ],
    },
    keyRoads: [
      "Othman Ibn Affan Road (طريق عثمان بن عفان)",
      "Abu Bakr As-Siddiq Road (طريق أبي بكر الصديق)",
      "King Salman Road (طريق الملك سلمان)",
    ],
    housingType: {
      en: "New modern villas, duplex homes, townhouses, and new apartment buildings",
      ar: "مخططات سكنية جديدة، فلل حديثة، دوبلكسات، وشقق عائلية",
    },
    logisticsNotes: {
      en: "Wide new roads with excellent Dyna access. Crew handles elevation challenges for 3-story villas efficiently.",
      ar: "شوارع الحي واسعة جداً وممهدة وتسمح بركن وتحميل الشاحنات بأريحية تامة أمام المنازل.",
    },
    startingPrice: "350 - 800 SAR",
    typicalDuration: "3 - 5 Hours",
    sampleJob: {
      title: {
        en: "Duplex Villa Moving in Al Narjis Sector 2",
        ar: "نقل أثاث فيلا دوبلكس بحي النرجس المربع الثاني",
      },
      details: {
        en: "2 Closed Dyna trucks, 5 movers, 3 bedroom sets dismantling, complete salon bubble wrapping, set up in new home in 5 hours.",
        ar: "2 دينا مقفلة، 5 عمال، فك وتركيب 3 غرف نوم وتغليف كنب الصالة والمطبخ مع إعادة ترتيبها بالكامل خلال 5 ساعات.",
      },
      price: "1,100 SAR",
    },
    faqs: [
      {
        q: {
          en: "Do you operate in the northern extension of Al Narjis (North of King Salman)?",
          ar: "هل تغطون مربعات النرجس شمال طريق الملك سلمان؟",
        },
        a: {
          en: "Yes, we cover all sectors of Al Narjis, including south and north of King Salman Road up to the airport axis.",
          ar: "نعم، نغطي حي النرجس بالكامل جنوب وشمال طريق الملك سلمان وكافة الكيلوات والمربعات الجديدة.",
        },
      },
      {
        q: {
          en: "Do you install TV wall mounts and curtains in new Al Narjis villas?",
          ar: "هل تقومون بتركيب شاشات التلفزيون والستائر بالفلل الجديدة في النرجس؟",
        },
        a: {
          en: "Yes, our technicians carry laser alignment levels and heavy-duty wall anchors to mount smart TVs, sheer curtains, and vanity mirrors securely.",
          ar: "نعم، يمتلك فنيونا أجهزة ميزان ليزر ودريلات مخصصة لتثبيت الشاشات الجدارية والستائر واللوحات بدقة متناهية دون تشويه دهانات الجدران.",
        },
      },
      {
        q: {
          en: "How do you handle moving in unpaved or developing streets in Al Narjis?",
          ar: "كيف تتعاملون مع الشوارع قيد السفلتة في بعض مربعات النرجس؟",
        },
        a: {
          en: "Our closed Dyna trucks feature reinforced suspension and sealed cargo boxes, preventing desert sand and dust from reaching your mattresses and upholstery.",
          ar: "تتميز شاحناتنا بأنها مغلقة بإحكام ومزودة بمطاط عازل يمنع تسرب أي ذرات رمل أو غبار ناتج عن أعمال البناء المحيطة إلى أثاثك المنقول.",
        },
      },
      {
        q: {
          en: "Can I book a move in Al Narjis on the same day?",
          ar: "هل يمكنني حجز دينا ونقل العفش في نفس اليوم بحي النرجس؟",
        },
        a: {
          en: "Yes, we keep emergency Dyna trucks stationed along Othman Bin Affan Road ready for same-day dispatch within 20 to 30 minutes of your call.",
          ar: "نعم، لدينا شاحنات متأهبة يومياً على محور طريق عثمان بن عفان لتنفيذ طلبات النقل الفورية في نفس اليوم خلال نصف ساعة من اتصالك.",
        },
      },
    ],
  },
  "al-sahafa": {
    slug: "al-sahafa",
    name: { en: "Al Sahafa District", ar: "حي الصحافة" },
    arabicName: "الصحافة",
    zone: { en: "North Riyadh", ar: "شمال الرياض" },
    metaTitle: {
      en: "Movers in Al Sahafa Riyadh | Expert Furniture Relocation",
      ar: "نقل عفش حي الصحافة بالرياض | دينا نقل اثاث فك وتركيب",
    },
    metaDescription: {
      en: "Experienced furniture movers and carpenters in Al Sahafa, Riyadh. Apartment and villa relocation along King Fahd and Olaya Streets. Call 0530328860.",
      ar: "شركة نقل عفش متميزة بحي الصحافة شمال الرياض. فك وتركيب غرف نوم، دينا مقفلة، تغليف أصلي، عمالة مدربة. اتصل الآن 0530328860.",
    },
    heroSubtitle: {
      en: "Fast and reliable moving service centered between King Fahd Road and Al Olaya Street with 15-minute dispatch in Al Sahafa.",
      ar: "خدمة نقل سريعة وموثوقة متمركزة بين طريق الملك فهد وطريق العليا مع وصول سريع خلال 15 دقيقة في حي الصحافة.",
    },
    overview: {
      en: [
        "Al Sahafa is an established, high-density residential and commercial district in North Riyadh with a rich blend of apartment complexes and private villas.",
        "Our crews are deeply familiar with Al Sahafa's layout, providing rapid elevator moves, staircase maneuvering, and same-day moving solutions.",
      ],
      ar: [
        "يعد حي الصحافة من الأحياء السكنية الحيوية والعريقة في شمال الرياض، ويتميز بموقعه الاستراتيجي وقربه من الطرق الرئيسية ومراكز الأعمال.",
        "يمتلك فريقنا خبرة طويلة في التعامل مع عماير وشقق حي الصحافة، وتوفير حلول نقل سريعة في نفس اليوم تشمل الفك والتركيب والتغليف.",
      ],
    },
    keyRoads: [
      "King Fahd Road (طريق الملك فهد)",
      "Al Olaya Street (طريق العليا)",
      "Anas Ibn Malik Street (طريق أنس بن مالك)",
      "Northern Ring Road (الطريق الدائري الشمالي)",
    ],
    housingType: {
      en: "Established villas, apartment towers, and family residential buildings",
      ar: "فلل سكنية عائلية، عمائر شقق سكنية متعددة الأدوار",
    },
    logisticsNotes: {
      en: "Busy main thoroughfares; moves are optimized during off-peak hours for smooth parking and rapid transit.",
      ar: "حركة مرورية نشطة في الشوارع التجارية؛ ننظم أوقات التحميل في أوقات مرنة لتسهيل وقوف الدينا وتحميل الأثاث بسرعة.",
    },
    startingPrice: "300 - 700 SAR",
    typicalDuration: "2.5 - 4.5 Hours",
    sampleJob: {
      title: {
        en: "Apartment Relocation on Al Olaya Street (Al Sahafa)",
        ar: "نقل شقة سكنية على شارع العليا بحي الصحافة",
      },
      details: {
        en: "1 Large Dyna, 3 movers, elevator transport from 3rd floor, bedroom reassembly, completed in 3 hours.",
        ar: "دينا كبيرة مقفلة، 3 عمال، نقل عبر المصعد من الدور الثالث، فك وتركيب غرفة نوم ومجلس، وإنجاز المهمة في 3 ساعات.",
      },
      price: "550 SAR",
    },
    faqs: [
      {
        q: {
          en: "Can you move apartments on high floors without an elevator in Al Sahafa?",
          ar: "هل تنقلون الأثاث من الأدوار المرتفعة في حال عدم وجود مصعد؟",
        },
        a: {
          en: "Yes, our team is equipped with heavy-duty lifting straps and extra loaders, or we can deploy an exterior hydraulic furniture lift when needed.",
          ar: "نعم، عمالتنا مدربة على التحميل اليدوي المحترف باستخدام أحزمة الحمل، أو توفير ونش رفع خارجي للأدوار المرتفعة لضمان سلامة الأثاث.",
        },
      },
      {
        q: {
          en: "How do you navigate heavy traffic along King Fahd Road near Al Sahafa?",
          ar: "كيف تتفادون زحمة طريق الملك فهد في أوقات الذروة بحي الصحافة؟",
        },
        a: {
          en: "We utilize interior residential service lanes such as Al Olaya Street and Prince Faisal Bin Bandar corridors, scheduling transit between 09:30 AM and 02:30 PM to bypass highway bottlenecks.",
          ar: "نعتمد على الشوارع الداخلية الموازية مثل شارع العليا ومحور الأمير فيصل بن بندر ونجدول فترات التحميل خارج ساعات الذروة الصباحية والمسائية.",
        },
      },
      {
        q: {
          en: "Do you dismantle and remount split air conditioners in Al Sahafa homes?",
          ar: "هل تقومون بفك وتركيب مكيفات السبليت في منازل حي الصحافة؟",
        },
        a: {
          en: "Yes, certified HVAC technicians accompany our moving trucks to safely preserve freon gas, unmount outdoor condensers, and remount and test cooling at the new address.",
          ar: "نعم، يرافق الفريق فني تكييف معتمد لحبس غاز الفريون وفك الوحدات الداخلية والخارجية وإعادة تركيبها وتشغيلها بكفاءة في موقعك الجديد.",
        },
      },
      {
        q: {
          en: "What is the average cost to move a 2-bedroom flat in Al Sahafa?",
          ar: "ما هو متوسط سعر نقل شقة غرفتين وصالة بحي الصحافة؟",
        },
        a: {
          en: "A standard 2-bedroom flat in Al Sahafa costs between 450 and 650 SAR, covering a closed 4.5m Dyna, 3 loaders, master carpenter, and packaging.",
          ar: "يتراوح سعر نقل شقة غرفتين وصالة في حي الصحافة عادة بين 450 و650 ريال شاملة الدينا المقفلة و3 عمال وفني فك وتركيب وتغليف الأثاث.",
        },
      },
    ],
  },
  "al-olaya": {
    slug: "al-olaya",
    name: { en: "Al Olaya District", ar: "حي العليا" },
    arabicName: "العليا",
    zone: { en: "Central Riyadh", ar: "وسط الرياض" },
    metaTitle: {
      en: "Movers in Al Olaya Riyadh | Apartments & Corporate Moving",
      ar: "نقل عفش حي العليا بالرياض | نقل اثاث ومكاتب وشركات",
    },
    metaDescription: {
      en: "Premier moving service in Al Olaya, Riyadh. Residential apartment moving and corporate office relocation along King Fahd and Olaya Towers. Call 0530328860.",
      ar: "شركة نقل عفش ومكاتب بحي العليا بالرياض. نقل شقق وأبراج سكنية ومقرات شركات، فك وتركيب احترافي، دينا مقفلة وسريعة. اتصل الآن 0530328860.",
    },
    heroSubtitle: {
      en: "Specialized high-rise apartment and corporate office relocation along King Fahd Road, Makkah Road, and Tahlia Street.",
      ar: "متخصصون في نقل الشقق بالأبراج السكنية والمقرات الإدارية والشركات على طريق الملك فهد وطريق العليا وشارع التحلية.",
    },
    overview: {
      en: [
        "Al Olaya is the bustling commercial and cosmopolitan heart of Riyadh, home to prominent high-rises, modern serviced apartments, and corporate offices.",
        "Relocating in Al Olaya requires strict adherence to building management schedules, service elevator booking, and compact loading techniques.",
      ],
      ar: [
        "يمثل حي العليا المركز التجاري والحيوي الأبرز في العاصمة الرياض، ويضم أبراجاً سكنية شاهقة وشققاً فندقية ومقرات للشركات والمؤسسات.",
        "يتطلب النقل في حي العليا التنسيق مع إدارات المباني واستخدام مصاعد الخدمات والالتزام بمواعيد التحميل، وهو ما يتقنه فريقنا بدقة متناهية.",
      ],
    },
    keyRoads: [
      "King Fahd Road (طريق الملك فهد)",
      "Al Olaya Street (شارع العليا العام)",
      "Prince Muhammad Bin Abdulaziz / Tahlia (شارع التحلية)",
      "Makkah Al Mukarramah Road (طريق مكة المكرمة / خريص)",
    ],
    housingType: {
      en: "High-rise apartments, luxury residential suites, and commercial offices",
      ar: "أبراج شقق سكنية، شقق فندقية فاخرة، ومكاتب وشركات تجارية",
    },
    logisticsNotes: {
      en: "Underground parking height clearances observed. Service elevator permits coordinated prior to moving day.",
      ar: "مراعاة ارتفاعات المداخل ومواقف القبو للدينا، والتنسيق المسبق مع أمن الأبراج لحجز مصاعد الخدمات.",
    },
    startingPrice: "400 - 950 SAR",
    typicalDuration: "3 - 5 Hours",
    sampleJob: {
      title: {
        en: "Corporate Office Move on King Fahd Road (Al Olaya)",
        ar: "نقل مكتب شركة تجارية على طريق الملك فهد بحي العليا",
      },
      details: {
        en: "2 Dyna trucks, 6 crew, IT workstation dismantling, file archives packed in numbered crates, completed over the weekend.",
        ar: "2 دينا مقفلة، 6 فنيين، فك 12 محطة عمل مكتبية، تغليف السيرفرات والأجهزة، وترقيم كراتين الملفات، ونقلها خلال عطلة نهاية الأسبوع.",
      },
      price: "1,400 SAR",
    },
    faqs: [
      {
        q: {
          en: "Do you coordinate with building security and service elevators in Al Olaya towers?",
          ar: "هل تقومون بالتنسيق مع أمن الأبراج واستخدام مصاعد الخدمات في العليا؟",
        },
        a: {
          en: "Yes, our team follows building management regulations, provides necessary vehicle information, and uses protective padding in service elevators.",
          ar: "نعم، نلتزم بتعليمات إدارات الأبراج ونقدم بيانات الشاحنات وفريق العمل ونضع حمايات مبطنة داخل مصاعد الخدمات لمنع أي تلفيات.",
        },
      },
      {
        q: {
          en: "Can you perform office moves outside normal business hours in Al Olaya?",
          ar: "هل تنفذون نقل مقرات الشركات والمكاتب خارج أوقات الدوام الرسمي في العليا؟",
        },
        a: {
          en: "Yes, we specialize in after-hours and weekend office relocation (Friday and Saturday) so your company experiences zero operational downtime on Sunday morning.",
          ar: "نعم، ننفذ النقل المكتبي خلال عطلة نهاية الأسبوع أو الفترات الليلية لتفادي أي تعطيل لأعمال الموظفين واستئناف الدوام صباح الأحد بكامل الجاهزية.",
        },
      },
      {
        q: {
          en: "How do your trucks fit into underground basement parking in Al Olaya?",
          ar: "كيف تدخل شاحناتكم مواقف القبو ذات الارتفاعات المحددة في أبراج العليا؟",
        },
        a: {
          en: "For underground basements with low clearance (under 2.4m), we utilize specialized low-profile transport vehicles or stage heavy dollies from dedicated ground loading bays.",
          ar: "للمواقف ذات الارتفاعات المنخفضة، نستخدم سيارات وانيت ودينا ذات ارتفاع مناسب أو نعتمد على التحميل المباشر من مسارات الشحن المخصصة بالأرضي.",
        },
      },
      {
        q: {
          en: "Do you pack and transport sensitive IT servers and desktop workstations in Al Olaya?",
          ar: "هل توفرون تغليفاً آمناً للسيرفرات وشاشات الكمبيوتر والملفات السرية؟",
        },
        a: {
          en: "Yes, IT equipment is packed with anti-static bubble wrap and foam edge guards, transported in sealed padded containers, and numbered according to desk allocation.",
          ar: "نعم، نستخدم تغليفاً مضاداً للشحنات الكهربائية وبابلز سميك لحماية أجهزة الكمبيوتر والسيرفرات، مع ترقيم كراتين الأرشيف لضمان سهولة الفرز.",
        },
      },
    ],
  },
  "al-rawdah": {
    slug: "al-rawdah",
    name: { en: "Al Rawdah District", ar: "حي الروضة" },
    arabicName: "الروضة",
    zone: { en: "East Riyadh", ar: "شرق الرياض" },
    metaTitle: {
      en: "Movers in Al Rawdah Riyadh | Reliable Family Moving",
      ar: "نقل عفش حي الروضة بالرياض | دينا نقل اثاث مع الفك والتركيب",
    },
    metaDescription: {
      en: "Trusted moving company in Al Rawdah, East Riyadh. Full villa and apartment moving along Khurais Road and Eastern Ring. 24/7 service. Call 0530328860.",
      ar: "أفضل شركة نقل اثاث بحي الروضة شرق الرياض. فك وتركيب غرف نوم ومجالس، دينا مقفلة، تغليف كرتوني وحراري. اتصل الآن 0530328860.",
    },
    heroSubtitle: {
      en: "Family house shifting experts stationed near Khurais Road and Hassan Bin Thabit Street with fast, affordable service across Al Rawdah.",
      ar: "خبراء نقل المنازل والفلل العائلية بالقرب من طريق خريص وشارع حسان بن ثابت، بخدمة سريعة وأسعار تنافسية في حي الروضة.",
    },
    overview: {
      en: [
        "Al Rawdah is one of East Riyadh's most established residential communities, featuring spacious family homes, duplexes, and multi-generational villas.",
        "We handle large family moves in Al Rawdah with complete packing, majlis protection, and master carpentry assembly for traditional and contemporary bedrooms.",
      ],
      ar: [
        "يعتبر حي الروضة من أعرق وأكبر الأحياء السكنية في شرق الرياض، ويتميز بمنازله الواسعة ومجالسه الكبيرة التي تحتاج إلى عناية خاصة أثناء النقل.",
        "نقدم لعملاء حي الروضة أسطول دينا مقفلة مع نجارين متخصصين في فك وتركيب غرف النوم الوطنية والأجنبية، والمطابخ، وتغليف المجالس والصوالين.",
      ],
    },
    keyRoads: [
      "Khurais Road (طريق خريص)",
      "Eastern Ring Road (الطريق الدائري الشرقي)",
      "Hassan Ibn Thabit Street (شارع حسان بن ثابت)",
      "Imam Al Shafi'i Street (شارع الإمام الشافعي)",
    ],
    housingType: {
      en: "Traditional and modern villas, duplex homes, and multi-apartment residences",
      ar: "فلل عائلية واسعة، دبلكسات، وأدوار سكنية مستقلة",
    },
    logisticsNotes: {
      en: "Quiet residential interior streets with ample parking for large Dyna trucks directly outside villa main gates.",
      ar: "شوارع سكنية هادئة ومريحة تسمح بوقوف شاحنات الدينا مباشرة أمام البوابات الرئيسية للفلل لسهولة التحميل.",
    },
    startingPrice: "300 - 750 SAR",
    typicalDuration: "3 - 5 Hours",
    sampleJob: {
      title: {
        en: "Family Villa Shifting in Al Rawdah",
        ar: "نقل أثاث فيلا عائلية بحي الروضة",
      },
      details: {
        en: "2 Dyna trucks, 5 movers, majlis packing, 4 bedroom sets dismantling, kitchen cabinets moved and re-hung in 5 hours.",
        ar: "2 دينا مقفلة، 5 عمال ونجار، تغليف مجلسين كبيرين، فك وتركيب 4 غرف نوم ودواليب مطبخ، وإنجاز المهمة في 5 ساعات.",
      },
      price: "1,150 SAR",
    },
    faqs: [
      {
        q: {
          en: "Do you provide moving boxes and packing supplies in Al Rawdah?",
          ar: "هل توفرون كراتين ومواد تغليف للعملاء في حي الروضة؟",
        },
        a: {
          en: "Yes, we can deliver strong 5-ply cartons, bubble wrap rolls, and packing tape to your home in Al Rawdah prior to moving day.",
          ar: "نعم، نقوم بتوصيل كراتين متينة 5 طبقات ورولات تغليف فقاعي ولاصق قبل موعد النقل بيوم أو يومين لمن يرغب في حزم ملابسه وأغراضه الشخصية بنفسه.",
        },
      },
      {
        q: {
          en: "How do you protect extensive Arabic majlis seating during an Al Rawdah move?",
          ar: "كيف تحافظون على أطقم الكنب والمجالس الأرضية العربية في الروضة؟",
        },
        a: {
          en: "Every majlis cushion and wooden frame is wrapped first in breathable tissue or corrugated card, then tightly encased in industrial stretch film to prevent dust settling into luxury fabrics.",
          ar: "يتم تغليف وسائد وقطع المجلس بالكرتون أو البطانات الواقية أولاً، ثم لفها بإحكام ببلاستيك سترتش حراري يمنع تسرب أي غبار أو أتربة لأقمشة الكنب الفاخرة.",
        },
      },
      {
        q: {
          en: "Can a large 6m Dyna truck park easily outside villas in Al Rawdah?",
          ar: "هل يسهل وقوف دينا كبيرة 6 متر أمام الفلل السكنية بحي الروضة؟",
        },
        a: {
          en: "Yes, Al Rawdah is known for wide street widths and setback driveways, allowing our 6-meter Jumbo Dyna trucks to park right at your doorstep without blocking residential traffic.",
          ar: "نعم، تتميز شوارع حي الروضة الداخلية باتساعها ووجود ارتدادات مريحة، مما يسمح بوقوف الدينا الجامبو مباشرة عند باب الفيلا دون إعاقة حركة الجيران.",
        },
      },
      {
        q: {
          en: "How do you navigate heavy traffic along Khurais Road when moving out of Al Rawdah?",
          ar: "كيف تتفادون زحمة طريق خريص والدائري الشرقي أثناء الخروج من الروضة؟",
        },
        a: {
          en: "Our dispatchers guide drivers via Imam Al Shafi'i and Hassan Ibn Thabit routes to bypass bottleneck intersections, aiming for highway transit between 10:00 AM and 01:30 PM.",
          ar: "نعتمد على المخارج السريعة عبر شارع الإمام الشافعي وحسان بن ثابت ونتحرك بالشاحنات بين الساعة 10 صباحاً و 1:30 ظهراً لتفادي أوقات الذروة المزدحمة.",
        },
      },
    ],
  },
  "al-nakheel": {
    slug: "al-nakheel",
    name: { en: "Al Nakheel District", ar: "حي النخيل" },
    arabicName: "النخيل",
    zone: { en: "North-West Riyadh", ar: "شمال غرب الرياض" },
    metaTitle: {
      en: "Movers in Al Nakheel Riyadh | High-End Villa Moving",
      ar: "نقل عفش حي النخيل بالرياض | شركة نقل اثاث فلل راقية",
    },
    metaDescription: {
      en: "Exclusive movers and packers in Al Nakheel, Riyadh. Top-tier villa relocation near King Saud University and Northern Ring. Call 0530328860.",
      ar: "شركة نقل عفش رائدة بحي النخيل شمال غرب الرياض. فك وتركيب غرف نوم، دينا مقفلة، تغليف ممتاز للفلل بالقرب من جامعة الملك سعود. اتصل الآن 0530328860.",
    },
    heroSubtitle: {
      en: "Premium household relocation tailored for high-end properties along Imam Saud Bin Abdulaziz Road and Western Ring Road.",
      ar: "خدمة نقل متميزة مصممة للفلل والمنازل الراقية على طريق الإمام سعود بن عبد العزيز والدائري الشمالي والغربي.",
    },
    overview: {
      en: [
        "Al Nakheel is an esteemed upscale neighborhood in North-West Riyadh near King Saud University, celebrated for its expansive luxury villas and serene environment.",
        "Our professional crew delivers an elevated standard of care, using specialized shock-absorbent packaging, corner guards, and white-glove carpentry.",
      ],
      ar: [
        "يتميز حي النخيل بموقعه الراقي في شمال غرب الرياض بالقرب من جامعة الملك سعود، وبفلله الفخمة وشوارعه الهادئة وتصاميمه المعمارية الحديثة.",
        "نضمن لعملائنا في حي النخيل أعلى درجات الاحترافية في نقل الأثاث الكلاسيكي والمودرن والمطابخ والتحف واللوحات الفنية بأحدث شاحنات الدينا المقفلة.",
      ],
    },
    keyRoads: [
      "Imam Saud Bin Abdulaziz Road (طريق الإمام سعود بن عبد العزيز)",
      "Northern Ring Road (الطريق الدائري الشمالي)",
      "Western Ring Road (الطريق الدائري الغربي)",
      "Prince Turki Al Awwal (طريق الأمير تركي الأول)",
    ],
    housingType: {
      en: "Upscale luxury villas, ambassadorial residences, and modern duplexes",
      ar: "فلل راقية واسعة، قصور، ودبلكسات فخمة",
    },
    logisticsNotes: {
      en: "Wide tranquil streets. Floor protective plastic runners and door jam pads applied prior to loading.",
      ar: "شوارع فسيحة وهادئة. نقوم بفرش ممرات حماية على الأرضيات والأبواب لمنع أي احتكاك أثناء إخراج الأثاث الثقيل.",
    },
    startingPrice: "450 - 1,200+ SAR",
    typicalDuration: "4 - 6 Hours",
    sampleJob: {
      title: {
        en: "Executive Villa Move in Al Nakheel",
        ar: "نقل فيلا راقية بحي النخيل",
      },
      details: {
        en: "2 Jumbo Dyna trucks, 6 movers and master carpenters, complete Italian furniture dismantling, wrapping, and setup in 5.5 hours.",
        ar: "2 دينا جامبو مقفلة، 6 فنيين، فك وتغليف أثاث إيطالي فاخر، تركيب الستائر والمكيفات، وإتمام النقل في 5.5 ساعات.",
      },
      price: "1,500 SAR",
    },
    faqs: [
      {
        q: {
          en: "Do you provide guaranteed compensation against accidental scratches in Al Nakheel?",
          ar: "هل تقدمون ضماناً خطياً ضد الخدش والكسر في حي النخيل؟",
        },
        a: {
          en: "Yes, we provide a 100% safety guarantee. In the rare event of accidental damage, we handle professional repair or full compensation.",
          ar: "نعم، نلتزم بضمان شامل لسلامة كافة قطع الأثاث والمنقولات، ونتحمل المسؤولية الكاملة عن أي خدش أو كسر لا قدر الله.",
        },
      },
      {
        q: {
          en: "How do you protect natural hardwood and imported parquet in Al Nakheel villas?",
          ar: "كيف تحمون أرضيات الباركيه الطبيعي والرخام المستورد في فلل النخيل؟",
        },
        a: {
          en: "Our crew tapes heavy-duty padded floor protection rolls along all walking paths and entry doors before moving a single heavy dresser or bed frame.",
          ar: "نفرش لفائف كرتونية وبطانات مطاطية سميكة على مسارات التحميل بالكامل لمنع أي احتكاك أو علامات للأحذية على خشب الباركيه أو الرخام.",
        },
      },
      {
        q: {
          en: "Can your carpenters handle custom Italian walk-in closets in Al Nakheel?",
          ar: "هل يمتلك نجاروكم خبرة في فك وتركيب غرف الملابس وخزائن الدريسنج روم الإيطالية؟",
        },
        a: {
          en: "Yes, our carpenters are certified in disassembling and re-aligning modular walk-in wardrobes, hidden LED profiles, and soft-closing glass cabinet doors.",
          ar: "نعم، نجارونا مدربون على فك وإعادة تركيب خزائن الملابس المودرن (الدريسنج روم)، مع الحفاظ على التمديدات الداخلية للإنارة وضبط مفصلات الزجاج الهيدروليكية.",
        },
      },
      {
        q: {
          en: "How fast can you arrive at locations near King Saud University in Al Nakheel?",
          ar: "كم يستغرق وصول الدينا للمواقع القريبة من جامعة الملك سعود بحي النخيل؟",
        },
        a: {
          en: "Our trucks stationed near Prince Turki Al Awwal and Western Ring Road can reach any villa in Al Nakheel within 15 to 20 minutes.",
          ar: "بفضل تمركز شاحناتنا بالقرب من محور الأمير تركي الأول والدائري الغربي، نصل إلى أي فيلا في حي النخيل خلال 15 إلى 20 دقيقة فقط.",
        },
      },
    ],
  },
  ...DISTRICTS_BATCH_1,
  ...DISTRICTS_BATCH_2,
  ...DISTRICTS_BATCH_3,
  ...DISTRICTS_BATCH_4,
  ...DISTRICTS_BATCH_5,
  ...DISTRICTS_BATCH_6,
  ...DISTRICTS_BATCH_7,
  ...DISTRICTS_BATCH_8,
  ...DISTRICTS_BATCH_9,
  ...DISTRICTS_BATCH_10,
  ...DISTRICTS_BATCH_11,
  ...DISTRICTS_BATCH_12,
  ...DISTRICTS_BATCH_13,
  ...DISTRICTS_BATCH_14,
  ...DISTRICTS_BATCH_15,
  ...DISTRICTS_BATCH_16,
  ...DISTRICTS_BATCH_17,
  ...DISTRICTS_BATCH_18,
  ...DISTRICTS_BATCH_19,
  ...DISTRICTS_BATCH_20,
};

/**
 * Content quality gate: a district only goes live when `published !== false`
 * AND it has full bilingual overview, sample job, and at least 2 FAQs.
 */
export function isDistrictReady(district: DistrictDetail | undefined): district is DistrictDetail {
  if (!district) return false;
  if (district.published === false) return false;
  return (
    Boolean(district.name?.en && district.name?.ar) &&
    Boolean(district.metaTitle?.en && district.metaTitle?.ar) &&
    Boolean(district.metaDescription?.en && district.metaDescription?.ar) &&
    (district.overview?.en?.length ?? 0) >= 2 &&
    (district.overview?.ar?.length ?? 0) >= 2 &&
    Boolean(district.sampleJob?.details?.en && district.sampleJob?.details?.ar) &&
    (district.faqs?.length ?? 0) >= 2
  );
}

export function getPublishedDistrict(slug: string): DistrictDetail | undefined {
  const d = DISTRICTS_DATA[slug];
  return isDistrictReady(d) ? d : undefined;
}

export function getPublishedDistricts(): DistrictDetail[] {
  return Object.values(DISTRICTS_DATA).filter(isDistrictReady);
}

export function toDistrictSummary(d: DistrictDetail): DistrictSummary {
  return {
    slug: d.slug,
    name: d.name,
    zone: d.zone,
    heroSubtitle: d.heroSubtitle,
    startingPrice: d.startingPrice,
    typicalDuration: d.typicalDuration,
  };
}

export function getPublishedDistrictSummaries(): DistrictSummary[] {
  return getPublishedDistricts().map(toDistrictSummary);
}

export function getPublishedDistrictNavLinks(): Array<{ slug: string; name: { en: string; ar: string } }> {
  return getPublishedDistricts().map((d) => ({ slug: d.slug, name: d.name }));
}

export function getPublishedDistrictSlugs(): string[] {
  return getPublishedDistricts().map((d) => d.slug);
}

export function getDistrictLayoutVariant(district: DistrictDetail): DistrictLayoutVariant {
  if (district.layoutVariant) return district.layoutVariant;
  const reg = DISTRICT_REGISTRY.find((r) => r.slug === district.slug);
  return reg?.layoutVariant ?? "family-suburban";
}

export function getDistrictZoneKey(district: DistrictDetail): RiyadhZoneKey {
  if (district.zoneKey) return district.zoneKey;
  const reg = DISTRICT_REGISTRY.find((r) => r.slug === district.slug);
  return reg?.zoneKey ?? "north";
}

export function getNearbyPublishedDistricts(district: DistrictDetail, limit = 4): DistrictDetail[] {
  const published = getPublishedDistricts();
  if (district.nearbySlugs && district.nearbySlugs.length > 0) {
    const explicit = district.nearbySlugs
      .map((s) => getPublishedDistrict(s))
      .filter((d): d is DistrictDetail => d !== undefined && d.slug !== district.slug);
    if (explicit.length > 0) return explicit.slice(0, limit);
  }
  const zoneKey = getDistrictZoneKey(district);
  const sameZone = published.filter(
    (d) => d.slug !== district.slug && getDistrictZoneKey(d) === zoneKey
  );
  const others = published.filter(
    (d) => d.slug !== district.slug && getDistrictZoneKey(d) !== zoneKey
  );
  return [...sameZone, ...others].slice(0, limit);
}
