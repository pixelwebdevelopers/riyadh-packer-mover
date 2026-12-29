"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Truck,
  ShieldCheck,
  Award,
  Sparkles,
  Phone,
  Clock,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { PageHero } from "@/components/PageHero";
import { PackingVideosSection } from "@/components/PackingVideosSection";
import { useLanguage } from "@/context/LanguageContext";

export const ServicesPageContent: React.FC = () => {
  const { lang, dir, localePath } = useLanguage();
  const phoneRaw = "966530328860";
  const phoneFormatted = "0530328860";

  const allServices = [
    {
      slug: "house-shifting-riyadh",
      href: "/house-shifting-riyadh",
      title: {
        en: "House Shifting in Riyadh (2027 Guide)",
        ar: "نقل عفش منازل بالرياض (دليل 2027)",
      },
      desc: {
        en: "Turnkey house shifting across Riyadh from 300 SAR. Enclosed Dyna trucks, IKEA/European carpentry, 5-layer packing & gated compound compliance.",
        ar: "خدمة نقل عفش منازل متكاملة بالرياض تبدأ من 300 ريال مع دينا مقفلة، نجارين محترفين، تغليف خماسي الطبقات، وتصاريح الكمباوندات.",
      },
      image: "/images/service-residential.jpg",
      tag: { en: "Most Requested", ar: "الأكثر طلباً" },
      features: {
        en: [
          "Transparent 2027 SAR rates from 300 SAR",
          "Apartments, villas & gated compounds",
          "Master carpentry & split AC transfer",
          "20–30 min dispatch across all 5 zones",
        ],
        ar: [
          "أسعار 2027 شفافة تبدأ من 300 ريال",
          "نقل الشقق والفلل والكمباوندات المغلقة",
          "فك وتركيب غرف النوم والمكيفات",
          "وصول سريع خلال 20–30 دقيقة بالرياض",
        ],
      },
    },
    {
      slug: "residential-moving",
      href: "/services/residential-moving",
      title: {
        en: "Apartment, Villa & Penthouse Moving",
        ar: "نقل عفش الشقق والفلل والقصور",
      },
      desc: {
        en: "Comprehensive household relocation across Riyadh. Room-by-room sorting, fragile item protection, and precise setup in your new home.",
        ar: "خدمة متكاملة لنقل أثاث الفلل والمنازل والقصور مع الترتيب والفرز الاحترافي لكل غرفة لضمان انتقال مريح وسلس.",
      },
      image: "/images/service-residential.jpg",
      tag: { en: "Most Popular", ar: "الأكثر طلباً" },
      features: {
        en: [
          "Master bedroom & majlis handling",
          "Padded protection for chandeliers & mirrors",
          "Doorframe & floor protective shielding",
          "Hydraulic lifters available on demand",
        ],
        ar: [
          "فك ونقل غرف النوم والمجالس والكنب",
          "حماية خاصة للتحف والنجف والمرايا",
          "تغطية الأرضيات ومداخل الأبواب لمنع الخدش",
          "رافعات هيدروليكية للأدوار العليا إن لزم",
        ],
      },
    },
    {
      slug: "furniture-assembly",
      title: {
        en: "Furniture Dismantling & Professional Assembly",
        ar: "فك وتركيب الأثاث والمطابخ والستائر",
      },
      desc: {
        en: "Master carpenters specialized in IKEA flat-pack, Middas, Italian bedroom sets, fitted kitchens, and wall bracket mounting.",
        ar: "طاقم نجارين محترفين لفك وتركيب أثاث ايكيا، والميداس، والمطابخ الجاهزة والتفصيل، وغرف النوم الإيطالية.",
      },
      image: "/images/service-assembly.jpg",
      tag: { en: "Expert Handymen", ar: "عمالة مدربة" },
      features: {
        en: [
          "Specialized cordless power tooling",
          "Zero damage disassembly & re-drilling",
          "Curtain, TV, and vanity mirror wall mounting",
          "Soft-close hinge & drawer track tuning",
        ],
        ar: [
          "معدات لاسلكية حديثة للفك دون تجريح الخشب",
          "وزن وضبط المفصلات ومسارات الأدراج",
          "تثبيت الستائر والشاشات واللوحات بالليزر",
          "تعديل وقص المطابخ لتلائم المقاسات الجديدة",
        ],
      },
    },
    {
      slug: "packing-services",
      title: {
        en: "Multi-Layer Protective Packing",
        ar: "التغليف الاحترافي المتعدد الطبقات",
      },
      desc: {
        en: "Heavy-duty 5-ply cartons, 3-layer bubble wrap rolls, thermal stretch film, and shock-absorbing foam corner armor.",
        ar: "حماية قصوى للأثاث والأجهزة باستخدام البلاستيك الفقاعي، الكرتون المقوى، الاسترتش الحراري، وفوم الزوايا العازل.",
      },
      image: "/images/service-packing.jpg",
      tag: { en: "Zero Damage", ar: "حماية قصوى" },
      features: {
        en: [
          "Calibrated boxes for kitchenware & books",
          "Custom screen & TV padded protective cases",
          "Dust & moisture-proof thermal wrap",
          "Labeling & inventory color-coding",
        ],
        ar: [
          "كراتين مقواة بأحجام مختلفة لكافة المقتنيات",
          "تغليف خاص للشاشات والأجهزة الكهربائية",
          "عزل تام ضد الغبار والحرارة وأشعة الشمس",
          "ترقيم الصناديق وكتابة المحتويات بدقة",
        ],
      },
    },
    {
      slug: "commercial-office-relocation",
      title: {
        en: "Office & Corporate Relocation",
        ar: "نقل الشركات والمكاتب والمؤسسات",
      },
      desc: {
        en: "Zero operational downtime commercial shifting for headquarters, branches, IT servers, and archives across Riyadh business hubs.",
        ar: "نقل مكاتب الشركات ومحطات العمل والخوادم والملفات الحساسة بأعلى درجات السرية والسرعة دون تعطيل سير العمل.",
      },
      image: "/images/service-commercial.jpg",
      tag: { en: "Corporate Grade", ar: "خدمة شركات" },
      features: {
        en: [
          "Weekend & late-night relocation slots",
          "Anti-static packaging for servers & PCs",
          "Coded numbering for confidential archives",
          "Dedicated corporate move project manager",
        ],
        ar: [
          "تنفيذ في عطلة نهاية الأسبوع لتفادي التعطيل",
          "تغليف مضاد للشحنات للسيرفرات والكمبيوترات",
          "نقل الأرشيف والوثائق بأرقام وأقفال سرية",
          "مدير مشروع مخصص يتابع التنفيذ خطوة بخطوة",
        ],
      },
    },
    {
      slug: "ac-installation-removal",
      title: {
        en: "Split AC Disconnection & Installation",
        ar: "فك وتركيب وغسيل مكيفات السبلت",
      },
      desc: {
        en: "Certified HVAC technicians for uninstallation with Freon pump-down, transport, re-fitting, copper extensions, and cooling testing.",
        ar: "فنيو تبريد وتكييف معتمدون لفك مكيفات السبلت مع حبس غاز الفريون ونقلها وتركيبها وتمديد النحاس مع الضمان.",
      },
      image: "/images/service-ac.jpg",
      tag: { en: "HVAC Specialists", ar: "فني تكييف" },
      features: {
        en: [
          "Freon pump-down preserves full charge",
          "Original Korean insulated copper piping",
          "Pressure testing & American gas top-up",
          "Anti-vibration outdoor mounting brackets",
        ],
        ar: [
          "حبس غاز الفريون داخل الوحدة لمنع فقدانه",
          "تمديد نحاس كوري أصلي مع العوازل الحرارية",
          "فحص ضغط الغاز وتزويد فريون أمريكي أصلي",
          "تثبيت كراسي وقواعد قوية للوحدات الخارجية",
        ],
      },
    },
    {
      slug: "intercity-moving",
      title: {
        en: "Intercity Moving Across Saudi Arabia",
        ar: "نقل العفش بين مدن المملكة",
      },
      desc: {
        en: "Daily departures from Riyadh to Jeddah, Dammam, Khobar, Makkah, Madinah, Qassim, and Tabuk with real-time tracking.",
        ar: "رحلات نقل يومية منتظمة من الرياض إلى جدة، الدمام، الخبر، مكة المكرمة، المدينة المنورة، القصيم، وتبوك بشاحنات مقفلة.",
      },
      image: "/images/service-intercity.jpg",
      tag: { en: "Kingdom-Wide", ar: "بين المدن" },
      features: {
        en: [
          "Dedicated enclosed long-haul Dyna trucks",
          "Heavy ratchet straps prevent transit shifting",
          "Direct door-to-door transit without reload",
          "Destination carpentry crew for reassembly",
        ],
        ar: [
          "دينا مغلقة ومؤمنة بالكامل لقطع المسافات الطويلة",
          "تثبيت محكم لمنع احتكاك الأثاث أثناء السفر",
          "توصيل مباشر من الباب للباب دون تغيير الشاحنة",
          "توفر نجارين لإعادة التركيب في مدينة الوصول",
        ],
      },
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      <PageHero
        breadcrumbItems={[
          {
            name: { en: "All Relocation Services", ar: "دليل خدمات نقل العفش" },
          },
        ]}
        badge={{
          en: "Comprehensive Moving Solutions in Riyadh",
          ar: "خدمات نقل أثاث متكاملة واحترافية في الرياض",
        }}
        title={{
          en: "Our Moving & Packing Services in Riyadh",
          ar: "دليل خدمات نقل وتغليف الأثاث بالرياض",
        }}
        subtitle={{
          en: "Tailored moving packages designed to make your relocation effortless, whether moving an apartment across the neighborhood or an entire corporate building across the Kingdom.",
          ar: "نوفر باقة شاملة من الخدمات الميدانية المصممة لتسهيل انتقالك دون أي عناء؛ من نقل الشقق والفلل وفك وتركيب الأثاث إلى التغليف الاحترافي وشحن الأثاث بين المدن.",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
        
        {/* Services Grid with Direct Links to Subpages */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {allServices.map((service) => (
            <div
              key={service.slug}
              className="bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1.5 hover:border-[#F5A623]"
            >
              <div>
                {/* Photo Thumbnail */}
                <div className="relative w-full h-56 bg-slate-100 overflow-hidden">
                  <Image
                    src={service.image}
                    alt={service.title[lang]}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#002B49]/70 via-transparent to-transparent opacity-85" />
                  
                  {/* Category Ribbon */}
                  <span className="absolute top-4 end-4 px-3 py-1 rounded-full text-xs font-black bg-[#F5A623] text-[#002B49] shadow-md">
                    {service.tag[lang]}
                  </span>
                </div>

                <div className="p-6 sm:p-7 space-y-4">
                  <h2 className="text-xl font-black text-slate-900 group-hover:text-[#002B49] transition-colors">
                    <Link href={localePath(service.href || `/services/${service.slug}`)}>
                      {service.title[lang]}
                    </Link>
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {service.desc[lang]}
                  </p>

                  <ul className="space-y-2 pt-2 border-t border-slate-100">
                    {service.features[lang].map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-2 text-xs text-slate-700">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="p-6 pt-0 space-y-2.5">
                <Link
                  href={localePath(service.href || `/services/${service.slug}`)}
                  className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#002B49] hover:bg-[#001D33] text-white text-xs font-black transition-all shadow-sm"
                >
                  <span>{lang === "ar" ? "تفاصيل الخدمة الكاملة" : "View Service Details"}</span>
                  {dir === "rtl" ? (
                    <ArrowLeft className="w-3.5 h-3.5" />
                  ) : (
                    <ArrowRight className="w-3.5 h-3.5" />
                  )}
                </Link>

                <a
                  href={`https://wa.me/${phoneRaw}?text=${encodeURIComponent(
                    lang === "ar"
                      ? `السلام عليكم، أرغب بحجز خدمة: ${service.title.ar}`
                      : `Hello, I want to book: ${service.title.en}`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-white text-xs font-bold transition-all shadow-xs"
                >
                  <WhatsAppIcon className="w-3.5 h-3.5 text-white" />
                  <span>{lang === "ar" ? "حجز مباشر عبر واتساب" : "Direct WhatsApp Booking"}</span>
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Structured 2027 Services Comparison Table & FAQs (SEO + AI Extraction) */}
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 shadow-sm space-y-6 overflow-hidden">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-[#002B49]">
              {lang === "ar"
                ? "مقارنة خدمات وأسعار نقل العفش بالرياض (2027)"
                : "2027 Riyadh Moving Services & Rate Comparison"}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              {lang === "ar"
                ? "نظرة شاملة على خدماتنا الأساسية، الوقت التقريبي، والأسعار بالريال السعودي."
                : "Quick overview of our core relocation services, typical duration, and SAR benchmarks."}
            </p>
          </div>
          {/* Mobile Service Matrix Cards */}
          <div className="md:hidden space-y-3">
            {[
              { slug: "residential-moving", name: { en: "Apartment Moving", ar: "نقل عفش شقق بالرياض" }, for: { en: "Studios, apartments & flats", ar: "الاستوديوهات والشقق والأدوار" }, dur: { en: "3–6 hrs", ar: "3–6 ساعات" }, rate: "300 – 950 SAR" },
              { slug: "furniture-assembly", name: { en: "Furniture & IKEA Carpentry", ar: "فك وتركيب الغرف وايكيا" }, for: { en: "Bedrooms, dressing rooms & kitchens", ar: "غرف النوم، الدريسنج والمطابخ" }, dur: { en: "1.5–4.5 hrs", ar: "1.5–4.5 ساعات" }, rate: "150 – 450 SAR" },
              { slug: "packing-services", name: { en: "5-Layer Protective Packing", ar: "التغليف الكرتوني والفقاعي" }, for: { en: "Glassware, marble, TVs & sofas", ar: "الأواني، الرخام، الشاشات والكنب" }, dur: { en: "1.5–4 hrs", ar: "1.5–4 ساعات" }, rate: "150 – 750 SAR" },
              { slug: "commercial-office-relocation", name: { en: "Office & Corporate Moving", ar: "نقل مكاتب وشركات" }, for: { en: "IT servers, desks & archives", ar: "السيرفرات والمكاتب والأرشيف" }, dur: { en: "3–8 hrs", ar: "3–8 ساعات" }, rate: "750 – 4,500+ SAR" },
              { slug: "ac-installation-removal", name: { en: "Split AC Removal & Setup", ar: "فك وتركيب مكيفات سبليت" }, for: { en: "Freon lock & copper line extensions", ar: "حبس الفريون وتمديد النحاس" }, dur: { en: "1–3 hrs", ar: "1–3 ساعات" }, rate: "120 – 180 SAR / unit" },
              { slug: "intercity-moving", name: { en: "Intercity Moving (KSA)", ar: "النقل بين مدن المملكة" }, for: { en: "Jeddah, Dammam, Qassim, Abha & Kharj", ar: "جدة، الدمام، القصيم، أبها والخرج" }, dur: { en: "1.5–16 hrs", ar: "1.5–16 ساعة" }, rate: "400 – 3,200 SAR" },
            ].map((row) => (
              <div key={row.slug} className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <Link href={`/services/${row.slug}`} className="text-sm font-black text-[#002B49] hover:text-[#F5A623]">
                    {row.name[lang]}
                  </Link>
                  <span className="shrink-0 px-2.5 py-1 rounded-lg bg-emerald-700 text-white text-xs font-black">
                    {row.rate}
                  </span>
                </div>
                <p className="text-xs text-slate-600">{row.for[lang]}</p>
                <p className="text-[11px] font-bold text-slate-500 pt-1 border-t border-slate-200">
                  {lang === "ar" ? "المدة التقريبية: " : "Duration: "}{row.dur[lang]}
                </p>
              </div>
            ))}
          </div>

          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-start border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="bg-[#002B49] text-white">
                  <th className="py-3 px-4 text-start font-bold rounded-ss-xl">{lang === "ar" ? "الخدمة" : "Service"}</th>
                  <th className="py-3 px-4 text-start font-bold">{lang === "ar" ? "الأكثر ملاءمة لـ" : "Best For"}</th>
                  <th className="py-3 px-4 text-start font-bold">{lang === "ar" ? "المدة التقريبية" : "Duration"}</th>
                  <th className="py-3 px-4 text-start font-bold rounded-se-xl">{lang === "ar" ? "السعر (ريال)" : "Starting Rate"}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {[
                  { slug: "residential-moving", name: { en: "Apartment Moving", ar: "نقل عفش شقق بالرياض" }, for: { en: "Studios, apartments & flats", ar: "الاستوديوهات والشقق والأدوار" }, dur: { en: "3–6 hrs", ar: "3–6 ساعات" }, rate: "300 – 950 SAR" },
                  { slug: "furniture-assembly", name: { en: "Furniture & IKEA Carpentry", ar: "فك وتركيب الغرف وايكيا" }, for: { en: "Bedrooms, dressing rooms & kitchens", ar: "غرف النوم، الدريسنج والمطابخ" }, dur: { en: "1.5–4.5 hrs", ar: "1.5–4.5 ساعات" }, rate: "150 – 450 SAR" },
                  { slug: "packing-services", name: { en: "5-Layer Protective Packing", ar: "التغليف الكرتوني والفقاعي" }, for: { en: "Glassware, marble, TVs & sofas", ar: "الأواني، الرخام، الشاشات والكنب" }, dur: { en: "1.5–4 hrs", ar: "1.5–4 ساعات" }, rate: "150 – 750 SAR" },
                  { slug: "commercial-office-relocation", name: { en: "Office & Corporate Moving", ar: "نقل مكاتب وشركات" }, for: { en: "IT servers, desks & archives", ar: "السيرفرات والمكاتب والأرشيف" }, dur: { en: "3–8 hrs", ar: "3–8 ساعات" }, rate: "750 – 4,500+ SAR" },
                  { slug: "ac-installation-removal", name: { en: "Split AC Removal & Setup", ar: "فك وتركيب مكيفات سبليت" }, for: { en: "Freon lock & copper line extensions", ar: "حبس الفريون وتمديد النحاس" }, dur: { en: "1–3 hrs", ar: "1–3 ساعات" }, rate: "120 – 180 SAR / unit" },
                  { slug: "intercity-moving", name: { en: "Intercity Moving (KSA)", ar: "النقل بين مدن المملكة" }, for: { en: "Jeddah, Dammam, Qassim, Abha & Kharj", ar: "جدة، الدمام، القصيم، أبها والخرج" }, dur: { en: "1.5–16 hrs", ar: "1.5–16 ساعة" }, rate: "400 – 3,200 SAR" },
                ].map((row) => (
                  <tr key={row.slug} className="hover:bg-slate-50">
                    <td className="py-3 px-4 font-bold text-[#002B49]">
                      <Link href={`/services/${row.slug}`} className="hover:text-[#F5A623] underline-offset-4 hover:underline">
                        {row.name[lang]}
                      </Link>
                    </td>
                    <td className="py-3 px-4 text-slate-600">{row.for[lang]}</td>
                    <td className="py-3 px-4 text-slate-600">{row.dur[lang]}</td>
                    <td className="py-3 px-4 font-black text-emerald-700">{row.rate}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Why Choose Our Relocation Standards Banner */}
        <PackingVideosSection
          variant="embedded"
          className="mb-16"
          badgeText={{
            en: "Real Field Execution",
            ar: "توثيق عملي لخدماتنا",
          }}
          titleText={{
            en: "See Our Moving & Packing Services in Action Across Riyadh",
            ar: "شاهد فريقنا أثناء تنفيذ خدمات تغليف ونقل الأثاث بالرياض",
          }}
          subtitleText={{
            en: "From villa sofas and IKEA wardrobes to fragile kitchenware, every moving package includes professional multi-layer wrapping.",
            ar: "من تغليف الكنب وغرف النوم إلى تأمين الزجاج والأجهزة، كل باقة نقل لدينا تشمل تغليفاً احترافياً متكاملاً.",
          }}
        />

        <div className="bg-[#002B49] text-white rounded-3xl p-8 sm:p-12 shadow-2xl relative overflow-hidden">
          <div className="max-w-3xl space-y-4 relative z-10">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold bg-[#F5A623] text-[#002B49]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{lang === "ar" ? "معايير السلامة والجودة" : "Highest Safety Standards"}</span>
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-white">
              {lang === "ar"
                ? "لماذا يفضل سكان الرياض التعامل معنا؟"
                : "Why Riyadh Residents Choose Riyadh Packers Movers?"}
            </h2>
            <p className="text-slate-200 text-xs sm:text-base leading-relaxed">
              {lang === "ar"
                ? "نلتزم بتقديم تجربة نقل راقية تلبي أعلى توقعاتك. أسطولنا من شاحنات دينا المقفلة، وطواقم النجارين المعتمدين، والتغليف الحراري يضمن حماية أثاثك 100% دون أي مفاجآت في الأسعار."
                : "We are committed to delivering an elite moving experience. Modern closed Dyna trucks, certified carpenters, and 3-layer bubble wrapping ensure your furniture arrives in pristine condition."}
            </p>

            <div className="pt-4 flex flex-wrap items-center gap-4">
              <a
                href={`tel:+${phoneRaw}`}
                className="inline-flex items-center gap-2 bg-[#F5A623] hover:bg-[#D98D10] text-[#002B49] font-black px-6 py-3.5 rounded-xl text-xs sm:text-sm shadow-md transition-all"
                dir="ltr"
              >
                <Phone className="w-4 h-4 fill-[#002B49]" />
                <span>{lang === "ar" ? `اتصل الآن: ${phoneFormatted}` : `Call: ${phoneFormatted}`}</span>
              </a>

              <Link
                href={localePath("/areas")}
                className="inline-flex items-center gap-2 bg-slate-900/80 hover:bg-slate-900 text-white font-bold px-6 py-3.5 rounded-xl text-xs sm:text-sm border border-slate-700 transition-all"
              >
                <Truck className="w-4 h-4 text-[#F5A623]" />
                <span>{lang === "ar" ? "تغطية أحياء الرياض" : "View Riyadh Districts"}</span>
              </Link>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
