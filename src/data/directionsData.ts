import type { RiyadhZoneKey } from "./districtRegistry";

export interface DirectionPageConfig {
  slug: "north-riyadh" | "east-riyadh" | "south-riyadh" | "west-riyadh";
  zoneKey: RiyadhZoneKey;
  heroImage: string;
  arrivalTime: { en: string; ar: string };
  metaTitle: { en: string; ar: string };
  metaDescription: { en: string; ar: string };
  h1: { en: string; ar: string };
  subtitle: { en: string; ar: string };
  overviewHeading: { en: string; ar: string };
  overview: { en: string[]; ar: string[] };
  keyRoads: { en: string[]; ar: string[] };
  faqs: Array<{ q: { en: string; ar: string }; a: { en: string; ar: string } }>;
}

export const DIRECTION_PAGES: Record<DirectionPageConfig["slug"], DirectionPageConfig> = {
  "north-riyadh": {
    slug: "north-riyadh",
    zoneKey: "north",
    heroImage: "/images/districts/al-malqa.jpg",
    arrivalTime: { en: "20–25 Minutes", ar: "20 إلى 25 دقيقة" },
    metaTitle: {
      en: "Movers in North Riyadh | Al Malqa, Hittin, Al Yasmin & Al Narjis",
      ar: "نقل عفش شمال الرياض | الملقا وحطين والياسمين والنرجس",
    },
    metaDescription: {
      en: "24/7 movers and packers in North Riyadh covering Al Malqa, Hittin, Al Yasmin, Al Narjis & Al Sahafa. 20–25 min arrival, closed Dyna trucks & carpentry. 0530328860.",
      ar: "شركة نقل عفش شمال الرياض: نغطي الملقا وحطين والياسمين والنرجس والصحافة. وصول خلال 20 الى 25 دقيقة وفك وتركيب وتغليف. اتصل 0530328860",
    },
    h1: {
      en: "Movers & Packers in North Riyadh",
      ar: "نقل عفش شمال الرياض",
    },
    subtitle: {
      en: "Dedicated villa, gated compound, and luxury apartment relocation across all 26 North Riyadh districts.",
      ar: "شركة نقل عفش شمال الرياض متخصصة في نقل أثاث الفلل والكمباوندات والشقق في كافة أحياء الشمال الـ 26.",
    },
    overviewHeading: {
      en: "White-Glove Relocation Across North Riyadh",
      ar: "شركة نقل عفش شمال الرياض – نقل اثاث شامل خلال 20 إلى 25 دقيقة",
    },
    overview: {
      en: [
        "North Riyadh is home to the capital's newest residential villas, gated expat compounds, and corporate towers across Al Malqa, Hittin, Al Yasmin, Al Narjis, Al Sahafah, Al Nakheel, and KAFD. We station dedicated 6m Jumbo Dyna trucks along King Salman Road and Anas Ibn Malik Street for 20–25 minute dispatch.",
        "Our crews handle compound gate passes, elevator padding, IKEA & European bedroom carpentry, 5-layer thermal bubble packing, and Freon-safe split AC transfer with zero damage.",
        "Because North Riyadh villas often feature marble staircases, high-value majlis sets, and custom dressing rooms, we assign dual carpentry teams and dedicated on-site supervisors so every move finishes cleanly in one day.",
        "Whether you are shifting within North Riyadh or moving from Central or East Riyadh into a new North Riyadh residence, our transparent 2027 SAR pricing guarantees fixed quotes with zero hidden fees.",
      ],
      ar: [
        "تعد أحياء شمال الرياض مثل الملقا وحطين والياسمين والنرجس والصحافة والنخيل والقيروان والعارض والربيع من أرقى مناطق العاصمة، وتتميز بالفلل الحديثة والمجمعات السكنية المغلقة والأبراج التجارية. لذلك نخصص لها <strong>شركة نقل عفش شمال الرياض</strong> بفرق متمركزة على طريق الملك سلمان وطريق أنس بن مالك وطريق الثمامة للوصول خلال 20 إلى 25 دقيقة.",
        "سواء كنت تبحث عن <strong>نقل اثاث شمال الرياض</strong> لفيلا متعددة الأدوار أو شقة فاخرة داخل كمباوند، نوفر سيارات دينا مقفلة 6 متر جامبو و4.5 متر مبطنة من الداخل، مع نجارين محترفين لفك وتركيب غرف نوم ايكيا، الدواليب السحاب، المطابخ الألمانية، والستائر بدقة متناهية.",
        "يمتلك فريق <strong>نقل عفش شمال الرياض</strong> خبرة يومية في إجراءات الكمباوندات المغلقة بحطين والملقا والحي الدبلوماسي (السفارات)، بما يشمل استخراج تصاريح البوابات المسبقة، والالتزام بساعات العمل الهادئة، وحماية المصاعد والأرضيات الرخامية بالبطانيات الواقية.",
        "كما نضمن حماية كاملة للأثاث والمفروشات والشاشات من الغبار وحرارة الصيف باستخدام تغليف خماسي الطبقات بالفقاعات الهوائية، رولات الاسترتش 60 ميكرون، والكراتين المقواة، إلى جانب فنيي تكييف لفك وتركيب مكيفات السبليت مع حبس غاز الفريون بأمان.",
      ],
    },
    keyRoads: {
      en: ["King Salman Road", "Anas Ibn Malik Street", "Al Thumamah Road", "Northern Ring Road", "King Fahd Road North"],
      ar: ["طريق الملك سلمان", "شارع أنس بن مالك", "طريق الثمامة", "الطريق الدائري الشمالي", "طريق الملك فهد شمالاً"],
    },
    faqs: [
      {
        q: { en: "How fast can movers arrive in North Riyadh?", ar: "كم يستغرق وصول فريق نقل عفش شمال الرياض؟" },
        a: {
          en: "Our North Riyadh dispatch station reaches Al Malqa, Hittin, Al Yasmin, and Al Narjis within 20 to 25 minutes.",
          ar: "يصل فريقنا المتمركز في شمال الرياض إلى الملقا وحطين والياسمين والنرجس والصحافة خلال 20 إلى 25 دقيقة فقط.",
        },
      },
      {
        q: { en: "Do you handle gated compounds in North Riyadh?", ar: "هل تنقلون الأثاث داخل كمباوندات شمال الرياض؟" },
        a: {
          en: "Yes, we coordinate security gate passes and weekday moving-hour rules for all North Riyadh compounds.",
          ar: "نعم، ننسق تصاريح الدخول ومواعيد العمل المسموحة في كافة كمباوندات شمال الرياض والحي الدبلوماسي.",
        },
      },
      {
        q: { en: "How much does villa moving in North Riyadh cost?", ar: "كم سعر نقل عفش شمال الرياض للفلل والشقق؟" },
        a: {
          en: "Apartments start from 350–950 SAR, while full North Riyadh villas range from 1,500–2,800+ SAR including Jumbo Dynas and carpentry.",
          ar: "تبدأ الشقق في شمال الرياض من 350–950 ريال، وتبدأ الفلل الكاملة من 1,500 إلى 2,800+ ريال شاملة دينات الجامبو والنجارين والتغليف.",
        },
      },
      {
        q: { en: "Do you provide IKEA carpentry and split AC transfer in North Riyadh?", ar: "هل تشمل الخدمة نجار ايكيا ونقل مكيفات السبليت؟" },
        a: {
          en: "Yes, master carpenters and Freon-safe HVAC technicians are included on North Riyadh relocations.",
          ar: "نعم، يتوفر نجارون محترفون لايكيا والغرف الأوروبية مع فنيي تكييف لحبس الفريون في كل عملية نقل.",
        },
      },
    ],
  },
  "east-riyadh": {
    slug: "east-riyadh",
    zoneKey: "east",
    heroImage: "/images/districts/al-hamra.jpg",
    arrivalTime: { en: "20–30 Minutes", ar: "20 إلى 30 دقيقة" },
    metaTitle: {
      en: "Movers in East Riyadh | Al Rawdah, Qurtubah, Al Rimal & Al Munsiyah",
      ar: "نقل عفش شرق الرياض | الروضة وقرطبة والرمال والمونسية",
    },
    metaDescription: {
      en: "24/7 movers and packers in East Riyadh covering Al Rawdah, Qurtubah, Al Rimal, Al Munsiyah & Al Yarmouk. 20–30 min arrival, closed Dynas & carpentry. 0530328860.",
      ar: "شركة نقل عفش شرق الرياض: نغطي الروضة وقرطبة والرمال والمونسية واليرموك والحمراء. وصول خلال 20 الى 30 دقيقة وفك وتركيب وتغليف. اتصل 0530328860",
    },
    h1: {
      en: "Movers & Packers in East Riyadh",
      ar: "نقل عفش شرق الرياض",
    },
    subtitle: {
      en: "Fast, reliable villa, townhouse, and apartment shifting across all 25 East Riyadh districts.",
      ar: "خدمات نقل عفش شرق الرياض للشقق والفلل والتاون هاوس في كافة أحياء الشرق الـ 25 على مدار 24 ساعة.",
    },
    overviewHeading: {
      en: "24/7 Moving Coverage Across East Riyadh",
      ar: "شركة نقل عفش شرق الرياض – دينا مقفلة ونجارون في كل أحياء الشرق",
    },
    overview: {
      en: [
        "East Riyadh spans vibrant family neighborhoods including Al Rawdah, Qurtubah, Al Rimal, Al Munsiyah, Al Yarmouk, Al Hamra, and Ishbiliyah along Khurais Road, Airport Road, and the Eastern Ring Road.",
        "Our East Riyadh teams arrive in 20–30 minutes with enclosed 4.5m and 6m Jumbo Dyna trucks, master carpenters, 5-layer packing materials, and Freon-safe AC technicians.",
        "From gated business-park compounds in Qurtubah and Al Shuhada to spacious new family villas in Al Rimal and Al Janadriyah, we tailor truck sizing and crew numbers to finish smoothly on moving day.",
        "We schedule highway transit carefully around Eastern Ring Exits 8–15 and Khurais Road peaks so your furniture arrives safely and on time.",
      ],
      ar: [
        "يمتد قطاع شرق الرياض عبر أحياء سكنية حيوية مثل الروضة وقرطبة والرمال والمونسية واليرموك والحمراء وإشبيلية والجنادرية وخشم العان على محاور طريق خريص وطريق المطار والدائري الشرقي. وتوفر خدمة <strong>نقل عفش شرق الرياض</strong> لدينا فرقاً جاهزة على مدار الساعة للوصول خلال 20 إلى 30 دقيقة.",
        "نغطي جميع احتياجات النقل في شرق الرياض بدينات مقفلة 4.5م و6م جامبو مبطنة من الداخل، مع نجارين محترفين لفك وتركيب غرف النوم والمطابخ والستائر، وتغليف فقاعي وكرتوني خماسي الطبقات يحمي الأثاث من الغبار وحرارة الجو.",
        "سواء كنت تنتقل من شقة في الروضة أو فيلا في قرطبة والرمال والمونسية، أو داخل مجمعات إسكان خشم العان، يلتزم فريقنا بحماية المداخل والمصاعد وترقيم جميع الكراتين لترتيبها بالغرف بسهولة.",
        "كما نوفر فنيي تكييف لفك وتركيب مكيفات السبليت مع حبس غاز الفريون، وننسق حركة الشاحنات عبر مخارج الدائري الشرقي 8 إلى 15 بعيداً عن أوقات الذروة والمنع لضمان تسليم سريع بأسعار واضحة تبدأ من 300 ريال.",
      ],
    },
    keyRoads: {
      en: ["Khurais Road", "Eastern Ring Road (Exits 8–17)", "King Abdullah Road East", "Airport Road", "Sheikh Jaber Road"],
      ar: ["طريق خريص", "الطريق الدائري الشرقي (مخارج 8–17)", "طريق الملك عبدالله شرقاً", "طريق المطار", "طريق الشيخ جابر"],
    },
    faqs: [
      {
        q: { en: "Which East Riyadh districts do you cover?", ar: "ما هي الأحياء المشمولة في نقل عفش شرق الرياض؟" },
        a: {
          en: "We cover all 25 East Riyadh districts including Al Rawdah, Qurtubah, Al Rimal, Al Munsiyah, Al Yarmouk, Al Hamra, and Khashm Al Aan.",
          ar: "نغطي كافة أحياء شرق الرياض الـ 25 بما فيها الروضة وقرطبة والرمال والمونسية واليرموك والحمراء والجنادرية وخشم العان.",
        },
      },
      {
        q: { en: "How much does moving in East Riyadh cost?", ar: "كم تكلفة نقل العفش في شرق الرياض؟" },
        a: {
          en: "Rates start at 300–450 SAR for studios, 450–650 SAR for 2BR flats, and 1,500+ SAR for villas.",
          ar: "تبدأ الأسعار من 300–450 ريال للاستوديو و450–650 ريال لشقة غرفتين و1,500+ ريال للفلل شاملة الدينا والنجارين.",
        },
      },
      {
        q: { en: "Do you provide 6m Jumbo Dyna trucks in East Riyadh?", ar: "هل تتوفر دينات جامبو 6 متر في شرق الرياض؟" },
        a: {
          en: "Yes, we operate 6m Jumbo enclosed Dynas and 4.5m Dynas across all East Riyadh districts.",
          ar: "نعم، نرسل دينات جامبو 6 متر مقفلة ودينات 4.5 متر حسب حجم الأثاث وعرض الشارع.",
        },
      },
      {
        q: { en: "Can you move from East Riyadh to North Riyadh or Dammam?", ar: "هل تنقلون من شرق الرياض إلى شمال الرياض أو الدمام؟" },
        a: {
          en: "Yes, we run daily cross-Riyadh moves and express trips to Dammam and Al Khobar via Khurais Road.",
          ar: "نعم، ننفذ رحلات يومية لشمال الرياض وإلى الدمام والخبر عبر طريق خريص مباشرة.",
        },
      },
    ],
  },
  "south-riyadh": {
    slug: "south-riyadh",
    zoneKey: "south",
    heroImage: "/images/districts/al-aziziyah.jpg",
    arrivalTime: { en: "25–30 Minutes", ar: "25 إلى 30 دقيقة" },
    metaTitle: {
      en: "Movers in South Riyadh | Al Aziziyah, Al Shifa, Badr & Al Dar Al Baida",
      ar: "نقل عفش جنوب الرياض | العزيزية والشفا والدار البيضاء وبدر",
    },
    metaDescription: {
      en: "Affordable movers and packers in South Riyadh covering Al Aziziyah, Al Shifa, Badr & Al Dar Al Baida. Closed Dyna trucks & carpentry from 300 SAR. Call 0530328860.",
      ar: "شركة نقل عفش جنوب الرياض: نغطي العزيزية والشفا والدار البيضاء وبدر والمنصورة. وصول خلال 25 الى 30 دقيقة بأسعار تبدأ من 300 ريال. اتصل 0530328860",
    },
    h1: {
      en: "Movers & Packers in South Riyadh",
      ar: "نقل عفش جنوب الرياض",
    },
    subtitle: {
      en: "Economical, same-day apartment, family home, and villa moving across all 15 South Riyadh districts.",
      ar: "خدمات نقل عفش جنوب الرياض السريعة والاقتصادية في كافة أحياء الجنوب الـ 15 بأسعار تبدأ من 300 ريال.",
    },
    overviewHeading: {
      en: "Reliable & Affordable Moving in South Riyadh",
      ar: "أسرع نقل عفش جنوب الرياض مع الفك والتركيب والتغليف الشامل",
    },
    overview: {
      en: [
        "South Riyadh neighborhoods such as Al Aziziyah, Al Shifa, Al Dar Al Baida, Badr, Al Mansurah, and Al Iskan rely on punctual, budget-friendly moving crews with direct access to Al Kharj Road and the Southern Ring.",
        "We dispatch 4.5m and 6m enclosed Dyna trucks within 25–30 minutes, backed by certified carpenters, 5-layer packing, and transparent 2027 SAR rates starting at 300 SAR.",
        "Whether navigating compact residential apartment blocks in Manfuhah and Al Yamamah or shifting large family villas in Al Shifa, Al Hazm, and Al Faywaz, our crews bring lifting straps, padded blankets, and organized labeling.",
        "We also run daily 60-minute express shuttles from South Riyadh along Al Kharj Road directly to Al Kharj city and cross-city moves to North and West Riyadh.",
      ],
      ar: [
        "نقدم خدمة <strong>نقل عفش جنوب الرياض</strong> عبر تغطية شاملة لأحياء العزيزية والشفا والدار البيضاء وبدر والمنصورة والإسكان وطيبة والمناخ والفواز والحزم على امتداد طريق الخرج والطريق الدائري الجنوبي.",
        "نصل خلال 25 إلى 30 دقيقة بدينات مقفلة 4.5م و6م جامبو ووانيتات سريعة تناسب الشوارع الداخلية الضيقة في منفوحة واليمامة والخالدية، وكذلك الفلل الواسعة في الشفا والفواز وطيبة.",
        "يضم طاقم <strong>نقل عفش جنوب الرياض</strong> نجارين محترفين لفك وتركيب غرف النوم والدواليب والمطابخ والستائر، وفنيي تكييف لنقل مكيفات السبليت وحبس الفريون، مع تغليف خماسي الطبقات يحمي الأثاث من الغبار.",
        "نلتزم بأرخص الأسعار التنافسية لعام 2027 بدءاً من 300 ريال دون أي رسوم خفية، مع توفر رحلات يومية سريعة من جنوب الرياض إلى مدينة الخرج أو إلى أي حي في شمال وغرب وشرق العاصمة.",
      ],
    },
    keyRoads: {
      en: ["Al Kharj Road", "Southern Ring Road", "Dirab Road South", "Al Aziziyah Main Street", "Ali Ibn Abi Talib Road"],
      ar: ["طريق الخرج", "الطريق الدائري الجنوبي", "طريق ديراب جنوباً", "شارع العزيزية العام", "طريق علي بن أبي طالب"],
    },
    faqs: [
      {
        q: { en: "What are moving prices in South Riyadh?", ar: "كم أسعار نقل عفش جنوب الرياض؟" },
        a: {
          en: "Prices start at 300 SAR for single rooms/studios, 450–650 SAR for 2BR flats, and 1,300+ SAR for villas.",
          ar: "تبدأ الأسعار من 300 ريال للغرف والاستوديو، و450–650 ريال لشقة غرفتين، و1,300+ ريال للفلل شاملة الدينا والنجارين.",
        },
      },
      {
        q: { en: "Do you move from South Riyadh to Al Kharj?", ar: "هل تنقلون من جنوب الرياض إلى الخرج؟" },
        a: {
          en: "Yes, we run daily 60-minute shuttles along Al Kharj Road to Al Kharj city.",
          ar: "نعم، ننفذ رحلات يومية سريعة عبر طريق الخرج إلى مدينة الخرج خلال 60 دقيقة.",
        },
      },
      {
        q: { en: "Can your crews carry furniture down walk-up stairs in South Riyadh?", ar: "هل تنقلون الأثاث من الأدوار العليا بدون مصعد؟" },
        a: {
          en: "Yes, our trained teams use lifting straps and padded blankets to carry heavy items safely down stairs.",
          ar: "نعم، يمتلك عمالنا أحزمة رفع وبطانيات حماية لتنزيل الأثاث عبر السلالم بأمان تام.",
        },
      },
      {
        q: { en: "Do you work on Fridays in South Riyadh?", ar: "هل يتوفر نقل عفش يوم الجمعة في جنوب الرياض؟" },
        a: {
          en: "Yes, we operate 24/7 including Fridays and holidays at standard fixed prices.",
          ar: "نعم، نعمل على مدار 24 ساعة بما فيها يوم الجمعة والإجازات بنفس الأسعار.",
        },
      },
    ],
  },
  "west-riyadh": {
    slug: "west-riyadh",
    zoneKey: "west",
    heroImage: "/images/districts/al-badiah.jpg",
    arrivalTime: { en: "25–30 Minutes", ar: "25 إلى 30 دقيقة" },
    metaTitle: {
      en: "Movers in West Riyadh | Dhahrat Laban, Tuwaiq, Al Suwaidi & Diriyah",
      ar: "نقل عفش غرب الرياض | ظهرة لبن وطويق والسويدي والدرعية",
    },
    metaDescription: {
      en: "Trusted movers and packers in West Riyadh covering Dhahrat Laban, Tuwaiq, Al Suwaidi, Al Badiah, Irqah & Diriyah. Closed Dynas & carpentry. Call 0530328860.",
      ar: "شركة نقل عفش غرب الرياض: نغطي ظهرة لبن وطويق والسويدي والبديعة وعرقة والدرعية. وصول خلال 25 الى 30 دقيقة وفك وتركيب وتغليف. اتصل 0530328860",
    },
    h1: {
      en: "Movers & Packers in West Riyadh",
      ar: "نقل عفش غرب الرياض",
    },
    subtitle: {
      en: "Fast residential moving across all 16 West Riyadh districts along Makkah Road and the Western Ring.",
      ar: "خدمات نقل عفش غرب الرياض للشقق والفلل في كافة أحياء الغرب الـ 16 عبر طريق مكة والدائري الغربي.",
    },
    overviewHeading: {
      en: "Complete Relocation Coverage Across West Riyadh",
      ar: "شركة نقل عفش غرب الرياض – دينا مقفلة ونجارون في ظهرة لبن وطويق والسويدي",
    },
    overview: {
      en: [
        "West Riyadh connects rapidly growing suburbs like Dhahrat Laban, Tuwaiq, Al Mahdiyah, and Diriyah with established neighborhoods like Al Suwaidi, Al Badiah, Shubra, and Irqah.",
        "Our West Riyadh trucks arrive within 25–30 minutes equipped with 5-layer packing materials, master carpenters, and Freon-safe AC technicians.",
        "Climbing steep slopes into Dhahrat Laban and Al Mahdiyah or maneuvering tight interior streets in Al Suwaidi and Al Badiah requires well-maintained enclosed Dyna trucks with reliable ratchet tie-downs and felt padding.",
        "From luxury compounds in Irqah and Diriyah to family apartments in Tuwaiq and Al Awali, we deliver punctual, damage-free relocation backed by fixed 2027 SAR pricing.",
      ],
      ar: [
        "يجمع قطاع غرب الرياض بين الأحياء العريقة مثل السويدي والبديعة وشبرا والزهرة والسلطانة وعرقة، والأحياء الحديثة المتوسعة مثل ظهرة لبن وطويق والمهدية والعوالي والدرعية وديراب. وتصل فرق <strong>نقل عفش غرب الرياض</strong> لدينا خلال 25 إلى 30 دقيقة.",
        "نوفر شاحنات دينا مقفلة 4.5م و6م جامبو مجهزة لصعود مرتفعات ظهرة لبن والمهدية بسلاسة عبر الجسر المعلق وطريق مكة المكرمة والدائري الغربي، مع أحزمة تثبيت داخلية تمنع أي اهتزاز للأثاث.",
        "يضم طاقم <strong>نقل عفش غرب الرياض</strong> نجارين محترفين لفك وتركيب غرف نوم ايكيا، الغرف الأوروبية، المجالس، والمطابخ، إلى جانب فنيي تكييف لنقل مكيفات السبليت وحبس الفريون وتغليف خماسي الطبقات.",
        "كما نخدم الكمباوندات والمشاريع السكنية في عرقة والدرعية، ونقدم تسعيرات شفافة تبدأ من 300 ريال مع وصول فوري عبر الاتصال أو واتساب 0530328860 على مدار 24 ساعة.",
      ],
    },
    keyRoads: {
      en: ["Makkah Al Mukarramah Road", "Western Ring Road", "Taif Street (Dhahrat Laban)", "Al Suwaidi Al Aam Street", "Dirab Road"],
      ar: ["طريق مكة المكرمة", "الطريق الدائري الغربي", "شارع الطائف (ظهرة لبن)", "شارع السويدي العام", "طريق ديراب"],
    },
    faqs: [
      {
        q: { en: "Do you cover Dhahrat Laban, Tuwaiq, and Diriyah?", ar: "هل تغطون ظهرة لبن وطويق والدرعية؟" },
        a: {
          en: "Yes, we cover all 16 West Riyadh districts with 25–30 minute dispatch 24/7.",
          ar: "نعم، نغطي كافة أحياء غرب الرياض الـ 16 بما فيها ظهرة لبن وطويق والمهدية والدرعية وعرقة.",
        },
      },
      {
        q: { en: "Are carpentry and AC services included?", ar: "هل تشمل الخدمة النجارة وفك المكيفات؟" },
        a: {
          en: "Yes, master carpenters and Freon-safe split AC technicians are included in every West Riyadh move.",
          ar: "نعم، يتوفر نجارون وفنيو تكييف في كل عملية نقل بغرب الرياض.",
        },
      },
      {
        q: { en: "How much does moving in West Riyadh cost?", ar: "كم تكلفة نقل عفش غرب الرياض؟" },
        a: {
          en: "Apartments start from 300–650 SAR and villas start from 1,500 SAR including closed Dyna trucks and crew.",
          ar: "تبدأ الشقق من 300–650 ريال وتبدأ الفلل من 1,500 ريال شاملة الدينا المقفلة والعمال والنجارين.",
        },
      },
      {
        q: { en: "Are your trucks safe for Dhahrat Laban and Al Mahdiyah hills?", ar: "هل سياراتكم مناسبة لمرتفعات ظهرة لبن والمهدية؟" },
        a: {
          en: "Yes, our modern enclosed Dyna fleet features heavy-duty tie-downs and felt padding for hill and highway transit.",
          ar: "نعم، شاحناتنا حديثة ومزودة بأحزمة تثبيت قوية وتبطين داخلي آمن للمرتفعات.",
        },
      },
    ],
  },
};
