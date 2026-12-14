export type RiyadhZoneKey = "central" | "north" | "east" | "west" | "south";

export type DistrictLayoutVariant =
  | "villa-residential"
  | "commercial-tower"
  | "compact-urban"
  | "diplomatic-compound"
  | "family-suburban";

export interface DistrictRegistryItem {
  slug: string;
  zoneKey: RiyadhZoneKey;
  name: { en: string; ar: string };
  layoutVariant: DistrictLayoutVariant;
}

export interface DistrictSummary {
  slug: string;
  name: { en: string; ar: string };
  zone: { en: string; ar: string };
  heroSubtitle: { en: string; ar: string };
  startingPrice: string;
  typicalDuration: string;
}

export const RIYADH_ZONES: Record<
  RiyadhZoneKey,
  {
    key: RiyadhZoneKey;
    label: { en: string; ar: string };
    subtitle: { en: string; ar: string };
    highlight: { en: string; ar: string };
    desc: { en: string; ar: string };
  }
> = {
  central: {
    key: "central",
    label: { en: "Central Riyadh (Wasti Riyadh)", ar: "وسط الرياض" },
    subtitle: { en: "15 Districts", ar: "15 حياً" },
    highlight: {
      en: "Towers, Offices & Compact Urban Access",
      ar: "الأبراج والمكاتب والأحياء المركزية",
    },
    desc: {
      en: "Specialized crews for King Fahd Road corporate towers, Al Olaya apartments, and compact 2-ton Wanait / 4.2m Dyna trucks for historic and dense central streets.",
      ar: "فرق متخصصة لأبراج طريق الملك فهد وشقق العليا والملز، مع سيارات ونيت ودينا صغيرة 4.2 متر لدخول الشوارع الضيقة والأحياء المركزية بمرونة تامة.",
    },
  },
  north: {
    key: "north",
    label: { en: "North Riyadh (Shumali Riyadh)", ar: "شمال الرياض" },
    subtitle: { en: "26 Districts", ar: "26 حياً" },
    highlight: {
      en: "20–25 Min Arrival & Villa Specialists",
      ar: "وصول خلال 20–25 دقيقة وخبراء الفلل",
    },
    desc: {
      en: "Our primary northern dispatch hub along King Salman Road, Northern Ring, and Anas Ibn Malik Street serving luxury villas, compounds, KAFD, and Diplomatic Quarter.",
      ar: "مركزنا الرئيسي بشمال الرياض على طريق الملك سلمان والدائري الشمالي وأنس بن مالك لخدمة الفلل الحديثة، كافد، وحي السفارات بأعلى معايير الحماية.",
    },
  },
  east: {
    key: "east",
    label: { en: "East Riyadh (Sharqi Riyadh)", ar: "شرق الرياض" },
    subtitle: { en: "25 Districts", ar: "25 حياً" },
    highlight: {
      en: "High-Capacity Dyna Fleet on Standby",
      ar: "أسطول دينا جاهز على مدار الساعة",
    },
    desc: {
      en: "Continuous relocation operations along Khurais Road, Dammam Road, and Eastern Ring covering family apartments, duplexes, and new eastern developments.",
      ar: "عمليات نقل مستمرة على طريق خريص وطريق الدمام والدائري الشرقي لخدمة الشقق العائلية والدبلكسات والمخططات الجديدة شرق العاصمة.",
    },
  },
  west: {
    key: "west",
    label: { en: "West Riyadh (Gharbi Riyadh)", ar: "غرب الرياض" },
    subtitle: { en: "16 Districts", ar: "16 حياً" },
    highlight: {
      en: "Fast Ring-Road & Diriyah Access",
      ar: "تغطية سريعة للدائري الغربي والدرعية",
    },
    desc: {
      en: "Dedicated western crews stationed near Makkah Road and the Western Ring serving Dhahrat Laban, Tuwaiq, Al Suwaidi, Al Mahdiyah, and Diriyah.",
      ar: "فرق مخصصة متمركزة قرب طريق مكة والدائري الغربي لخدمة ظهرة لبن، طويق، السويدي، المهدية، والدرعية بسرعة وكفاءة.",
    },
  },
  south: {
    key: "south",
    label: { en: "South Riyadh (Junubi Riyadh)", ar: "جنوب الرياض" },
    subtitle: { en: "15 Districts", ar: "15 حياً" },
    highlight: {
      en: "Affordable Same-Day Family Moves",
      ar: "أسعار اقتصادية ونقل في نفس اليوم",
    },
    desc: {
      en: "Rapid dispatch along Al Kharj Road and Southern Ring Road for residential apartments, family homes, and commercial warehouses across South Riyadh.",
      ar: "انطلاق سريع عبر طريق الخرج والدائري الجنوبي لخدمة الشقق والمنازل العائلية والمستودعات في أحياء جنوب الرياض بأسعار تنافسية.",
    },
  },
};

export const DISTRICT_REGISTRY: DistrictRegistryItem[] = [
  // 1. Central Riyadh (15)
  { slug: "al-olaya", zoneKey: "central", name: { en: "Olaya", ar: "حي العليا" }, layoutVariant: "commercial-tower" },
  { slug: "al-malaz", zoneKey: "central", name: { en: "Al Malaz", ar: "حي الملز" }, layoutVariant: "compact-urban" },
  { slug: "al-murabba", zoneKey: "central", name: { en: "Al Murabba", ar: "حي المربع" }, layoutVariant: "compact-urban" },
  { slug: "al-batha", zoneKey: "central", name: { en: "Al Batha", ar: "حي البطحاء" }, layoutVariant: "compact-urban" },
  { slug: "al-sulaimaniyah", zoneKey: "central", name: { en: "Al Sulaimaniyah", ar: "حي السليمانية" }, layoutVariant: "commercial-tower" },
  { slug: "al-wizarat", zoneKey: "central", name: { en: "Al Wizarat (Hara)", ar: "حي الوزارات (الحارة)" }, layoutVariant: "compact-urban" },
  { slug: "al-faisaliyyah", zoneKey: "central", name: { en: "Al Faisaliyyah", ar: "حي الفيصلية" }, layoutVariant: "compact-urban" },
  { slug: "al-amal", zoneKey: "central", name: { en: "Al Amal", ar: "حي العمل" }, layoutVariant: "compact-urban" },
  { slug: "al-salihiyah", zoneKey: "central", name: { en: "Al Salihiyah", ar: "حي الصالحية" }, layoutVariant: "compact-urban" },
  { slug: "al-dirah", zoneKey: "central", name: { en: "Al Dirah", ar: "حي الديرة" }, layoutVariant: "compact-urban" },
  { slug: "al-futah", zoneKey: "central", name: { en: "Al Futah", ar: "حي الفوطة" }, layoutVariant: "compact-urban" },
  { slug: "al-shumaisi", zoneKey: "central", name: { en: "Al Shumaisi", ar: "حي الشميسي" }, layoutVariant: "compact-urban" },
  { slug: "al-maather", zoneKey: "central", name: { en: "Al Maather", ar: "حي المعذر" }, layoutVariant: "diplomatic-compound" },
  { slug: "umm-sulaim", zoneKey: "central", name: { en: "Umm Sulaim", ar: "حي أم سليم" }, layoutVariant: "compact-urban" },
  { slug: "al-wisham", zoneKey: "central", name: { en: "Al Wisham", ar: "حي الوشام" }, layoutVariant: "compact-urban" },

  // 2. North Riyadh (26)
  { slug: "al-malqa", zoneKey: "north", name: { en: "Al Malqa", ar: "حي الملقا" }, layoutVariant: "villa-residential" },
  { slug: "al-yasmin", zoneKey: "north", name: { en: "Al Yasmin", ar: "حي الياسمين" }, layoutVariant: "villa-residential" },
  { slug: "al-narjis", zoneKey: "north", name: { en: "Al Narjis", ar: "حي النرجس" }, layoutVariant: "villa-residential" },
  { slug: "al-sahafa", zoneKey: "north", name: { en: "Al Sahafah", ar: "حي الصحافة" }, layoutVariant: "family-suburban" },
  { slug: "hittin", zoneKey: "north", name: { en: "Hittin", ar: "حي حطين" }, layoutVariant: "villa-residential" },
  { slug: "al-aqiq", zoneKey: "north", name: { en: "Al Aqiq", ar: "حي العقيق" }, layoutVariant: "family-suburban" },
  { slug: "al-nakheel", zoneKey: "north", name: { en: "Al Nakheel", ar: "حي النخيل" }, layoutVariant: "diplomatic-compound" },
  { slug: "al-ghadir", zoneKey: "north", name: { en: "Al Ghadir", ar: "حي الغدير" }, layoutVariant: "villa-residential" },
  { slug: "al-nafal", zoneKey: "north", name: { en: "Al Nafal", ar: "حي النفل" }, layoutVariant: "family-suburban" },
  { slug: "al-mursalat", zoneKey: "north", name: { en: "Al Mursalat", ar: "حي المرسلات" }, layoutVariant: "family-suburban" },
  { slug: "al-wurud", zoneKey: "north", name: { en: "Al Wurud", ar: "حي الورود" }, layoutVariant: "commercial-tower" },
  { slug: "al-rahmaniyah", zoneKey: "north", name: { en: "Al Rahmaniyah", ar: "حي الرحمانية" }, layoutVariant: "diplomatic-compound" },
  { slug: "al-muhammadiyah", zoneKey: "north", name: { en: "Al Muhammadiyah", ar: "حي المحمدية" }, layoutVariant: "diplomatic-compound" },
  { slug: "king-fahd-district", zoneKey: "north", name: { en: "King Fahd District", ar: "حي الملك فهد" }, layoutVariant: "commercial-tower" },
  { slug: "king-abdullah-district", zoneKey: "north", name: { en: "King Abdullah District", ar: "حي الملك عبدالله" }, layoutVariant: "commercial-tower" },
  { slug: "al-qirawan", zoneKey: "north", name: { en: "Al Qirawan", ar: "حي القيروان" }, layoutVariant: "villa-residential" },
  { slug: "al-arid", zoneKey: "north", name: { en: "Al Arid", ar: "حي العارض" }, layoutVariant: "villa-residential" },
  { slug: "al-rabea", zoneKey: "north", name: { en: "Al Rabea", ar: "حي الربيع" }, layoutVariant: "villa-residential" },
  { slug: "al-ezdihar", zoneKey: "north", name: { en: "Al Ezdihar", ar: "حي الازدهار" }, layoutVariant: "family-suburban" },
  { slug: "al-taawun", zoneKey: "north", name: { en: "Al Taawun", ar: "حي التعاون" }, layoutVariant: "family-suburban" },
  { slug: "al-masif", zoneKey: "north", name: { en: "Al Masif", ar: "حي المصيف" }, layoutVariant: "family-suburban" },
  { slug: "al-muruj", zoneKey: "north", name: { en: "Al Muruj", ar: "حي المروج" }, layoutVariant: "family-suburban" },
  { slug: "salah-al-din", zoneKey: "north", name: { en: "Salah Al Din", ar: "حي صلاح الدين" }, layoutVariant: "family-suburban" },
  { slug: "al-wahah", zoneKey: "north", name: { en: "Al Wahah", ar: "حي الواحة" }, layoutVariant: "family-suburban" },
  { slug: "diplomatic-quarter", zoneKey: "north", name: { en: "Diplomatic Quarter (Al Safarat)", ar: "حي السفارات" }, layoutVariant: "diplomatic-compound" },
  { slug: "kafd", zoneKey: "north", name: { en: "KAFD (King Abdullah Financial District)", ar: "مركز الملك عبدالله المالي (كافد)" }, layoutVariant: "commercial-tower" },

  // 3. East Riyadh (25)
  { slug: "al-sulai", zoneKey: "east", name: { en: "Al Sulai", ar: "حي السلي" }, layoutVariant: "compact-urban" },
  { slug: "al-rawdah", zoneKey: "east", name: { en: "Al Rawdah", ar: "حي الروضة" }, layoutVariant: "family-suburban" },
  { slug: "al-naseem", zoneKey: "east", name: { en: "Al Naseem", ar: "حي النسيم" }, layoutVariant: "compact-urban" },
  { slug: "al-yarmouk", zoneKey: "east", name: { en: "Al Yarmouk", ar: "حي اليرموك" }, layoutVariant: "family-suburban" },
  { slug: "qurtubah", zoneKey: "east", name: { en: "Qurtubah", ar: "حي قرطبة" }, layoutVariant: "villa-residential" },
  { slug: "al-rimal", zoneKey: "east", name: { en: "Al Rimal", ar: "حي الرمال" }, layoutVariant: "villa-residential" },
  { slug: "al-munsiyah", zoneKey: "east", name: { en: "Al Munsiyah", ar: "حي المونسية" }, layoutVariant: "villa-residential" },
  { slug: "al-hamra", zoneKey: "east", name: { en: "Al Hamra", ar: "حي الحمراء" }, layoutVariant: "family-suburban" },
  { slug: "al-qadisiyah", zoneKey: "east", name: { en: "Al Qadisiyah", ar: "حي القادسية" }, layoutVariant: "family-suburban" },
  { slug: "ishbiliyah", zoneKey: "east", name: { en: "Ishbiliyah", ar: "حي إشبيلية" }, layoutVariant: "family-suburban" },
  { slug: "al-khaleej", zoneKey: "east", name: { en: "Al Khaleej", ar: "حي الخليج" }, layoutVariant: "family-suburban" },
  { slug: "al-nahdah", zoneKey: "east", name: { en: "Al Nahdah", ar: "حي النهضة" }, layoutVariant: "family-suburban" },
  { slug: "al-andalus", zoneKey: "east", name: { en: "Al Andalus", ar: "حي الأندلس" }, layoutVariant: "family-suburban" },
  { slug: "al-rabwah", zoneKey: "east", name: { en: "Al Rabwah", ar: "حي الربوة" }, layoutVariant: "family-suburban" },
  { slug: "al-rayyan", zoneKey: "east", name: { en: "Al Rayyan", ar: "حي الريان" }, layoutVariant: "family-suburban" },
  { slug: "al-manar", zoneKey: "east", name: { en: "Al Manar", ar: "حي المنار" }, layoutVariant: "family-suburban" },
  { slug: "al-salam", zoneKey: "east", name: { en: "Al Salam", ar: "حي السلام" }, layoutVariant: "family-suburban" },
  { slug: "al-shuhada", zoneKey: "east", name: { en: "Al Shuhada", ar: "حي الشهداء" }, layoutVariant: "villa-residential" },
  { slug: "al-nada", zoneKey: "east", name: { en: "Al Nada", ar: "حي الندى" }, layoutVariant: "villa-residential" },
  { slug: "al-janadriyah", zoneKey: "east", name: { en: "Al Janadriyah", ar: "حي الجنادرية" }, layoutVariant: "family-suburban" },
  { slug: "al-nadhim", zoneKey: "east", name: { en: "Al Nadhim", ar: "حي النظيم" }, layoutVariant: "compact-urban" },
  { slug: "khashm-al-aan", zoneKey: "east", name: { en: "Khashm Al Aan", ar: "حي خشم العان" }, layoutVariant: "family-suburban" },
  { slug: "al-saadah", zoneKey: "east", name: { en: "Al Saadah", ar: "حي السعادة" }, layoutVariant: "family-suburban" },
  { slug: "al-jazirah", zoneKey: "east", name: { en: "Al Jazirah", ar: "حي الجزيرة" }, layoutVariant: "family-suburban" },
  { slug: "al-faruq", zoneKey: "east", name: { en: "Al Faruq", ar: "حي الفاروق" }, layoutVariant: "compact-urban" },

  // 4. West Riyadh (16)
  { slug: "irqah", zoneKey: "west", name: { en: "Irqah", ar: "حي عرقة" }, layoutVariant: "diplomatic-compound" },
  { slug: "dhahrat-laban", zoneKey: "west", name: { en: "Dhahrat Laban", ar: "حي ظهرة لبن" }, layoutVariant: "family-suburban" },
  { slug: "tuwaiq", zoneKey: "west", name: { en: "Tuwaiq", ar: "حي طويق" }, layoutVariant: "family-suburban" },
  { slug: "al-suwaidi", zoneKey: "west", name: { en: "Al Suwaidi", ar: "حي السويدي" }, layoutVariant: "compact-urban" },
  { slug: "al-badiah", zoneKey: "west", name: { en: "Al Badiah", ar: "حي البديعة" }, layoutVariant: "compact-urban" },
  { slug: "al-uraija", zoneKey: "west", name: { en: "Al Uraija", ar: "حي العريجاء" }, layoutVariant: "compact-urban" },
  { slug: "al-awali", zoneKey: "west", name: { en: "Al Awali", ar: "حي العوالي" }, layoutVariant: "family-suburban" },
  { slug: "al-ghurub", zoneKey: "west", name: { en: "Al Ghurub", ar: "حي الغروب" }, layoutVariant: "family-suburban" },
  { slug: "namar", zoneKey: "west", name: { en: "Namar", ar: "حي نمار" }, layoutVariant: "family-suburban" },
  { slug: "dhahrat-namar", zoneKey: "west", name: { en: "Dhahrat Namar", ar: "حي ظهرة نمار" }, layoutVariant: "family-suburban" },
  { slug: "shubra", zoneKey: "west", name: { en: "Shubra", ar: "حي شبرا" }, layoutVariant: "compact-urban" },
  { slug: "al-sultanah", zoneKey: "west", name: { en: "Al Sultanah", ar: "حي السلطانة" }, layoutVariant: "compact-urban" },
  { slug: "al-zahrah", zoneKey: "west", name: { en: "Al Zahrah", ar: "حي الزهرة" }, layoutVariant: "compact-urban" },
  { slug: "dirab", zoneKey: "west", name: { en: "Dirab", ar: "حي ديراب" }, layoutVariant: "family-suburban" },
  { slug: "al-mahdiyah", zoneKey: "west", name: { en: "Al Mahdiyah", ar: "حي المهدية" }, layoutVariant: "villa-residential" },
  { slug: "diriyah", zoneKey: "west", name: { en: "Diriyah", ar: "الدرعية" }, layoutVariant: "diplomatic-compound" },

  // 5. South Riyadh (15)
  { slug: "al-aziziyah", zoneKey: "south", name: { en: "Al Aziziyah", ar: "حي العزيزية" }, layoutVariant: "family-suburban" },
  { slug: "al-shifa", zoneKey: "south", name: { en: "Al Shifa", ar: "حي الشفا" }, layoutVariant: "family-suburban" },
  { slug: "al-dar-al-baida", zoneKey: "south", name: { en: "Al Dar Al Baida", ar: "حي الدار البيضاء" }, layoutVariant: "family-suburban" },
  { slug: "badr", zoneKey: "south", name: { en: "Badr", ar: "حي بدر" }, layoutVariant: "family-suburban" },
  { slug: "al-mansurah", zoneKey: "south", name: { en: "Al Mansurah", ar: "حي المنصورة" }, layoutVariant: "compact-urban" },
  { slug: "manfuhah", zoneKey: "south", name: { en: "Manfuhah", ar: "حي منفوحة" }, layoutVariant: "compact-urban" },
  { slug: "al-khalidiyah", zoneKey: "south", name: { en: "Al Khalidiyah", ar: "حي الخالدية" }, layoutVariant: "compact-urban" },
  { slug: "al-yamamah", zoneKey: "south", name: { en: "Al Yamamah", ar: "حي اليمامة" }, layoutVariant: "compact-urban" },
  { slug: "al-hazm", zoneKey: "south", name: { en: "Al Hazm", ar: "حي الحزم" }, layoutVariant: "family-suburban" },
  { slug: "al-marwah", zoneKey: "south", name: { en: "Al Marwah", ar: "حي المروة" }, layoutVariant: "family-suburban" },
  { slug: "okaz", zoneKey: "south", name: { en: "Okaz", ar: "حي عكاظ" }, layoutVariant: "family-suburban" },
  { slug: "al-faywaz", zoneKey: "south", name: { en: "Al Faywaz", ar: "حي الفواز" }, layoutVariant: "family-suburban" },
  { slug: "taybah", zoneKey: "south", name: { en: "Taybah", ar: "حي طيبة" }, layoutVariant: "family-suburban" },
  { slug: "al-manakh", zoneKey: "south", name: { en: "Al Manakh", ar: "حي المناخ" }, layoutVariant: "compact-urban" },
  { slug: "al-iskan", zoneKey: "south", name: { en: "Al Iskan", ar: "حي الإسكان" }, layoutVariant: "family-suburban" },
];
