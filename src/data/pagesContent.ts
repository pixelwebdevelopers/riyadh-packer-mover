export interface ServiceDetail {
  slug: string;
  metaTitle: { en: string; ar: string };
  metaDescription: { en: string; ar: string };
  metaKeywords: { en: string; ar: string };
  heroBadge: { en: string; ar: string };
  heroTitle: { en: string; ar: string };
  heroSubtitle: { en: string; ar: string };
  image: string;
  overviewHeading: { en: string; ar: string };
  overviewText: { en: string[]; ar: string[] };
  featuresHeading: { en: string; ar: string };
  features: Array<{
    title: { en: string; ar: string };
    desc: { en: string; ar: string };
  }>;
  workflowHeading: { en: string; ar: string };
  workflow: Array<{
    step: string;
    title: { en: string; ar: string };
    desc: { en: string; ar: string };
  }>;
  benefitsHeading: { en: string; ar: string };
  benefits: { en: string[]; ar: string[] };
  faqsHeading: { en: string; ar: string };
  faqs: Array<{
    q: { en: string; ar: string };
    a: { en: string; ar: string };
  }>;
  pricingNote: { en: string; ar: string };
}

export const servicesData: Record<string, ServiceDetail> = {
  "residential-moving": {
    slug: "residential-moving",
    metaTitle: {
      en: "Villa & Apartment Moving in Riyadh | Safe Household Relocation",
      ar: "نقل عفش الشقق والفلل بالرياض | شركة نقل اثاث منازل مع الفك والتركيب",
    },
    metaDescription: {
      en: "Top-rated residential moving services in Riyadh. Villa, penthouse, and apartment relocation with skilled carpenters, bubble wrap packing, closed Dyna trucks, and zero damage guarantee.",
      ar: "أفضل خدمة نقل عفش شقق وفلل وقصور في الرياض. فك وتركيب غرف النوم، تغليف حراري وفقاعي، سيارات دينا مقفلة ونظيفة، وضمان 100% ضد الخدش والكسر بكافة أحياء العاصمة.",
    },
    metaKeywords: {
      en: "villa moving riyadh, apartment moving riyadh, house shifting riyadh, home relocation riyadh, best movers riyadh",
      ar: "نقل عفش فلل بالرياض, نقل اثاث شقق بالرياض, شركة نقل منازل بالرياض, دينا نقل اثاث, افضل شركة نقل عفش بالرياض",
    },
    heroBadge: {
      en: "Riyadh Residential Relocation Specialists",
      ar: "متخصصون في نقل أثاث الفلل والشقق بالرياض",
    },
    heroTitle: {
      en: "Villa & Apartment Relocation in Riyadh",
      ar: "نقل عفش الشقق والفلل والقصور بالرياض",
    },
    heroSubtitle: {
      en: "Complete turnkey household moving across all Riyadh districts. From delicate majlis furnishings and chandeliers to modular Italian bedrooms and fitted kitchens.",
      ar: "خدمة نقل منزلية متكاملة تغطي كافة أحياء الرياض من شمالها إلى جنوبها. نهتم بأدق التفاصيل من فك الغرف والمطابخ إلى تغليف التحف والزجاجيات ونقلها بسيارات مقفلة.",
    },
    image: "/images/service-residential.jpg",
    overviewHeading: {
      en: "Stress-Free House Shifting Built for Riyadh Homes",
      ar: "تجربة انتقال سكنية مريحة وآمنة مصممة لبيوت الرياض",
    },
    overviewText: {
      en: [
        "Relocating a home in Riyadh involves complex logistics: navigating narrow villa streets, coordinating building elevator schedules in modern apartment complexes, and protecting valuable furnishings from intense desert heat and dust. Riyadh Packers Movers provides an end-to-end relocation experience that eliminates every ounce of moving stress.",
        "Our specialized residential crews include certified master carpenters, trained packers, and experienced drivers. Whether you are moving from a penthouse in Al Malqa to a family villa in Al Yasmin, or an apartment in Al Rawdah to Al Olaya, we handle every item with utmost care and technical precision.",
      ],
      ar: [
        "يعد الانتقال السكني في مدينة الرياض خطوة تتطلب تخطيطاً دقيقاً وحرفية عالية؛ بدءاً من التعامل مع الشوارع الداخلية في الأحياء السكنية الجديدة، والتنسيق مع إدارة المجمعات والعمائر، وصولاً إلى حماية المفروشات والأجهزة الحساسة من حرارة الجو والغبار. لذلك صممنا خدماتنا لنمنحك راحة البال التامة طوال يوم الانتقال.",
        "يتكون طاقم العمل لدينا من نجارين معتمدين وعمال تحميل محترفين وسائقين على دراية تامة بمداخل ومخارج شوارع الرياض السريعة والفرعية. سواء كنت تنتقل من شقة في حي الملقا إلى فيلا في الياسمين، أو من الروضة إلى العليا، نضمن لك وصول كل قطعة أثاث سليمة 100%.",
      ],
    },
    featuresHeading: {
      en: "What Our Residential Moving Service Covers",
      ar: "ما تشمله خدمة نقل العفش السكني لدينا",
    },
    features: [
      {
        title: {
          en: "Master Bedroom & Majlis Care",
          ar: "فك ونقل غرف النوم والمجالس",
        },
        desc: {
          en: "Dismantling heavy wooden wardrobes, beds, dressing tables, and high-value Arabic majlis seating with precise reassembly in your new residence.",
          ar: "فك غرف النوم الرئيسية وأطقم الكنب والمجالس الأرضية والمرتفعة مع ترقيم القطع لضمان إعادة تركيبها بدقة متناهية في المسكن الجديد.",
        },
      },
      {
        title: {
          en: "3-Layer Protective Bubble Wrapping",
          ar: "تغليف حراري وفقاعي متعدد الطبقات",
        },
        desc: {
          en: "Every mattress, sofa, glass table, and chandelier is wrapped in multi-layer bubble film, edge protectors, and corrugated heavy cartons.",
          ar: "تغليف المراتب والكنب والمفروشات بالبلاستيك المطاطي المعقم، وحماية الطاولات الزجاجية والرخام بالكرتون المقوى والفقاعات الهوائية.",
        },
      },
      {
        title: {
          en: "Modern Closed Padded Dyna Fleet",
          ar: "أسطول سيارات دينا مقفلة ومبطنة",
        },
        desc: {
          en: "Our trucks feature sealed thermal insulation, dust seals, and soft internal carpet padding that prevents friction scuffs on transit.",
          ar: "صناديق مغلقة ومحكمة العزل ضد الغبار والأتربة والحرارة، ومبطنة من الداخل بالمطاط والأقمشة لمنع أي احتكاك أثناء حركة الشاحنة.",
        },
      },
      {
        title: {
          en: "Kitchen & Wardrobe Custom Reassembly",
          ar: "إعادة تركيب المطابخ ودواليب الملابس",
        },
        desc: {
          en: "Skilled carpenters tune hinges, align modular cabinets, fit back-panels, and level all drawer runners for silky-smooth operation.",
          ar: "وزن المفصلات وضبط مسارات الأدراج وتثبيت دواليب المطبخ وتنسيقها لتناسب المقاسات الجديدة بكل احترافية.",
        },
      },
    ],
    workflowHeading: {
      en: "Our 4-Step Residential Moving Protocol",
      ar: "مراحل تنفيذ نقل العفش السكني خطوة بخطوة",
    },
    workflow: [
      {
        step: "01",
        title: { en: "Quick Inspection & Quote", ar: "المعاينة وتحديد السعر" },
        desc: {
          en: "WhatsApp or phone assessment of rooms, inventory volume, floors, and location coordinates.",
          ar: "معاينة حجم الأثاث وعدد الغرف عبر الواتساب أو الاتصال وتحديد سيارات الدينا المطلوبة وتقديم عرض سعر ثابت.",
        },
      },
      {
        step: "02",
        title: { en: "Dismantling & Labeling", ar: "الفك والترقيم الاحترافي" },
        desc: {
          en: "Carpenters take apart large furniture pieces; hardware and screws are bagged and labeled systematically.",
          ar: "فك الدواليب والأسرة ووضع المسامير والقطع الصغيرة في أكياس مخصصة ومرقمة لكل غرفة على حدة.",
        },
      },
      {
        step: "03",
        title: { en: "Cushioned Transport", ar: "التحميل والنقل الآمن" },
        desc: {
          en: "Loaded strategically in closed Dyna trucks with heavy ratchet straps preventing any movement.",
          ar: "رص وتثبيت الأثاث داخل الشاحنة بواسطة أحزمة الأمان لضمان عدم اهتزازها على الطرق السريعة بالرياض.",
        },
      },
      {
        step: "04",
        title: { en: "Unpacking & Setup", ar: "التنزيل والتركيب والتنظيم" },
        desc: {
          en: "We reassemble all furniture in designated rooms and assist with placement until you are 100% satisfied.",
          ar: "إعادة تركيب كل قطعة في مكانها المحدد داخل الشقة أو الفيلا الجديدة مع التأكد من جاهزيتها للاستخدام الفوري.",
        },
      },
    ],
    benefitsHeading: {
      en: "Why Riyadh Families Trust Our Moving Crews",
      ar: "لماذا تختار العائلات في الرياض خدماتنا؟",
    },
    benefits: {
      en: [
        "100% Damage-free guarantee on all furniture and electrical appliances",
        "Expert handling of luxury Italian, Turkish, and IKEA bedroom sets",
        "Punctual on-site arrival within 25–30 minutes across North, East, West & South Riyadh",
        "Respectful, uniformed, and background-checked moving technicians",
        "Floor, wall, and doorframe protection installed before carrying heavy items",
        "Competitive, all-inclusive pricing with zero hidden surcharges",
      ],
      ar: [
        "ضمان سلامة مكتوب 100% ضد أي خدش أو كسر للأثاث والأجهزة المنزلية",
        "خبرة عميقة في التعامل مع أثاث ايكيا، والميداس، والغرف الإيطالية والتركية الفاخرة",
        "سرعة وصول قياسية للموقع خلال 25 إلى 30 دقيقة في كافة قطاعات الرياض",
        "عمالة نظامية ومدربة ترتدي الزي الموحد وتتعامل بأعلى درجات الأمانة والاحترام",
        "حماية كاملة لأرضيات ومداخل ومصاعد المباني لتفادي أي احتكاك أثناء النقل",
        "أسعار شفافة وعادلة شاملة العمالة والدينا ومواد التغليف دون أي رسوم خفية",
      ],
    },
    faqsHeading: {
      en: "Frequently Asked Questions About House Moving",
      ar: "أسئلة شائعة حول نقل أثاث المنازل بالرياض",
    },
    faqs: [
      {
        q: {
          en: "How long does it take to move a standard 3-bedroom apartment?",
          ar: "كم من الوقت يستغرق نقل شقة مكونة من 3 غرف نوم؟",
        },
        a: {
          en: "Typically 3 to 5 hours, including complete dismantling, wrapping, loading, transit, and full reassembly in your new apartment.",
          ar: "تستغرق العملية عادة بين 3 إلى 5 ساعات عمل متواصلة، شاملة الفك الدقيق، التغليف الكامل، النقل، وإعادة التركيب في الشقة الجديدة.",
        },
      },
      {
        q: {
          en: "Do you supply the packing boxes and wrapping rolls?",
          ar: "هل تقومون بتوفير كراتين التعبئة ورولات التغليف؟",
        },
        a: {
          en: "Yes, our moving trucks arrive fully equipped with heavy-duty 5-ply cartons, bubble wrap rolls, stretch film, tape, and mattress covers.",
          ar: "نعم، تأتي سيارات الدينا محملة بكافة مستلزمات التغليف من كراتين مقواة، بلاستيك فقاعي، شريط لاصق، ورولات استرتش حراري لحفظ الأثاث.",
        },
      },
      {
        q: {
          en: "Are your moving Dyna trucks closed from the top and sides?",
          ar: "هل سيارات الدينا لديكم مغلقة بالكامل من الأعلى والجوانب؟",
        },
        a: {
          en: "Yes, 100% of our residential fleet consists of closed box Dyna trucks with insulated panels to shield your belongings from dust and sun.",
          ar: "نعم بالتأكيد، كافة سيارات الدينا المخصصة لنقل العفش لدينا مغلقة بصندوق معزول ومبطن لحماية مقتنياتك تماماً من الغبار والحرارة.",
        },
      },
      {
        q: {
          en: "How much does moving an apartment or villa in Riyadh cost in 2027?",
          ar: "كم تكلفة نقل عفش شقة أو فيلا بالرياض لعام 2027؟",
        },
        a: {
          en: "Studios start at 300–450 SAR, 2-bedroom apartments cost 450–650 SAR, 3-bedroom apartments range from 650–950 SAR, and detached villas start at 1,500–2,800+ SAR.",
          ar: "تبدأ أسعار الاستوديو من 300 إلى 450 ريال، شقق الغرفتين من 450 إلى 650 ريال، 3 غرف من 650 إلى 950 ريال، والفلل من 1,500 إلى 2,800+ ريال.",
        },
      },
      {
        q: {
          en: "Do you carry heavy appliances down stairs without an elevator?",
          ar: "هل ينقل العمال الثلاجات والغسالات من الأدوار العليا بدون مصعد؟",
        },
        a: {
          en: "Yes, our crews use padded shoulder harnesses and stair dollies to safely lower fridges, washers, and wardrobes down walk-up stairs.",
          ar: "نعم، عمالنا مجهزون بأحزمة حمل مبطنة وعربات سلالم لإنزال الثلاجات والغسالات والدواليب بأمان تام.",
        },
      },
    ],
    pricingNote: {
      en: "Standard apartment moves in Riyadh start from 350 to 600 SAR depending on room count, packing level, and floors. Full villa relocations are quoted based on volume.",
      ar: "تبدأ أسعار نقل الشقق العادية في الرياض من 350 إلى 600 ريال حسب عدد الغرف ومستوى التغليف والأدوار. أسعار الفلل تحدد حسب حجم الأثاث بعد المعاينة المباشرة.",
    },
  },

  "furniture-assembly": {
    slug: "furniture-assembly",
    metaTitle: {
      en: "Furniture Dismantling & Assembly Riyadh | Master Carpenters",
      ar: "فك وتركيب أثاث ومطابخ بالرياض | نجار محترف ايكيا وغرف نوم",
    },
    metaDescription: {
      en: "Professional carpenters in Riyadh for IKEA, Italian, and custom furniture dismantling and assembly. Wardrobes, modular kitchens, beds, curtain mounting, and TV wall brackets.",
      ar: "أفضل نجار فك وتركيب أثاث بالرياض. فك وتركيب غرف نوم ايكيا، غرف إيطالية، مطابخ جاهزة وتفصيل، تركيب ستائر وشاشات جدارية بأحدث المعدات وأسرع وقت.",
    },
    metaKeywords: {
      en: "furniture assembly riyadh, ikea furniture assembly riyadh, carpenter riyadh, dismantle furniture riyadh, kitchen installation riyadh",
      ar: "نجار فك وتركيب اثاث بالرياض, تركيب غرف نوم ايكيا, فك وتركيب مطابخ بالرياض, نجار بالرياض شاطر, تركيب ستائر بالرياض",
    },
    heroBadge: {
      en: "Certified Master Relocation Carpenters",
      ar: "نجارون معتمدون لفك وتركيب الأثاث بالرياض",
    },
    heroTitle: {
      en: "Furniture Dismantling & Precision Assembly",
      ar: "فك وتركيب الأثاث والمطابخ وغرف النوم بالرياض",
    },
    heroSubtitle: {
      en: "Specialized handymen for IKEA systems, Italian luxury bedroom sets, modular kitchen cabinetry, wall-hung TVs, and designer curtains across Riyadh.",
      ar: "أمهر النجارين والفنيين المتخصصين في التعامل مع قطع الأثاث المعقدة، أنظمة ايكيا، المطابخ الألمانية والأمريكية، وتثبيت اللوحات والشاشات الجدارية بدقة تامة.",
    },
    image: "/images/service-assembly.jpg",
    overviewHeading: {
      en: "Flawless Carpentry Without Missing Bolts or Damaged Panels",
      ar: "حرفية نجارة متقنة دون أي فقد للمسامير أو تلف للألواح الخشبية",
    },
    overviewText: {
      en: [
        "Modern furniture pieces like IKEA PAX wardrobes, sliding door bedroom suites, and custom modular kitchens require delicate disassembly to avoid striping screw threads, cracking MDF veneers, or bending aluminum tracks. Untrained movers often cause irreparable structural damage during relocation.",
        "At Riyadh Packers Movers, our carpentry teams are equipped with precision electric screwdrivers, angle gauges, stud finders, and replacement fasteners. We treat every wardrobe, bed frame, and sideboard as if it were brand new.",
      ],
      ar: [
        "تتميز قطع الأثاث الحديثة، مثل دواليب ايكيا ذات الأبواب السحابة، وغرف النوم الإيطالية، والمطابخ الجاهزة، بآليات تركيب معقدة تتطلب حذراً بالغاً عند الفك لتفادي كسر الألواح أو تفويت مسارات المسامير. إن الاستعانة بعمالة غير متخصصة قد تؤدي لتلف دائم في هيكل الأثاث.",
        "لذلك نوفر في شركة الرياض لنقل العفش نجارين محترفين مجهزين بكافة المعدات اللاسلكية الدقيقة، موازين الليزر، وأدوات تثبيت الجدران لضمان فك كل قطعة وإعادة بنائها في موقعها الجديد بنفس جودتها وثباتها الأصلي.",
      ],
    },
    featuresHeading: {
      en: "Carpentry & Handyman Capabilities",
      ar: "أهم خدمات النجارة والتركيب التي نوفرها",
    },
    features: [
      {
        title: {
          en: "IKEA & Flat-Pack Systems",
          ar: "فك وتركيب أثاث ايكيا وميداس",
        },
        desc: {
          en: "Deep familiarity with IKEA PAX wardrobes, MALM beds, KALLAX shelving, and BESTÅ media consoles.",
          ar: "خبرة واسعة في كافة كتالوجات ايكيا ودواليب الملابس السحابة وطاولات التلفزيون المعقدة دون أي أخطاء في التركيب.",
        },
      },
      {
        title: {
          en: "Modular Kitchen Fitting & Adjustment",
          ar: "فك وتعديل وتركيب المطابخ",
        },
        desc: {
          en: "Dismantling kitchen cabinets, counter slabs, sink cutouts, and adjusting panels to align with your new kitchen layout.",
          ar: "فك دواليب المطبخ العلوية والسفلية، وقص وتعديل الرخام أو الخشب ليتناسب مع أبعاد المطبخ الجديد بدقة.",
        },
      },
      {
        title: {
          en: "Curtain, Mirror & Painting Mounting",
          ar: "تركيب الستائر والمرايا واللوحات",
        },
        desc: {
          en: "Laser-leveled hanging of all curtain rod styles, blackout blinds, vanity mirrors, and wall art.",
          ar: "تثبيت مواسير الستائر المخفية والعادية، وتركيب براويز اللوحات والمرايا باستخدام أجهزة الليزر للموازنة التامة.",
        },
      },
      {
        title: {
          en: "Wall Bracket TV Mounting",
          ar: "تثبيت الشاشات على الجدران",
        },
        desc: {
          en: "Secure mounting of LED and OLED televisions up to 85 inches on concrete or drywall surfaces with cable concealment.",
          ar: "تركيب حوامل الشاشات الجدارية الثابتة والمتحركة لكافة مقاسات التلفزيون بأمان تام وأعلى معايير الثبات.",
        },
      },
    ],
    workflowHeading: {
      en: "Precision Carpentry Workflow",
      ar: "كيف يعمل نجارونا أثناء عملية النقل؟",
    },
    workflow: [
      {
        step: "01",
        title: { en: "Hardware Tagging", ar: "فرز وتجميع المسامير" },
        desc: {
          en: "Hinges, screws, cam-locks, and bolts are sealed into color-coded bags linked to that specific furniture piece.",
          ar: "فرز مسامير ومفصلات كل قطعة وتعبئتها في أكياس مخصصة وملصقة على القطعة لمنع ضياع أي مسمار.",
        },
      },
      {
        step: "02",
        title: { en: "Careful Disassembly", ar: "التفكيك الهندسي الهادئ" },
        desc: {
          en: "Removing doors, sliding tracks, and glass shelves first before breaking down the main frame structure.",
          ar: "فك الأبواب والأرفف والزجاج الداخلي أولاً ثم تفكيك الهيكل الخارجي دون استخدام قوة مفرطة تسبب تشققات الخشب.",
        },
      },
      {
        step: "03",
        title: { en: "Rigid Reassembly", ar: "إعادة التركيب والشد" },
        desc: {
          en: "Re-building in the new room using proper torque settings so joints remain tight, plumb, and wobble-free.",
          ar: "إعادة تجميع القطع في الغرفة الجديدة مع شد البراغي بالمقدار الصحيح لضمان ثبات الهيكل وعدم تخلخله.",
        },
      },
      {
        step: "04",
        title: { en: "Alignment & Tuning", ar: "وزن الأبواب وضبط المفصلات" },
        desc: {
          en: "Fine-tuning soft-close hinges, drawer runners, and door gap tolerances until everything operates seamlessly.",
          ar: "ضبط ميزان الأبواب وتعديل المسافات بين الدرف لتفتح وتغلق بكل سلاسة وهدوء.",
        },
      },
    ],
    benefitsHeading: {
      en: "Why Hire Our Relocation Carpenters?",
      ar: "مميزات نجارين شركة نقل عفش الرياض",
    },
    benefits: {
      en: [
        "Master carpenters with 10+ years specializing in residential furniture relocation",
        "Full set of professional cordless Makita / DeWalt power tooling",
        "Zero missing parts guarantee - all screws and fittings returned intact",
        "Ability to customize and trim kitchen cabinets to fit your new layout",
        "Includes wall anchoring for child safety according to Saudi building standards",
      ],
      ar: [
        "نجارون محترفون بخبرة تفوق 10 سنوات في فك وتركيب الأثاث المنزلي والمكتبي",
        "حقيبة معدات كاملة وحديثة تضمن سرعة الإنجاز دون إحداث فوضى في المكان",
        "ضمان عدم فقدان أي مسمار أو قطعة إكسسوار تابعة لغرف النوم أو المطابخ",
        "إمكانية تعديل وقص مقاسات المطابخ والستائر لتلائم المساحات الجديدة",
        "تثبيت الدواليب بالجدران لضمان سلامة الأطفال وفق أحدث معايير الأمان",
      ],
    },
    faqsHeading: {
      en: "Questions Regarding Furniture Dismantling & Assembly",
      ar: "أسئلة شائعة حول فك وتركيب الأثاث",
    },
    faqs: [
      {
        q: {
          en: "Can your carpenters dismantle large 6-door wardrobes?",
          ar: "هل يستطيع النجار فك دولاب 6 درف كبير مع مرايا؟",
        },
        a: {
          en: "Yes, our carpenters handle 6, 8, and 10 door wardrobes (both hinged and sliding) daily with precision labeling.",
          ar: "نعم بالتأكيد، يتعامل نجارونا يومياً مع أكبر دواليب غرف النوم 6 و 8 درف والأبواب السحابة المزودة بمرايا وزجاج.",
        },
      },
      {
        q: {
          en: "Do you also drill and hang TVs, curtains, and chandeliers?",
          ar: "هل تقومون بتخريم الجدران لتركيب الشاشات والستائر والنجف؟",
        },
        a: {
          en: "Yes, we bring heavy hammer drills, anchors, and laser levels to securely mount curtains, chandeliers, and wall TVs.",
          ar: "نعم، نأتي مجهزين بالدريل ومسامير الفيشر وموازين الليزر لتركيب الستائر والنجف والشاشات في أماكنها بدقة.",
        },
      },
      {
        q: {
          en: "Can you assemble brand-new boxed IKEA, Home Box, or Abyat furniture?",
          ar: "هل تركبون أثاث ايكيا وهوم بوكس وأبيات الجديد بالكرتون؟",
        },
        a: {
          en: "Yes, our carpenters assemble brand-new boxed wardrobes, Pax closets, beds, and TV units with precision alignment and zero missing screws.",
          ar: "نعم، يتولى نجارونا تجميع وتركيب الأثاث الجديد بالكرتون من ايكيا وهوم بوكس وأبيات بدقة عالية.",
        },
      },
      {
        q: {
          en: "Do you modify and re-fit aluminum or wooden kitchens to a new layout?",
          ar: "هل تقومون بتعديل وقص الرخام وإعادة تركيب المطابخ حسب المقاس الجديد؟",
        },
        a: {
          en: "Yes, our kitchen technicians adjust cabinet layouts, trim marble/granite countertops, and seal edges with waterproof silicone.",
          ar: "نعم، يقوم فنيو المطابخ بتعديل توزيع الخزائن وقص الرخام وتثبيت السيليكون العازل للماء.",
        },
      },
      {
        q: {
          en: "What does standalone furniture carpentry cost in Riyadh?",
          ar: "كم تكلفة خدمة نجار فك وتركيب أثاث بالرياض؟",
        },
        a: {
          en: "Standalone carpentry starts from 150–280 SAR for IKEA beds/wardrobes and 250–450 SAR for master bedrooms or full kitchens.",
          ar: "تبدأ أسعار النجارة المستقلة من 150 إلى 280 ريال لأسرة ودواليب ايكيا، ومن 250 إلى 450 ريال لغرف النوم الكبيرة أو المطابخ.",
        },
      },
    ],
    pricingNote: {
      en: "Furniture assembly is included when booking a full moving package, or can be hired as a standalone hourly carpenter service starting at 150 SAR.",
      ar: "خدمة الفك والتركيب مشمولة ضمن باقات نقل العفش الكاملة، كما يمكن طلب خدمة النجار المستقلة بأسعار تبدأ من 150 ريال حسب عدد القطع.",
    },
  },

  "packing-services": {
    slug: "packing-services",
    metaTitle: {
      en: "Furniture Packing Services in Riyadh | Bubble Wrap & Cartons",
      ar: "تغليف أثاث بالرياض | كرتون وفقاعات واسترتش حراري لحماية العفش",
    },
    metaDescription: {
      en: "Premium multi-layer furniture and fragile item packing in Riyadh. Heavy-duty corrugated boxes, 3-layer bubble wrap, foam corner guards, and shrink wrap sealing against dust and scratches.",
      ar: "أفضل خدمة تغليف أثاث وعفش بالرياض. تغليف حراري وفقاعي متعدد الطبقات، كراتين مقواة، فوم لحماية الزوايا، وحماية شاملة من الغبار والحرارة أثناء النقل والتخزين.",
    },
    metaKeywords: {
      en: "furniture packing riyadh, packing materials riyadh, bubble wrap moving riyadh, carton boxes moving riyadh, fragile packing riyadh",
      ar: "تغليف اثاث بالرياض, كراتين نقل عفش بالرياض, تغليف كرتوني وفقاعي, اسعار تغليف الاثاث, تغليف زجاج وتحف بالرياض",
    },
    heroBadge: {
      en: "Zero-Damage Protective Packaging Solutions",
      ar: "حلول التغليف المتطورة للحماية القصوى من الصدمات",
    },
    heroTitle: {
      en: "Multi-Layer Protective Packing in Riyadh",
      ar: "خدمات التغليف الاحترافي للأثاث والتحف بالرياض",
    },
    heroSubtitle: {
      en: "High-grade packaging materials calibrated to shield household goods, luxury decor, crystal chandeliers, and sensitive electronics from Riyadh's summer heat and transit shocks.",
      ar: "مواد تغليف أصلية ذات جودة عالية لحماية مقتنياتك الثمينة، الأواني الزجاجية، والأجهزة الكهربائية من حرارة الصيف ومطبات الطريق أثناء النقل.",
    },
    image: "/images/service-packing.jpg",
    overviewHeading: {
      en: "Industrial-Strength Packaging That Guarantees 0 Scratches",
      ar: "تغليف متين ومدروس يضمن لك صفر خدوش وتلفيات",
    },
    overviewText: {
      en: [
        "In a city with ambient temperatures exceeding 45°C during summer and frequent dust storms, basic blankets are not enough to protect fine furniture. Riyadh Packers Movers utilizes a sophisticated 4-tier packaging methodology developed specifically for Saudi environmental conditions.",
        "From air-pocket bubble cushioning for porcelain dinnerware to breathable furniture blankets and heavy corrugated double-wall cartons, we pack every item as if it were destined for an international museum exhibition.",
      ],
      ar: [
        "في مدينة مثل الرياض حيث ترتفع درجات الحرارة صيفاً وتتكرر موجات الغبار والأتربة، لا تكفي الأقمشة العادية لحماية الأثاث الراقي. لذلك نعتمد في شركتنا منهجية تغليف متطورة من 4 طبقات عازلة ومقاومة للصدمات.",
        "نستخدم البلاستيك الفقاعي الهوائي للأواني والتحف، والاسترتش الحراري لمنع تسرب الغبار إلى أنسجة الكنب والمراتب، والكرتون المضلع المقوى ذو الـ 5 طبقات لحفظ الملابس والكتب والمقتنيات الشخصية بأعلى درجات الأمان.",
      ],
    },
    featuresHeading: {
      en: "Packaging Materials & Applications",
      ar: "أنواع مواد التغليف واستخداماتها لدينا",
    },
    features: [
      {
        title: {
          en: "3-Layer Shock-Absorbing Bubble Wrap",
          ar: "البلاستيك الفقاعي المقاوم للصدمات",
        },
        desc: {
          en: "Heavy-gauge air bubble rolls wrapped around electronics, wooden table edges, mirrors, and glass cabinets.",
          ar: "رولات فقاعية عالية الكثافة تلتف حول الأجهزة الكهربائية، الأسطح الزجاجية، وأطراف الطاولات لحمايتها من الارتطام.",
        },
      },
      {
        title: {
          en: "Heavy-Duty 5-Ply Corrugated Cartons",
          ar: "كراتين مقواة مزدوجة بـ 5 طبقات",
        },
        desc: {
          en: "Calibrated carton sizes for kitchenware, books, delicate ornaments, and closet clothes with labeled identification.",
          ar: "صناديق كرتونية شديدة التحمل بأحجام مختلفة لتعبئة أواني المطبخ، التحف، والملابس مع كتابة محتوى كل كرتون وترقيمه.",
        },
      },
      {
        title: {
          en: "Thermal Stretch Film Wrap",
          ar: "الاسترتش الحراري العازل للغبار",
        },
        desc: {
          en: "Elastic stretch wrap seals mattresses, sofas, and carpets hermetically against humidity, road grime, and Riyadh dust.",
          ar: "تغليف مطاطي محكم يغلف المراتب والكنب والسجاد بالكامل لمنع وصول أي ذرة غبار أو رطوبة لأقمشة الأثاث.",
        },
      },
      {
        title: {
          en: "Foam Corner Guards & Crating",
          ar: "زوايا فوم واقية وصناديق خشبية",
        },
        desc: {
          en: "Rigid corner protectors for marble tabletops and framed paintings, plus custom wooden crating for ultra-fragile antiques.",
          ar: "دعامات فوم قوية لحماية زوايا الرخام والمرايا الكبيرة مع إمكانية تصنيع صناديق خشبية مخصصة للتحف النادرة.",
        },
      },
    ],
    workflowHeading: {
      en: "Systematic Room-By-Room Packing Workflow",
      ar: "آلية عمل فريق التغليف غرفة بغرفة",
    },
    workflow: [
      {
        step: "01",
        title: { en: "Sorting & Categorization", ar: "الفرز والتصنيف المسبق" },
        desc: {
          en: "Fragile crystal, kitchen porcelain, and heavy books are separated into dedicated packing zones.",
          ar: "فرز المقتنيات القابلة للكسر عن الملابس والكتب وتجهيز مستلزمات كل فئة لتعبئتها بشكل آمن.",
        },
      },
      {
        step: "02",
        title: { en: "Individual Item Cushioning", ar: "تغليف القطع الفردية" },
        desc: {
          en: "Each mug, plate, and ornament is wrapped individually in newsprint paper and bubble sheets before boxing.",
          ar: "تغليف كل كأس وصحن وتحفة بالورق العازل والفقاعات الهوائية قبل وضعها داخل الكراتين المقواة.",
        },
      },
      {
        step: "03",
        title: { en: "Carton Sealing & Labeling", ar: "إحكام الإغلاق والترميز" },
        desc: {
          en: "Boxes are sealed with reinforced tape and color-coded by room (e.g., Kitchen, Master Bed, Living).",
          ar: "إغلاق الصناديق بأشرطة لاصقة متينة ووضع ملصق واضح يوضح اسم الغرفة لتسهيل التوزيع بالمسكن الجديد.",
        },
      },
      {
        step: "04",
        title: { en: "Furniture Edge Armor", ar: "تدريع أطراف الأثاث" },
        desc: {
          en: "All wood and metal furniture corners are capped with shock-absorbing foam before loading.",
          ar: "تثبيت زوايا الفوم والكرتون المقوى على حواف الأثاث لمنع الاحتكاك بجدران ومداخل الأبواب.",
        },
      },
    ],
    benefitsHeading: {
      en: "Advantages of Professional Packing",
      ar: "فوائد طلب خدمة التغليف الاحترافي من شركتنا",
    },
    benefits: {
      en: [
        "Eliminates hours of tedious DIY packing before your moving date",
        "Zero breakage record on dishes, glasses, and delicate kitchenware",
        "Thermal barrier prevents heat damage to electronics and leather upholstery",
        "Clean, hygienic mattress and sofa covers prevent stains during transit",
        "Unpacking and carton removal service available upon delivery",
      ],
      ar: [
        "توفير عشرات الساعات من الجهد والتعب في تجميع المقتنيات قبل يوم النقل",
        "سجل مثالي بنسبة 0% كسر للأطقم الزجاجية وأواني المطبخ الحساسة",
        "عزل حراري يمنع تلف الشاشات والأجهزة الإلكترونية والجلديات من شمس الرياض",
        "أكياس مخصصة ونظيفة للمراتب والمفروشات تضمن بقاءها معقمة وجديدة",
        "إمكانية تفريغ الكراتين وإزالة المخلفات بالكامل بعد اكتمال النقل بالمنزل الجديد",
      ],
    },
    faqsHeading: {
      en: "Frequently Asked Questions About Packing",
      ar: "أسئلة شائعة حول خدمات التغليف بالرياض",
    },
    faqs: [
      {
        q: {
          en: "Can I buy moving boxes and packing rolls without hiring a truck?",
          ar: "هل يمكنني شراء كراتين ومواد التغليف فقط دون حجز دينا؟",
        },
        a: {
          en: "Yes, we deliver bundles of heavy-duty boxes, bubble wrap rolls, and tape directly to your home in Riyadh.",
          ar: "نعم بكل تأكيد، نوفر باقات بيع وتوصيل كراتين العفش ورولات الفقاعات والشريط اللاصق لباب منزلك في أي حي بالرياض.",
        },
      },
      {
        q: {
          en: "How do you protect delicate porcelain and crystal chandeliers?",
          ar: "كيف يتم حماية أطقم الصيني والنجف الكريستال أثناء النقل؟",
        },
        a: {
          en: "We disassemble hanging crystals, wrap each part in bubble foam, and pack them in reinforced double-wall boxes with foam beads.",
          ar: "نقوم بفك حبات الكريستال والقطع الزجاجية وتغليف كل قطعة بالفقاعات الهوائية ووضعها في كراتين مبطنة بالفوم لمنع أي ارتطام.",
        },
      },
      {
        q: {
          en: "What packing materials do you use in Riyadh's summer heat?",
          ar: "ما هي مواد التغليف المستخدمة لحماية الأثاث في حرارة صيف الرياض؟",
        },
        a: {
          en: "We use 5-layer thermal bubble wrap, 60-micron stretch film, corrugated cardboard rolls, and thick felt blankets inside insulated Dyna trucks.",
          ar: "نستخدم رولات فقاعات حرارية 5 طبقات، نايلون استرتش 60 ميكرون، كرتون مموج، ولباد قماشي سميك.",
        },
      },
      {
        q: {
          en: "Can you deliver packing cartons to our home before moving day?",
          ar: "هل يمكنكم توصيل الكراتين الفارغة للمنزل قبل يوم النقل؟",
        },
        a: {
          en: "Yes, we can deliver double-wall cartons, tape, and bubble rolls ahead of time if you prefer packing personal items yourself.",
          ar: "نعم، يمكننا توصيل الكراتين المقواة والشطرطون ورولات الفقاعات مسبقاً إذا رغبتم بتعبئة الأغراض الشخصية.",
        },
      },
      {
        q: {
          en: "Do you provide hanging wardrobe boxes for formal clothes?",
          ar: "هل توفرون كراتين ملابس معلقة للثياب والفساتين الرسمية؟",
        },
        a: {
          en: "Yes, our villa and full-packing packages include tall wardrobe boxes with steel hanging bars so clothes stay wrinkle-free.",
          ar: "نعم، تشمل باقات التغليف الكاملة كراتين ملابس طولية بعلاقات معدنية لحفظ الملابس بدون تجعد.",
        },
      },
    ],
    pricingNote: {
      en: "Full packing service starts from 200 SAR depending on apartment size and carton quantity required.",
      ar: "تبدأ أسعار خدمة التغليف الشامل من 200 ريال حسب مساحة المسكن وكمية الكراتين ومواد التغليف المستهلكة.",
    },
  },

  "commercial-office-relocation": {
    slug: "commercial-office-relocation",
    metaTitle: {
      en: "Office & Corporate Relocation Riyadh | Fast Commercial Movers",
      ar: "نقل مكاتب وشركات بالرياض | نقل مؤسسات وأجهزة وخوادم بدون تعطيل العمل",
    },
    metaDescription: {
      en: "Trusted commercial moving company in Riyadh. Office shifting, conference furniture, server racks, IT equipment, archives, and workstation relocation with weekend scheduling.",
      ar: "أفضل شركة نقل مكاتب وشركات ومؤسسات بالرياض. نقل محطات العمل، طاولات الاجتماعات، السيرفرات والأجهزة الحساسة، وأرشيف الملفات في العطلات دون تعطيل العمل.",
    },
    metaKeywords: {
      en: "office relocation riyadh, corporate movers riyadh, commercial moving riyadh, it server moving riyadh, business shifting riyadh",
      ar: "نقل مكاتب بالرياض, نقل شركات بالرياض, شركة نقل اثاث مكاتب, نقل خوادم وسيرفرات الرياض, نقل مؤسسات تجارية",
    },
    heroBadge: {
      en: "Corporate & Enterprise Relocation Specialists",
      ar: "متخصصون في نقل الشركات والمؤسسات بالرياض",
    },
    heroTitle: {
      en: "Office & Commercial Relocation in Riyadh",
      ar: "نقل المكاتب والشركات والمؤسسات التجارية بالرياض",
    },
    heroSubtitle: {
      en: "Seamless corporate moves engineered for zero downtime. Weekend and overnight shifting for workstations, IT infrastructure, executive suites, and confidential archives.",
      ar: "حلول انتقال تجارية متطورة مصممة خصيصاً لضمان استمرارية أعمال شركتك دون أي توقف؛ مع توفير جداول عمل مرنة في عطلات نهاية الأسبوع وساعات المساء.",
    },
    image: "/images/service-commercial.jpg",
    overviewHeading: {
      en: "Zero Downtime Corporate Relocation Across Riyadh's Business Hubs",
      ar: "نقل تجاري متكامل يضمن استمرار أعمالك في قلب الرياض",
    },
    overviewText: {
      en: [
        "In fast-paced business districts like King Abdullah Financial District (KAFD), Al Olaya, and along King Fahd Road, commercial downtime equals lost revenue. Riyadh Packers Movers understands the rigorous operational requirements of corporate and government entities.",
        "We assign a dedicated Corporate Move Project Manager who prepares an asset tagging plan, coordinates building freight elevators, and oversees our technical team as they systematically dismantle cubicles, crate IT workstations, and transport file repositories.",
      ],
      ar: [
        "في المراكز المالية والتجارية الحيوية بالرياض مثل مركز الملك عبد الله المالي (KAFD)، وحي العليا، ومحور طريق الملك فهد، يعتبر توقف الأعمال خسارة مباشرة. لذلك نتفهم متطلبات الشركات والمؤسسات الحكومية والخاصة عند تغيير مقارها.",
        "نخصص لكل مشروع نقل تجاري مدير عمليات يتولى تخطيط ترقيم الأصول، وتنسيق استخدام مصاعد الخدمات مع إدارة الأبراج، والإشراف على فك محطات العمل (Workstations)، ونقل الخوادم وأرشيفات الملفات بكل سرية ودقة.",
      ],
    },
    featuresHeading: {
      en: "Corporate Moving Capabilities",
      ar: "ما نقدمه في خدمات النقل المكتبي والتجاري",
    },
    features: [
      {
        title: {
          en: "Modular Workstation & Cubicle Relocation",
          ar: "فك وتركيب قواطع ومكاتب الموظفين",
        },
        desc: {
          en: "Fast dismantling and re-erection of multi-pod office workstations, acoustic screens, and cable raceways.",
          ar: "تفكيك مكاتب الموظفين المشتركة والقواطع الجدارية وإعادة تركيبها وتوصيل مسارات الكابلات بدقة متناهية.",
        },
      },
      {
        title: {
          en: "Server & IT Asset Packaging",
          ar: "تغليف السيرفرات وأجهزة الكمبيوتر الحساسة",
        },
        desc: {
          en: "Anti-static bubble wrap and impact-resistant flight cases for server blades, monitors, desktop towers, and routers.",
          ar: "استخدام فقاعات مضادة للشحنات الاستاتيكية وصناديق فوم مبطنة لنقل السيرفرات والشاشات ووحدات الطاقة دون أدنى خطر.",
        },
      },
      {
        title: {
          en: "Coded Archive & Confidential File Transport",
          ar: "نقل الأرشيف والملفات السرية بترميز رقمي",
        },
        desc: {
          en: "Numbered security-sealed cartons ensuring strict filing order and document confidentiality throughout the move.",
          ar: "صناديق كرتونية مرقمة ومختومة بأقفال أمان لضمان الحفاظ على ترتيب الملفات وسرية بيانات العملاء وسجلات الشركة.",
        },
      },
      {
        title: {
          en: "Executive Boardroom Furniture Moving",
          ar: "نقل طاولات الاجتماعات والمكاتب الفاخرة",
        },
        desc: {
          en: "Heavy conference tables, ergonomic leather seating, and executive credenzas protected with thick furniture blankets.",
          ar: "عناية خاصة بطاولات الاجتماعات الكبرى المصنوعة من الخشب الطبيعي، والرخام، ومكاتب الإدارة العليا الفاخرة.",
        },
      },
    ],
    workflowHeading: {
      en: "Structured Commercial Relocation Protocol",
      ar: "خطة العمل المنظمة لنقل الشركات دون توقف",
    },
    workflow: [
      {
        step: "01",
        title: { en: "Site Survey & Inventory Plan", ar: "المعاينة ووضع خطة الترقيم" },
        desc: {
          en: "Detailed floor plan mapping identifying every desk, computer, and office department.",
          ar: "رسم مخطط هندسي للمقر الحالي والجديد وتخصيص كود تعريفي لكل مكتب وقسم لضمان سرعة التوزيع.",
        },
      },
      {
        step: "02",
        title: { en: "Weekend / Night Execution", ar: "التنفيذ في الإجازة الأسبوعية" },
        desc: {
          en: "Moving takes place Thursday afternoon through Saturday night, so your staff resumes work on Sunday morning.",
          ar: "بدء العمل عصر الخميس أو الجمعة لإنهاء النقل والتركيب بالكامل قبل صباح الأحد ليباشر الموظفون عملهم دون تأخير.",
        },
      },
      {
        step: "03",
        title: { en: "Dedicated Dyna Fleet Convoys", ar: "شاحنات دينا مخصصة للشركات" },
        desc: {
          en: "Multiple closed Dyna trucks operating simultaneously for fast high-volume transit across Riyadh.",
          ar: "تسيير أسطول سيارات دينا في رحلات متزامنة لنقل كافة أثاث الشركة في وقت قياسي.",
        },
      },
      {
        step: "04",
        title: { en: "Setup & Debris Clearance", ar: "إعادة التركيب وتسليم المقر نظيفاً" },
        desc: {
          en: "Workstations assembled, chairs positioned, and all packaging materials removed immediately.",
          ar: "تركيب المكاتب والكراسي في مواقعها المحددة بالمخطط وإزالة كافة مخلفات الكرتون ليصبح المقر جاهزاً للافتتاح.",
        },
      },
    ],
    benefitsHeading: {
      en: "Why Riyadh Enterprises Choose Us",
      ar: "مزايا خدمة نقل المكاتب من شركتنا",
    },
    benefits: {
      en: [
        "Certified commercial movers compliant with commercial tower safety regulations",
        "Official tax invoices (ZATCA e-invoicing compliant with VAT)",
        "Dedicated corporate project coordinator available 24/7 on WhatsApp & phone",
        "Flexible weekend, holiday, and late-night relocation scheduling",
        "Confidentiality non-disclosure agreements (NDAs) signed upon request",
      ],
      ar: [
        "طاقم عمل ملتزم بأنظمة الأمن والسلامة المعتمدة في الأبراج والمجمعات التجارية بالرياض",
        "إصدار فواتير ضريبية إلكترونية معتمدة من هيئة الزكاة والضريبة والجمارك (فاتورة ZATCA)",
        "مدير مشروع مخصص يتابع معك خطوة بخطوة عبر الواتساب والاتصال حتى استلام المقر",
        "مرونة كاملة في مواعيد العمل المسائية وعطلات نهاية الأسبوع والإجازات الرسمية",
        "توقيع اتفاقيات سرية معلومات (NDA) لحماية خصوصية وثائق وأصول شركتك",
      ],
    },
    faqsHeading: {
      en: "Commercial Shifting Inquiries",
      ar: "أسئلة شائعة حول نقل المكاتب والمؤسسات",
    },
    faqs: [
      {
        q: {
          en: "Can you relocate an office with 50+ workstations over a single weekend?",
          ar: "هل يمكنكم نقل مقر شركة يضم أكثر من 50 مكتباً خلال عطلة نهاية أسبوع واحدة؟",
        },
        a: {
          en: "Yes, we deploy multiple moving crews and trucks concurrently to guarantee you are fully ready to operate on Sunday.",
          ar: "نعم بالتأكيد، نوزع فرق عمل متعددة تعمل بالتوازي لضمان فك ونقل وتركيب المقر بالكامل لتكون جاهزاً للعمل صباح الأحد.",
        },
      },
      {
        q: {
          en: "Do you supply IT computer boxes and anti-static bubble wrap?",
          ar: "هل توفرون كراتين خاصة لأجهزة الكمبيوتر وبلاستيك مانع للشحنات؟",
        },
        a: {
          en: "Yes, we provide specialized anti-static bubble bags, monitor protective covers, and padded keyboard/mouse packaging.",
          ar: "نعم، نوفر أكياساً فقاعية مخصصة للأجهزة الإلكترونية وأغطية لحماية شاشات الكمبيوتر ولوحات المفاتيح بأمان.",
        },
      },
      {
        q: {
          en: "Can you relocate offices overnight or on Fridays to avoid business downtime?",
          ar: "هل تنفذون نقل المكاتب والشركات ليلاً أو يوم الجمعة لتجنب تعطيل العمل؟",
        },
        a: {
          en: "Yes, our commercial division operates 24/7 and specializes in overnight and weekend office moves along King Fahd Rd, Olaya, and KAFD.",
          ar: "نعم، نعمل على مدار 24 ساعة وننفذ نقل الشركات ليلاً أو يوم الجمعة في العليا وكافد وطريق الملك فهد دون أي توقف للعمل.",
        },
      },
      {
        q: {
          en: "Do you coordinate service-elevator bookings and loading-bay permits in towers?",
          ar: "هل تنسقون تصاريح التحميل ومصاعد الخدمة في الأبراج التجارية؟",
        },
        a: {
          en: "Yes, we submit driver IDs, truck registration plates, and protective floor/elevator padding to satisfy building management rules.",
          ar: "نعم، نوفر بيانات السائقين واللوحات وحمايات المصاعد والأرضيات مسبقاً وفق اشتراطات إدارة الأبراج.",
        },
      },
      {
        q: {
          en: "How do you keep archive files and department desks organized?",
          ar: "كيف تضمنون ترتيب ملفات الأرشيف ومكاتب الأقسام عند النقل؟",
        },
        a: {
          en: "We use color-coded department labels and sealed archive crates so every desk, chair, and file cabinet lands in its exact new room.",
          ar: "نستخدم ملصقات ملونة ومرقمة حسب القسم وصناديق أرشيف مغلقة لضمان وضع كل مكتب وملف في مكانه الصحيح.",
        },
      },
    ],
    pricingNote: {
      en: "Commercial relocation projects are priced through a formal itemized quote after a quick on-site or video survey.",
      ar: "يتم تسعير مشاريع نقل المكاتب عبر عرض سعر رسمي ومفصل بعد إجراء معاينة سريعة للمقر أو استلام كشف الأصول.",
    },
  },

  "ac-installation-removal": {
    slug: "ac-installation-removal",
    metaTitle: {
      en: "Split AC Disconnection & Installation Riyadh | HVAC Technicians",
      ar: "فك وتركيب مكيفات سبليت بالرياض | فني تكييف وغسيل وتعبئة فريون",
    },
    metaDescription: {
      en: "Expert split and window AC uninstallation, relocation, and installation services in Riyadh. Copper pipe extensions, Freon gas top-up, deep coil washing, and cooling testing.",
      ar: "فني فك وتركيب مكيفات سبليت وشباك ودولابي في الرياض. فحص وتعبئة غاز الفريون الأمريكي، تمديد النحاس المعزول، تنظيف الفلاتر، وضمان التبريد 100%.",
    },
    metaKeywords: {
      en: "split ac installation riyadh, ac uninstallation riyadh, hvac technician riyadh, freon gas topup riyadh, ac moving riyadh",
      ar: "فك وتركيب مكيفات سبليت بالرياض, فني تكييف بالرياض, تعبئة فريون مكيف سبليت, نقل مكيفات بالرياض, غسيل مكيفات سبليت",
    },
    heroBadge: {
      en: "Certified HVAC Relocation Specialists",
      ar: "فنيو تكييف وتبريد معتمدون بالرياض",
    },
    heroTitle: {
      en: "Split AC Disconnection, Installation & Servicing",
      ar: "فك وتركيب وصيانة مكيفات السبلت بالرياض",
    },
    heroSubtitle: {
      en: "Don't let amateur movers damage your expensive air conditioning units. Our licensed technicians safely pump-down refrigerant, disconnect copper piping, transport, and re-install with cooling performance guaranteed.",
      ar: "حافظ على كفاءة تكييف منزلك وتجنب تسريب الفريون؛ نوفر فنيين متخصصين لفك المكيفات مع حبس الغاز داخل الوحدة، ونقلها وإعادة تركيبها وتمديد النحاس مع الضمان.",
    },
    image: "/images/service-ac.jpg",
    overviewHeading: {
      en: "Protect Your AC Compressors and Freon Levels During Moving",
      ar: "حماية تامة لكمبروسر المكيف ومنع تسريب غاز الفريون أثناء النقل",
    },
    overviewText: {
      en: [
        "In Riyadh's scorching summers, functional air conditioning is not a luxury—it is an absolute necessity. When moving, untrained crews often vent refrigerant into the atmosphere, kink copper tubing, or crack condensate drain lines, leading to costly compressor replacements.",
        "Riyadh Packers Movers integrates certified HVAC technicians into every move. We use a professional 'pump-down' procedure to lock the Freon into the outdoor condenser, seal all pipe ends against Riyadh road dust, and properly vacuum and pressure-test the lines upon re-installation.",
      ],
      ar: [
        "في ظل أجواء الرياض الحارة خلال أشهر الصيف، يعد التكييف شريان الحياة في كل مسكن. وعند الاستعانة بعمالة غير فنية لفك المكيف، غالباً ما يتم تفريغ غاز الفريون بالكامل أو ثني الأنابيب النحاسية وتكسير مواسير الصرف، مما يكلفك مبالغ باهظة لاحقاً.",
        "لذلك نضم في طاقمنا فنيي تبريد وتكييف معتمدين يتبعون بروتوكول علمي لحبس غاز الفريون داخل الكمبروسر قبل الفك، وسد فتحات النحاس لمنع دخول الغبار، ثم إعادة التركيب وضغط المواسير والتأكد من برودة التكييف قبل المغادرة.",
      ],
    },
    featuresHeading: {
      en: "HVAC Moving & Installation Capabilities",
      ar: "خدمات التكييف الشاملة التي نقدمها",
    },
    features: [
      {
        title: {
          en: "Freon Pump-Down & Refrigerant Recovery",
          ar: "حبس غاز الفريون الاحترافي",
        },
        desc: {
          en: "We lock 100% of the existing R410A / R22 gas inside the outdoor compressor unit before disconnecting lines.",
          ar: "حبس غاز الفريون بالكامل داخل الوحدة الخارجية لتوفير تكلفة تعبئة الغاز عليك في المسكن الجديد.",
        },
      },
      {
        title: {
          en: "Copper Piping Extension & Insulation",
          ar: "تمديد وعزل المواسير النحاسية",
        },
        desc: {
          en: "South Korean high-grade copper pipe installation with thick Armaflex insulation that prevents sweating and water leaks.",
          ar: "تركيب وتمديد مواسير النحاس الكوري الأصلي وعزلها حرارياً لحماية الجدران من تنقيط المياه.",
        },
      },
      {
        title: {
          en: "Pressure Testing & Freon Top-Up",
          ar: "فحص الضغط وتعبئة الفريون الأمريكي",
        },
        desc: {
          en: "Gauge testing line pressures and recharging high-purity American R410A refrigerant if lines require extension.",
          ar: "فحص ضغط الغاز بساعات القياس الدقيقة وتزويد الفريون الأمريكي الأصلي لضمان برودة فائقة.",
        },
      },
      {
        title: {
          en: "Outdoor Unit Wall & Roof Brackets",
          ar: "تثبيت كراسي وقواعد الوحدات الخارجية",
        },
        desc: {
          en: "Heavy-duty anti-vibration steel brackets anchored securely to concrete walls, parapets, or rooftop pads.",
          ar: "تركيب كراسي حديدية مجلفنة ومثبتة بمسامير صلب لمنع اهتزاز وضوضاء الوحدة الخارجية في الأسطح والواجهات.",
        },
      },
    ],
    workflowHeading: {
      en: "4-Phase AC Relocation Protocol",
      ar: "مراحل فك ونقل وتركيب مكيفات السبلت",
    },
    workflow: [
      {
        step: "01",
        title: { en: "Gas Pump-Down", ar: "حبس الغاز وفصل الكهرباء" },
        desc: {
          en: "Running the unit to force all refrigerant into the condenser and closing the service valves tightly.",
          ar: "تشغيل المكيف وإغلاق محابس الفريون لحبس الغاز تماماً داخل الكمبروسر وفصل التيار الكهربائي بأمان.",
        },
      },
      {
        step: "02",
        title: { en: "Safe Disconnection & Capping", ar: "الفك وسد فتحات النحاس" },
        desc: {
          en: "Disconnecting flared copper fittings and taping open valves to eliminate moisture and desert dust contamination.",
          ar: "فك صواميل النحاس وتغطية فتحات المواسير بأغطية محكمة تمنع دخول أي أتربة أو شوائب إلى دورة التبريد.",
        },
      },
      {
        step: "03",
        title: { en: "Re-Mounting & Flaring", ar: "التثبيت وتوصيل النحاس" },
        desc: {
          en: "Mounting the indoor unit level on its plate, drilling wall sleeves, and flaring copper joints leak-free.",
          ar: "تثبيت مسطرة الوحدة الداخلية بميزان الماء وتخريم الجدار وتوصيل المواسير النحاسية بدون أي تهريب.",
        },
      },
      {
        step: "04",
        title: { en: "Vacuuming & Cold Air Testing", ar: "تفريغ الهواء واختبار التبريد" },
        desc: {
          en: "Vacuum pump removes non-condensables before releasing gas; temperature drop across coils is measured.",
          ar: "عمل فاكيوم لسحب الرطوبة من المواسير ثم فتح محابس الفريون وقياس درجة التبريد للتأكد من كفاءة العمل.",
        },
      },
    ],
    benefitsHeading: {
      en: "Why Use Our AC Technicians During Your Move?",
      ar: "مميزات فنيي التكييف في شركة الرياض",
    },
    benefits: {
      en: [
        "Certified HVAC specialists eliminate the hassle of coordinating separate external technicians",
        "Save hundreds of riyals by avoiding refrigerant loss through our proven pump-down process",
        "Original American R410A / R22 refrigerant used for any needed top-ups",
        "100% Cooling performance guarantee backed by post-installation inspection",
        "Drainage slope verification ensures no indoor water dripping on walls or furniture",
      ],
      ar: [
        "فني تكييف مرافق لطاقم النقل يغنيك عن عناء البحث عن فنيين خارجيين والتنسيق معهم",
        "توفير مئات الريالات من خلال حماية غاز الفريون من التسرب أثناء الفك",
        "استخدام فريون أمريكي أصلي ذو جودة عالية في حال استلزمت المواسير التعبئة",
        "ضمان معتمد على التبريد وعدم وجود أي تسريب للماء أو الغاز بعد التركيب",
        "وزن مزاريب الصرف الداخلي لضمان تصريف الماء للخارج دون أي تنقيط على الجدران",
      ],
    },
    faqsHeading: {
      en: "Common AC Moving Questions",
      ar: "أسئلة شائعة حول فك وتركيب المكيفات",
    },
    faqs: [
      {
        q: {
          en: "Will I lose the Freon gas when you move my split AC?",
          ar: "هل سأفقد غاز الفريون عند فك المكيف ونقله؟",
        },
        a: {
          en: "No! Our technicians pump down and lock the gas inside the outdoor condenser before disconnecting pipes, preserving your charge.",
          ar: "لا، بفضل تقنية حبس الغاز (Pump-down) التي يطبقها فنيونا، يتم حجز 100% من الفريون داخل الوحدة الخارجية دون أي فقدان.",
        },
      },
      {
        q: {
          en: "What happens if the new bedroom requires longer copper pipes?",
          ar: "ماذا لو كانت الغرفة الجديدة تحتاج أمتاراً إضافية من النحاس؟",
        },
        a: {
          en: "Our trucks carry original South Korean copper pipes, insulation, and Freon to extend the lines seamlessly on-site.",
          ar: "سياراتنا مجهزة بنحاس كوري أصلي وعوازل حرارية، ونقوم بتمديد الأمتار الإضافية ولحامها بدقة وتزويد الفريون فوراً.",
        },
      },
      {
        q: {
          en: "How do you prevent Freon gas leakage during split AC removal?",
          ar: "كيف تمنعون تسرب غاز الفريون أثناء فك مكيفات السبليت؟",
        },
        a: {
          en: "Our HVAC technicians run a pump-down cycle to lock all R410A/R22 refrigerant inside the outdoor compressor before disconnecting copper lines.",
          ar: "يقوم فني التكييف بحبس غاز الفريون بالكامل داخل وحدة الكومبروسر الخارجية قبل فصل المواسير النحاسية.",
        },
      },
      {
        q: {
          en: "Do you also remove and reinstall window ACs and seal wall openings?",
          ar: "هل تفكون وتركبون مكيفات الشباك مع عزل الفتحات الجدارية؟",
        },
        a: {
          en: "Yes, we handle window AC removal, wooden frame adjustment, and foam weather-stripping at 80–120 SAR per unit.",
          ar: "نعم، نفك ونركب مكيفات الشباك مع ضبط الإطار الخشبي والعزل الحراري بسعر 80 إلى 120 ريال للوحدة.",
        },
      },
      {
        q: {
          en: "Can you clean and test cooling efficiency after installation?",
          ar: "هل تشمل الخدمة تنظيف الفلاتر وفحص كفاءة التبريد بعد التركيب؟",
        },
        a: {
          en: "Yes, every reinstalled split AC undergoes vacuum/pressure verification, drain-line testing, and thermostat cooling checks.",
          ar: "نعم، يتم فحص ضغط الفريون وتصريف المياه وكفاءة التبريد لكل مكيف بعد إعادة التركيب.",
        },
      },
    ],
    pricingNote: {
      en: "Split AC uninstallation + re-installation typically ranges between 150 to 250 SAR per unit depending on floor level and copper pipe requirements.",
      ar: "تكلفة فك وتركيب مكيف السبلت تتراوح عادة بين 150 إلى 250 ريال للمكيف الواحد حسب ارتفاع الطابق والحاجة لأمتار نحاس إضافية.",
    },
  },

  "intercity-moving": {
    slug: "intercity-moving",
    metaTitle: {
      en: "Intercity Moving from Riyadh to Jeddah & Dammam | KSA Relocation",
      ar: "نقل عفش من الرياض إلى جدة والدمام وكافة مدن المملكة | دينا بين المدن",
    },
    metaDescription: {
      en: "Long-distance furniture moving from Riyadh to Jeddah, Dammam, Khobar, Makkah, Madinah, Qassim, and Tabuk. Heavy-duty enclosed trucks, real-time tracking, and express door-to-door delivery.",
      ar: "شركة نقل عفش من الرياض إلى جدة، مكة، الدمام، الخبر، القصيم، المدينة، وتبوك. شاحنات دينا مقفلة مجهزة للسفر الطويل، تثبيت محكم للأثاث، وتوصيل سريع من الباب للباب.",
    },
    metaKeywords: {
      en: "moving from riyadh to jeddah, moving riyadh to dammam, intercity movers saudi arabia, long distance relocation ksa, riyadh to khobar furniture moving",
      ar: "نقل عفش من الرياض الى جدة, نقل اثاث من الرياض الى الدمام, شركة نقل عفش بين المدن, شحن اثاث داخل السعودية, دينا نقل بين مدن المملكة",
    },
    heroBadge: {
      en: "Kingdom-Wide Long-Distance Moving Solutions",
      ar: "خدمات نقل العفش وشحن الأثاث بين كافة مدن المملكة",
    },
    heroTitle: {
      en: "Intercity Relocation Across Saudi Arabia",
      ar: "نقل العفش من الرياض إلى كافة مدن المملكة",
    },
    heroSubtitle: {
      en: "Daily scheduled departures from Riyadh to Western, Eastern, and Northern provinces. Safe door-to-door relocation with long-haul heavy-duty Dyna trucks, tie-down anchoring, and dedicated transit coordinators.",
      ar: "رحلات يومية منتظمة من الرياض إلى جدة، ومكة المكرمة، والدمام، والخبر، والقصيم، والمدينة المنورة، وتبوك بشاحنات مقفلة وسائقين متمرسين مع التوصيل والتركيب حتى باب بيتك الجديد.",
    },
    image: "/images/service-intercity.jpg",
    overviewHeading: {
      en: "Reliable Long-Haul Furniture Transport Across Saudi Highways",
      ar: "نقل أثاث آمن لمسافات طويلة عبر شبكة الطرق السريعة بالمملكة",
    },
    overviewText: {
      en: [
        "Moving furniture across hundreds of kilometers of desert highways—such as the 950 km journey from Riyadh to Jeddah, or 400 km to Dammam—demands an entirely different level of structural preparation than intra-city moving. Road vibrations, temperature swings, and wind buffeting can ruin improperly packed furniture.",
        "Riyadh Packers Movers provides dedicated long-distance logistics. Our heavy closed Dyna trucks are equipped with double-thick cargo strap anchor points, thermal roof insulation, and GPS tracking. We also deploy crew members at your destination city to complete full unloading and reassembly.",
      ],
      ar: [
        "إن نقل العفش لمسافات تمتد لمئات الكيلومترات عبر الطرق السريعة بالمملكة (مثل طريق الرياض - جدة بطول 950 كم، أو طريق الرياض - الدمام بطول 400 كم) يتطلب تجهيزاً هندسياً فائق الدقة يختلف تماماً عن النقل الداخلي. فاهتزازات الطريق والرياح وحرارة الشمس كفيلة بإلحاق الضرر بالأثاث ما لم يتم تغليفه وتثبيته بأحدث الطرق.",
        "توفر شركتنا شاحنات دينا مجهزة خصيصاً لرحلات السفر الطويلة، مزودة بأحزمة شد هيدروليكية وعزل حراري كامل للأسقف والجوانب، مع توفير طاقم عمل متكامل في المدينة المستقبلة لتنزيل الأثاث وتركيبه في مسكنك الجديد.",
      ],
    },
    featuresHeading: {
      en: "Intercity Moving Routes & Capabilities",
      ar: "خطوط الرحلات اليومية والتجهيزات الميدانية",
    },
    features: [
      {
        title: {
          en: "Riyadh to Western Region (Jeddah, Makkah, Madinah)",
          ar: "من الرياض إلى المنطقة الغربية (جدة، مكة، المدينة)",
        },
        desc: {
          en: "Direct non-stop transit via Route 40 highway with 24 to 36-hour express delivery options.",
          ar: "رحلات منتظمة عبر طريق الحجاز السريع مع خيارات التوصيل السريع خلال 24 إلى 36 ساعة من التحميل.",
        },
      },
      {
        title: {
          en: "Riyadh to Eastern Province (Dammam, Khobar, Jubail)",
          ar: "من الرياض إلى المنطقة الشرقية (الدمام، الخبر، الجبيل)",
        },
        desc: {
          en: "Same-day or next-morning delivery via Route 65 with full unpacking at your Eastern province destination.",
          ar: "توصيل خلال نفس اليوم أو صباح اليوم التالي عبر طريق الرياض - الدمام السريع مع التركيب الكامل.",
        },
      },
      {
        title: {
          en: "Heavy-Duty Ratchet Anchoring System",
          ar: "نظام التثبيت المشدود بالأحزمة الهيدروليكية",
        },
        desc: {
          en: "Heavy steel-core ratchet straps lock every stack of furniture to the truck floor and sidewalls, neutralizing vibration.",
          ar: "تثبيت كل صف من الأثاث والكراتين بأحزمة شد قوية تمنع أي انزلاق أو حركة أثناء السرعات العالية ومطبات الطريق.",
        },
      },
      {
        title: {
          en: "Dedicated Transit Coordinator & Updates",
          ar: "متابعة وتحديثات مباشرة لمسار الشاحنة",
        },
        desc: {
          en: "You receive continuous WhatsApp updates on driver departure, rest stops, and arrival estimates at your destination.",
          ar: "تواصل مباشر مع مشرف النقل وتزويدك بتحديثات مستمرة حول موعد انطلاق الشاحنة وتوقيت وصولها الدقيق.",
        },
      },
    ],
    workflowHeading: {
      en: "4-Stage Intercity Moving Protocol",
      ar: "مراحل تنفيذ النقل بين المدن من الباب للباب",
    },
    workflow: [
      {
        step: "01",
        title: { en: "Heavy Export-Grade Packing", ar: "التغليف التصديري المكثف" },
        desc: {
          en: "Double-layer bubble wrap plus cardboard armor applied to all furniture to resist long highway transit friction.",
          ar: "تطبيق طبقات تغليف مضاعفة من الفقاعات والكرتون المقوى والاسترتش لحماية الأثاث من احتكاك السفر الطويل.",
        },
      },
      {
        step: "02",
        title: { en: "Engineered Truck Loading", ar: "التحميل الهندسي الموزون" },
        desc: {
          en: "Weight is distributed evenly across truck axles; mattresses and fragile items cushioned between solid bulkheads.",
          ar: "توزيع أوزان العفش بطريقة متوازنة على محاور الشاحنة وتثبيت الأجهزة الحساسة في منتصف الصندوق.",
        },
      },
      {
        step: "03",
        title: { en: "Safe Highway Transit", ar: "الرحلة السريعة والآمنة" },
        desc: {
          en: "Experienced commercial drivers operating fully licensed, insured, and safety-inspected long-haul vehicles.",
          ar: "سائقون محترفون ومرخصون يلتزمون بحدود السرعة وإرشادات السلامة على الطرق السريعة بالمملكة.",
        },
      },
      {
        step: "04",
        title: { en: "Destination Assembly", ar: "التنزيل والتركيب في المدينة الجديدة" },
        desc: {
          en: "Our destination crew unloads, rebuilds your bedrooms and majlis, and ensures you are comfortably settled.",
          ar: "تنزيل الأثاث في مدينتك الجديدة وإعادة تركيب غرف النوم والمطابخ والستائر وتسليم المسكن جاهزاً للسكن.",
        },
      },
    ],
    benefitsHeading: {
      en: "Why Choose Us for Relocating Outside Riyadh?",
      ar: "لماذا تختارنا لنقل أثاثك خارج الرياض؟",
    },
    benefits: {
      en: [
        "Daily scheduled trips to all major Saudi commercial and residential centers",
        "Direct point-to-point transit: your furniture is never mixed or transferred between trucks",
        "Comprehensive transit insurance and zero-damage commitment",
        "Destination carpentry crew provided in Jeddah, Dammam, Khobar, and Qassim",
        "Transparent flat-rate quotes covering fuel, tolls, packing, loading, and setup",
      ],
      ar: [
        "رحلات يومية منتظمة تربط الرياض بكافة مدن ومحافظات المملكة الرئيسية",
        "شحن مباشر من الباب للباب دون تفريغ أو تغيير للشاحنة في محطات وسيطة",
        "ضمان سلامة كامل على المنقولات طوال فترة السفر حتى اكتمال التسليم",
        "توفر نجارين وفنيين لإعادة التركيب في مدن الوصول (جدة، الدمام، الخبر، القصيم، إلخ)",
        "أسعار شاملة وثابتة تتضمن العمالة، مواد التغليف، الوقود، والفك والتركيب",
      ],
    },
    faqsHeading: {
      en: "Intercity Moving FAQs",
      ar: "أسئلة شائعة حول نقل العفش بين مدن المملكة",
    },
    faqs: [
      {
        q: {
          en: "How long does a move from Riyadh to Jeddah or Dammam take?",
          ar: "كم تستغرق رحلة نقل العفش من الرياض إلى جدة أو الدمام؟",
        },
        a: {
          en: "Riyadh to Dammam takes approximately 6 to 8 hours; Riyadh to Jeddah takes approximately 18 to 24 hours including loading and delivery.",
          ar: "تستغرق رحلة الدمام والشرقية حوالي 6 إلى 8 ساعات، بينما تستغرق رحلة جدة ومكة ما بين 18 إلى 24 ساعة شاملة التحميل والتنزيل.",
        },
      },
      {
        q: {
          en: "Will my furniture be shared with other clients in the same truck?",
          ar: "هل يتم وضع أثاثي مع أثاث عميل آخر في نفس الشاحنة؟",
        },
        a: {
          en: "No, we provide dedicated private Dyna trucks exclusively for your household, guaranteeing zero mix-ups or delays.",
          ar: "لا، نوفر دينا خاصة ومستقلة لأثاثك بالكامل لضمان الخصوصية التامة وسرعة الوصول دون أي خلط أو تأخير.",
        },
      },
      {
        q: {
          en: "Do you offer return-trip discounts from Jeddah, Dammam, Qassim, or Abha to Riyadh?",
          ar: "هل توفرون خصومات رحلات العودة من جدة والدمام والقصيم وأبها إلى الرياض؟",
        },
        a: {
          en: "Yes! Our daily return-trip backhaul trucks save up to 25% on furniture moves heading back into Riyadh.",
          ar: "نعم! توفر رحلات العودة اليومية خصماً يصل إلى 25% عند النقل من جدة أو الدمام أو القصيم أو أبها إلى الرياض.",
        },
      },
      {
        q: {
          en: "How is furniture secured for 900+ km highway journeys across Saudi Arabia?",
          ar: "كيف يتم تثبيت الأثاث وحمايته لمسافات تتجاوز 900 كم بين المدن؟",
        },
        a: {
          en: "We use 5-layer thermal bubble wrap, felt blankets, double-wall cartons, and heavy ratchet straps anchored inside insulated 6m Dyna trucks.",
          ar: "نستخدم تغليفاً خماسياً بالفقاعات واللباد والكراتين المزدوجة مع أحزمة ربط مشدودة داخل دينا 6 متر معزولة.",
        },
      },
      {
        q: {
          en: "Are carpentry disassembly and reassembly at the destination city included?",
          ar: "هل تشمل الخدمة فك الأثاث في الرياض وإعادة تركيبه في المدينة الجديدة؟",
        },
        a: {
          en: "Yes, our crew dismantles bedrooms and kitchens in Riyadh and completes full reassembly upon arrival in Jeddah, Dammam, Qassim, Abha, or Al Kharj.",
          ar: "نعم، يقوم فريقنا بالفك في الرياض وإعادة التركيب الكامل عند الوصول إلى جدة أو الدمام أو القصيم أو أبها أو الخرج.",
        },
      },
    ],
    pricingNote: {
      en: "Intercity moving rates are calculated based on destination city and truck size. Call or WhatsApp 0530328860 for an instant fixed flat quote.",
      ar: "يتم تحديد أسعار النقل بين المدن بناءً على المدينة المستهدفة وحجم الشاحنة المطلوبة. اتصل بنا أو راسلنا واتساب للحصول على عرض سعر فوري.",
    },
  },
};
