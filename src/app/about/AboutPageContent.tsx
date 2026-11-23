"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  ShieldCheck,
  Award,
  Users,
  CheckCircle2,
  Clock,
  Truck,
  Sparkles,
  Phone,
  FileText,
  Building,
  HelpCircle,
  ChevronDown,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { Breadcrumb } from "@/components/Breadcrumb";
import { PageHero } from "@/components/PageHero";
import { useLanguage } from "@/context/LanguageContext";

export const AboutPageContent: React.FC = () => {
  const { lang } = useLanguage();
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const phoneRaw = "966530328860";
  const phoneFormatted = "0530328860";

  const pillars = [
    {
      icon: ShieldCheck,
      title: { en: "100% Written Safety Guarantee", ar: "ضمان سلامة مكتوب 100%" },
      desc: {
        en: "We accept full responsibility for your belongings from pickup to final setup. Zero scratch guarantee backed by multi-layer packaging and formal contractual commitments.",
        ar: "نتحمل المسؤولية الكاملة عن كافة المنقولات مع تقديم ضمان كتابي ضد أي خدش أو كسر بفضل مواد التغليف عالية الجودة والالتزام التعاقدي الصارم.",
      },
    },
    {
      icon: Users,
      title: { en: "Master Carpenters & Regular Crew", ar: "نجارون وعمالة نظامية مدربة" },
      desc: {
        en: "Experienced in complex IKEA, Italian, and modular kitchen systems. Every crew member is legally sponsored, background-checked, uniformed, and professionally supervised.",
        ar: "خبرة واسعة في فك وتركيب أثاث ايكيا والمطابخ والغرف الإيطالية. طاقم نظامي على كفالة الشركة يرتدي الزي الموحد ويتعامل بأعلى درجات الأمانة.",
      },
    },
    {
      icon: Truck,
      title: { en: "Weatherproof Enclosed Fleet", ar: "أسطول سيارات دينا مقفلة ومجهزة" },
      desc: {
        en: "Thermal roof panels, dust-sealed cargo boxes, and carpet-lined interiors shield your furniture from Riyadh's summer heat, dust storms, and road vibrations.",
        ar: "صناديق شاحنات معزولة حرارياً ومبطنة تحمي أثاثك تماماً من أشعة الشمس المباشرة، حرارة الصيف، وموجات الغبار والأتربة أثناء النقل.",
      },
    },
    {
      icon: Clock,
      title: { en: "Punctual 20–30 Min Response", ar: "انضباط وسرعة وصول قياسية" },
      desc: {
        en: "Vehicles stationed across Northern, Eastern, Western, and Central Riyadh arteries for rapid same-day dispatch and punctual appointment adherence.",
        ar: "سياراتنا متمركزة بالقرب من جميع المحاور السريعة في الرياض لضمان الوصول لموقعك خلال 20 إلى 30 دقيقة بموعدك المحدد دون أي تأخير.",
      },
    },
  ];

  const trustMetrics = [
    {
      value: "15+",
      label: { en: "Years Operating in Riyadh", ar: "عاماً من الخبرة في الرياض" },
    },
    {
      value: "850+",
      label: { en: "Annual Successful Moves", ar: "عملية نقل سنوية ناجحة" },
    },
    {
      value: "100%",
      label: { en: "Closed & Padded Dynas", ar: "شاحنات دينا مقفلة ومبطنة" },
    },
    {
      value: "24/7",
      label: { en: "Round-the-Clock Dispatch", ar: "خدمة متواصلة على مدار الساعة" },
    },
  ];

  const aboutFaqs = [
    {
      q: {
        en: "Is Riyadh Packers Movers a legally licensed moving company in Saudi Arabia?",
        ar: "هل شركة الرياض لنقل العفش مرخصة ونظامية في المملكة العربية السعودية؟",
      },
      a: {
        en: "Yes. We operate as a legally registered moving, transport, and logistics entity compliant with the Ministry of Commerce and Transport General Authority (TGA) standards in Riyadh. All our trucks hold official transport permits.",
        ar: "نعم، نعمل كمنشأة نقل عفش وخدمات لوجستية معتمدة ومرخصة وفقاً لمعايير وزارة التجارة والهيئة العامة للنقل في مدينة الرياض، وكافة شاحناتنا تحمل تصاريح نظامية.",
      },
    },
    {
      q: {
        en: "Are your laborers and master carpenters direct full-time company employees?",
        ar: "هل العمالة والنجارون نظاميون وعلى كفالة الشركة؟",
      },
      a: {
        en: "Yes. All our carpenters, technicians, and loading crew are full-time, legally sponsored personnel who undergo continuous training in modern flat-pack assembly, heavy appliance handling, and courteous customer communication.",
        ar: "نعم، كافة أفراد الطاقم من نجارين وفنيي تكييف وعمال تحميل هم كوادر نظامية مدربة تخضع لبرامج تدريب دورية في فك وتركيب الأثاث الحديث والتعامل الراقي مع العملاء.",
      },
    },
    {
      q: {
        en: "Do you provide a formal moving contract before commencing the job?",
        ar: "هل تقدمون عقداً أو إيصال استلام رسمي قبل بدء العمل؟",
      },
      a: {
        en: "Yes. We document all agreed inventory items, pickup and delivery locations, schedule commitments, and the final fixed price in a clear service agreement so both parties have full transparency.",
        ar: "نعم، نقوم بتوثيق كافة المنقولات المتفق عليها، وعناوين التحميل والتسليم، والوقت المحدد، والسعر الإجمالي النهائي لضمان أعلى درجات الشفافية والموثوقية.",
      },
    },
    {
      q: {
        en: "What is your compensation policy if an item incurs accidental damage?",
        ar: "ما هي سياستكم في حال حدوث أي تلف أو خدش مفاجئ أثناء النقل؟",
      },
      a: {
        en: "Under our 100% zero-damage policy, in the rare event of accidental scratching or damage caused by our team, we take immediate responsibility to repair the piece professionally through our workshop or provide fair financial compensation.",
        ar: "وفقاً لضمان السلامة المعتمد لدينا، في الحالة النادرة لحدوث أي خدش ناتج عن فريقنا، نتحمل المسؤولية الكاملة لإصلاح القطعة فوراً في ورشتنا المتخصصة أو تقديم تعويض مالي عادل.",
      },
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      <Breadcrumb
        items={[
          {
            name: { en: "About Us", ar: "من نحن" },
          },
        ]}
      />

      <PageHero
        badge={{
          en: "15+ Years Relocation Excellence in Riyadh",
          ar: "أكثر من 15 عاماً من الخبرة والريادة في نقل العفش بالرياض",
        }}
        title={{
          en: "About Riyadh Packers Movers",
          ar: "عن شركة الرياض لنقل وتغليف الأثاث",
        }}
        subtitle={{
          en: "Saudi Arabia's premier residential and corporate moving specialist. Combining master carpentry, industrial-strength packaging, and an all-enclosed fleet for worry-free relocation.",
          ar: "الخيار الأول والموثوق للعائلات والشركات في العاصمة الرياض؛ نجمع بين حرفية النجارة، متانة التغليف، وأحدث سيارات الدينا المقفلة لضمان تجربة انتقال لا مثيل لها.",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 sm:py-20 space-y-16">
        
        {/* Story & Image Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center bg-white rounded-3xl border border-slate-200 p-6 sm:p-12 shadow-sm">
          <div className="lg:col-span-6 relative">
            <div className="relative w-full h-[380px] sm:h-[460px] rounded-2xl overflow-hidden shadow-xl">
              <Image
                src="/images/crew-team.jpg"
                alt="Riyadh Movers Team"
                fill
                priority
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#002B49]/80 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 p-4 rounded-xl bg-[#001D33]/90 backdrop-blur-md text-white border border-slate-700/80">
                <p className="font-black text-sm text-[#F5A623]">
                  {lang === "ar" ? "طاقم عمل متكامل ونظامي" : "Uniformed & Background-Checked Crew"}
                </p>
                <p className="text-xs text-slate-300 mt-0.5">
                  {lang === "ar"
                    ? "نجارون محترفون، فنيو تكييف، وعمال تحميل مدربون على أعلى المستويات"
                    : "Carpenters, HVAC technicians, and trained handlers dedicated to zero-damage shifting."}
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-5 text-slate-700">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-[#002B49] text-xs font-bold border border-blue-200">
              <Award className="w-3.5 h-3.5 text-[#F5A623]" />
              <span>{lang === "ar" ? "منهجية العمل والاعتمادية" : "Professional Work Ethic"}</span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-black text-[#002B49] tracking-tight">
              {lang === "ar"
                ? "خبرة 15 عاماً في خدمة بيوت ومكاتب العاصمة الرياض"
                : "15 Years of Relocation Integrity in the Saudi Capital"}
            </h2>

            <p className="text-sm sm:text-base leading-relaxed text-slate-600">
              {lang === "ar"
                ? "تأسست شركة الرياض لنقل العفش لتلبية الطلب المتزايد على خدمات نقل راقية وآمنة تعتمد المعايير العالمية في التعامل مع الأثاث المنزلي والمكتبي الحساس. نحن ندرك أن أثاثك ليس مجرد أغراض، بل هو ذكرياتك واستثمارك المنزلي الثمين."
                : "Riyadh Packers Movers was founded to eliminate the stress, damages, and unpredictability traditionally associated with moving. We understand that your furniture represents your lifestyle, memories, and personal comfort."}
            </p>

            <p className="text-sm sm:text-base leading-relaxed text-slate-600">
              {lang === "ar"
                ? "على مدار عقد ونصف، طوّرنا بروتوكول نقل متكاملاً يبدأ من التغليف المزدوج والثلاثي باستخدام أفضل خامات البابلز والكرتون المقوى، مروراً بنجارين متخصصين في غرف النوم والمطابخ وايكيا، وانتهاءً بأسطول شاحنات دينا مقفلة ومكيفة لحماية الأثاث من غبار وحرارة شمس الرياض الحارقة."
                : "Over fifteen years, we engineered a rigorous protocol: master carpenters for bespoke and IKEA furniture, triple-layer bubble packaging to defeat heat and dust, and a specialized enclosed truck fleet operating 24 hours a day."}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <a
                href={`tel:+${phoneRaw}`}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#002B49] hover:bg-[#001D33] text-white font-bold text-sm shadow transition-all"
                dir="ltr"
              >
                <Phone className="w-4 h-4 text-[#F5A623]" />
                <span>{phoneFormatted}</span>
              </a>

              <a
                href={`https://wa.me/${phoneRaw}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-white font-bold text-sm shadow transition-all"
              >
                <WhatsAppIcon className="w-5 h-5 text-white" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>

        {/* Proven Statistics Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 bg-[#002B49] text-white p-8 rounded-3xl shadow-lg border border-blue-900/50">
          {trustMetrics.map((metric, idx) => (
            <div key={idx} className="text-center space-y-1">
              <div className="text-3xl sm:text-4xl font-black text-[#F5A623]">
                {metric.value}
              </div>
              <p className="text-xs sm:text-sm text-slate-300 font-medium">
                {metric.label[lang]}
              </p>
            </div>
          ))}
        </div>

        {/* 4 Pillars of Excellence */}
        <div className="space-y-6">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2 className="text-2xl sm:text-3xl font-black text-[#002B49]">
              {lang === "ar" ? "لماذا يفضل سكان الرياض خدماتنا؟" : "The Core Pillars of Our Standard"}
            </h2>
            <p className="text-xs sm:text-sm text-slate-500">
              {lang === "ar"
                ? "نلتزم بأعلى معايير الجودة والشفافية في كل مرحلة من مراحل النقل"
                : "Engineered from the ground up to guarantee a worry-free moving experience"}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {pillars.map((p, idx) => {
              const Icon = p.icon;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-3xl border border-slate-200 p-6 space-y-3 hover:shadow-lg transition-all"
                >
                  <div className="w-12 h-12 rounded-2xl bg-amber-50 text-[#F5A623] flex items-center justify-center">
                    <Icon className="w-6 h-6 text-[#F5A623]" />
                  </div>
                  <h3 className="font-black text-base text-[#002B49]">
                    {p.title[lang]}
                  </h3>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    {p.desc[lang]}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Company FAQ Accordion for E-E-A-T and AEO */}
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 shadow-sm space-y-6">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 text-slate-800 text-xs font-bold">
              <HelpCircle className="w-3.5 h-3.5 text-[#F5A623]" />
              <span>{lang === "ar" ? "الأسئلة الشائعة حول الشركة" : "Company Credibility FAQs"}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-[#002B49]">
              {lang === "ar" ? "كل ما تود معرفته عن تراخيصنا وضماناتنا" : "Licensing, Guarantees & Crew Answers"}
            </h2>
          </div>

          <div className="space-y-3 max-w-3xl mx-auto pt-4">
            {aboutFaqs.map((faq, fIdx) => {
              const isOpen = openFaq === fIdx;
              return (
                <div
                  key={fIdx}
                  className="rounded-2xl border border-slate-200 overflow-hidden transition-all bg-slate-50/50"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : fIdx)}
                    className="w-full p-4 sm:p-5 flex items-center justify-between gap-4 text-start font-bold text-sm text-[#002B49] hover:bg-slate-100/60 transition-colors"
                  >
                    <span>{faq.q[lang]}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#F5A623] flex-shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-4 sm:px-5 pb-5 pt-1 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 bg-white">
                      {faq.a[lang]}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
};
