"use client";

import React from "react";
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
} from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { Breadcrumb } from "@/components/Breadcrumb";
import { PageHero } from "@/components/PageHero";
import { useLanguage } from "@/context/LanguageContext";

export const AboutPageContent: React.FC = () => {
  const { lang } = useLanguage();
  const phoneRaw = "966530328860";
  const phoneFormatted = "0530328860";

  const pillars = [
    {
      icon: ShieldCheck,
      title: { en: "100% Written Safety Guarantee", ar: "ضمان سلامة مكتوب 100%" },
      desc: {
        en: "We accept full responsibility for your belongings from pickup to final setup. Zero scratch guarantee backed by multi-layer packaging.",
        ar: "نتحمل المسؤولية الكاملة عن كافة المنقولات مع تقديم ضمان كتابي ضد أي خدش أو كسر بفضل مواد التغليف عالية الجودة.",
      },
    },
    {
      icon: Users,
      title: { en: "Master Carpenters & Trained Crew", ar: "نجارون وعمالة مدربة ونظامية" },
      desc: {
        en: "Experienced in complex IKEA, Italian, and modular kitchen systems. Every crew member is background-checked and uniformed.",
        ar: "خبرة واسعة في فك وتركيب أثاث ايكيا والمطابخ والغرف الإيطالية. طاقم نظامي يرتدي الزي الموحد ويتعامل بمنتهى الأمانة.",
      },
    },
    {
      icon: Truck,
      title: { en: "Weatherproof Enclosed Fleet", ar: "أسطول سيارات دينا مقفلة ومجهزة" },
      desc: {
        en: "Thermal roof panels, dust-sealed cargo boxes, and carpet-lined interiors shield your belongings from Riyadh's summer heat and dust.",
        ar: "صناديق شاحنات معزولة ومبطنة تحمي أثاثك تماماً من أشعة الشمس، حرارة الصيف، وموجات الغبار والأتربة.",
      },
    },
    {
      icon: Clock,
      title: { en: "Punctual 25–30 Min Response", ar: "انضباط وسرعة وصول قياسية" },
      desc: {
        en: "Vehicles stationed across Northern, Eastern, Western, and Central Riyadh for rapid same-day dispatch and on-time arrival.",
        ar: "سياراتنا متمركزة بالقرب من جميع المحاور السريعة في الرياض لضمان الوصول لموقعك خلال 25 إلى 30 دقيقة بموعدك المحدد.",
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
                  {lang === "ar" ? "+12,500 عملية نقل ناجحة" : "+12,500 Successful Moves"}
                </p>
                <p className="text-xs text-slate-300">
                  {lang === "ar"
                    ? "بنسبة رضا عملاء تفوق 99.4% في كافة أحياء الرياض"
                    : "Over 99.4% client satisfaction rate across Riyadh"}
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-5">
            <span className="inline-block text-xs uppercase tracking-wider font-extrabold text-[#002B49] bg-blue-50 px-3.5 py-1.5 rounded-full border border-blue-200">
              {lang === "ar" ? "قصة نجاحنا والتزامنا" : "Our Mission & Commitment"}
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-slate-900 leading-tight">
              {lang === "ar" ? (
                <>
                  أثاثك يحمل ذكريات غالية، <br />
                  <span className="text-[#F5A623]">ونحن نحافظ عليه كأنه أثاثنا</span>
                </>
              ) : (
                <>
                  Your Furniture Holds Cherished Memories, <br />
                  <span className="text-[#F5A623]">We Protect It Like Our Own</span>
                </>
              )}
            </h2>
            <p className="text-slate-600 text-xs sm:text-base leading-relaxed">
              {lang === "ar"
                ? "تأسست شركة الرياض لنقل العفش بهدف واضح: القضاء التام على الفوضى والخدوش والمفاجآت غير السارة التي يعاني منها العملاء عند الاستعانة بعمالة غير مؤهلة. نحن نفخر بفريق عمل مدرب يمتلك خبرة واسعة في فك وتركيب أدق التفاصيل الخشبية، واستخدام مواد تغليف أصلية تضمن سلامة الأثاث في أقسى الظروف الجوية."
                : "Riyadh Packers Movers was established with a singular mission: to eliminate the chaos, scratches, and unpleasant surprises associated with amateur moving crews. We take pride in our certified in-house carpenters, multi-layer packaging protocol, and modern closed Dyna fleet."}
            </p>
            <p className="text-slate-600 text-xs sm:text-base leading-relaxed">
              {lang === "ar"
                ? "سواء كنت تنتقل إلى فيلا جديدة في شمال الرياض أو تنقل مقر شركتك في حي العليا، نضمن لك انتقالاً منظماً يلتزم بالمواعيد المحددة والأسعار المتفق عليها دون أي زيادة."
                : "Whether relocating a luxury villa in North Riyadh or moving corporate headquarters along King Fahd Road, we guarantee a structured, punctual move with zero hidden fees."}
            </p>

            <div className="pt-2 flex flex-wrap gap-4">
              <a
                href={`tel:+${phoneRaw}`}
                className="inline-flex items-center gap-2 bg-[#F5A623] hover:bg-[#D98D10] text-[#002B49] font-black px-6 py-3.5 rounded-xl text-xs sm:text-sm shadow-md transition-all"
                dir="ltr"
              >
                <Phone className="w-4 h-4 fill-[#002B49]" />
                <span>{lang === "ar" ? `تواصل معنا: ${phoneFormatted}` : `Call Dispatch: ${phoneFormatted}`}</span>
              </a>

              <a
                href={`https://wa.me/${phoneRaw}?text=${encodeURIComponent(
                  lang === "ar"
                    ? "السلام عليكم، أرغب بالاستفسار عن خدمات نقل العفش لديكم."
                    : "Hello, I want to inquire about your moving services."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#1EBE5D] text-white font-bold px-6 py-3.5 rounded-xl text-xs sm:text-sm shadow-md transition-all"
              >
                <WhatsAppIcon className="w-4 h-4 text-white" />
                <span>{lang === "ar" ? "محادثة واتساب" : "Chat on WhatsApp"}</span>
              </a>
            </div>
          </div>
        </div>

        {/* 4 Core Pillars */}
        <div>
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[#F5A623]">
              {lang === "ar" ? "ركائز الخدمة" : "Core Values"}
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
              {lang === "ar" ? "الركائز التي بنينا عليها ثقة عملائنا" : "The 4 Pillars of Our Service"}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {pillars.map((p, idx) => {
              const Icon = p.icon;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm hover:shadow-lg transition-all space-y-3"
                >
                  <div className="w-12 h-12 rounded-2xl bg-[#002B49] text-[#F5A623] flex items-center justify-center">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-bold text-base text-slate-900">
                    {p.title[lang]}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {p.desc[lang]}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
};
