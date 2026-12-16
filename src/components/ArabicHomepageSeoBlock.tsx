"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, ShieldCheck, Truck, MapPin, Package } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export const ArabicHomepageSeoBlock: React.FC = () => {
  const { lang } = useLanguage();
  if (lang !== "ar") return null;

  const moneyLinks = [
    {
      href: "/dyna-naql-afsh-riyadh",
      anchor: "دينا نقل عفش بالرياض",
      desc: "دينات مقفلة 4.5م و6م جامبو وونيت نقل عفش للمشاوير السريعة.",
    },
    {
      href: "/naql-athath-riyadh",
      anchor: "شركة نقل اثاث بالرياض",
      desc: "نقل اثاث الفلل والمكاتب وغرف النوم والمطابخ بتغليف خماسي الطبقات.",
    },
    {
      href: "/services/ac-installation-removal",
      anchor: "فك وتركيب مكيفات بالرياض",
      desc: "فنيو تكييف لفك وتركيب السبليت وتمديد النحاس وحبس الفريون.",
    },
    {
      href: "/services/furniture-assembly",
      anchor: "نجار فك وتركيب بالرياض",
      desc: "نجارون محترفون لفك وتركيب غرف ايكيا والمطابخ وتركيب الستائر.",
    },
    {
      href: "/areas/north-riyadh",
      anchor: "نقل عفش شمال الرياض",
      desc: "تغطية الملقا، حطين، الياسمين، النرجس، والصحافة خلال 20–25 دقيقة.",
    },
    {
      href: "/areas/east-riyadh",
      anchor: "نقل عفش شرق الرياض",
      desc: "تغطية الروضة، قرطبة، اليرموك، المونسية، والرمال بأسرع دينات.",
    },
    {
      href: "/areas/south-riyadh",
      anchor: "نقل عفش جنوب الرياض",
      desc: "خدمة فورية في العزيزية، الشفا، الدار البيضاء، وبدر بأسعار اقتصادية.",
    },
    {
      href: "/areas/west-riyadh",
      anchor: "نقل عفش غرب الرياض",
      desc: "وصول سريع إلى ظهرة لبن، طويق، السويدي، البديعة، وعرقة.",
    },
    {
      href: "/storage-riyadh",
      anchor: "تخزين اثاث بالرياض",
      desc: "مستودعات تخزين آمنة ومكيفة مع النقل والتغليف الشهري والسنوي.",
    },
    {
      href: "/services/intercity-moving",
      anchor: "نقل عفش خارج الرياض",
      desc: "رحلات يومية من الرياض إلى جدة، الدمام، مكة، المدينة، والقصيم.",
    },
  ];

  return (
    <section className="py-16 bg-slate-50 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
        <div className="bg-white rounded-3xl p-7 sm:p-10 border border-slate-200 shadow-sm space-y-6">
          <div className="max-w-4xl space-y-4">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 text-[#002B49] border border-blue-200 text-xs font-extrabold">
              <ShieldCheck className="w-4 h-4 text-[#F5A623]" />
              <span>دليل نقل العفش الشامل في الرياض</span>
            </span>

            <h2 className="text-2xl sm:text-3xl font-black text-[#002B49]">
              من نحن؟ شركة نقل عفش بالرياض بخبرة 15 عاماً وضمان شامل
            </h2>

            <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
              تعد شركتنا أفضل <strong>شركة نقل عفش بالرياض</strong> بفضل الاعتماد على منظومة عمل متكاملة تجمع بين السرعة والأمان والتسعير الواضح. عند طلب خدمة <strong>نقل عفش بالرياض</strong> معنا، نرسل لك فريقاً متكاملاً يضم نجارين متخصصين لفك وتركيب غرف النوم والمطابخ، وعمالة مدربة على التحميل المبطن، وفنيي تكييف لنقل المكيفات دون فقدان غاز الفريون.
            </p>

            <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
              سواء كنت تبحث عن <strong>نقل عفش الرياض</strong> داخل الأحياء السكنية أو تحتاج إلى <strong>شركة نقل عفش</strong> موثوقة لنقل فيلا كاملة أو مكتب تجاري، نلتزم بتغليف كل قطعة بالفقاعات الهوائية والكراتين المقواة والاسترتش الحراري لحمايتها من الغبار والحرارة والصدمات طوال الرحلة.
            </p>
          </div>

          {/* 2-Column Keyword Focus Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
              <h3 className="text-lg font-black text-[#002B49] flex items-center gap-2">
                <Truck className="w-5 h-5 text-[#F5A623]" />
                <span>لماذا نصنف كـ افضل شركة نقل عفش بالرياض؟</span>
              </h3>
              <ul className="space-y-2 text-xs sm:text-sm text-slate-700">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <span>أسطول دينات مقفلة ومبطنة من الداخل لحماية الأثاث من شمس وغبار الرياض.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <span>نجارون محترفون لفك وتركيب غرف نوم ايكيا والغرف الإيطالية والمطابخ والستائر.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <span>وصول سريع خلال 20 إلى 30 دقيقة لكافة قطاعات العاصمة على مدار 24 ساعة.</span>
                </li>
              </ul>
            </div>

            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
              <h3 className="text-lg font-black text-[#002B49] flex items-center gap-2">
                <Package className="w-5 h-5 text-[#F5A623]" />
                <span>كيف تجمع خدمتنا بين الجودة و ارخص شركة نقل عفش بالرياض؟</span>
              </h3>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                نوفر باقات مرنة تبدأ من 300 ريال للغرف والشقق الصغيرة وتصل إلى باقات الفلل المتكاملة، بحيث تدفع فقط مقابل حجم العفش والخدمات التي تحتاجها دون أي تكاليف خفية. يمكنك مراجعة{" "}
                <Link href="/prices" className="font-black text-[#002B49] underline hover:text-[#F5A623]">
                  جدول أسعار نقل العفش بالرياض 2027
                </Link>{" "}
                أو إرسال صور الأثاث على واتساب 0530328860 للحصول على تسعيرة ثابتة فوراً.
              </p>
            </div>
          </div>

          {/* Exact-Match Internal Links Hub */}
          <div className="pt-4 border-t border-slate-200 space-y-4">
            <h3 className="text-lg sm:text-xl font-black text-[#002B49] flex items-center gap-2">
              <MapPin className="w-5 h-5 text-[#F5A623]" />
              <span>خدمات وقطاعات نقل العفش المتخصصة في الرياض</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
              {moneyLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="p-4 rounded-2xl bg-slate-50 hover:bg-[#002B49] border border-slate-200 hover:border-[#002B49] transition-all group flex flex-col justify-between space-y-2"
                >
                  <div className="space-y-1.5">
                    <span className="text-sm font-black text-[#002B49] group-hover:text-[#F5A623] block">
                      {item.anchor}
                    </span>
                    <p className="text-[11px] text-slate-600 group-hover:text-slate-200 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#002B49] group-hover:text-white pt-1">
                    <span>عرض التفاصيل</span>
                    <ArrowLeft className="w-3.5 h-3.5" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
