"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Phone, ShieldCheck, CheckCircle2, Warehouse, Lock, ThermometerSnowflake, Package, ArrowLeft, ArrowRight } from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { Breadcrumb } from "@/components/Breadcrumb";
import { PackingVideosSection } from "@/components/PackingVideosSection";
import { useLanguage } from "@/context/LanguageContext";
import { STORAGE_FAQS_AR, STORAGE_FAQS_EN } from "@/data/moneyPagesFaqs";

export const StorageContent: React.FC = () => {
  const { lang, dir, localePath } = useLanguage();
  const isAr = lang === "ar";
  const phoneRaw = "966530328860";
  const ArrowIcon = dir === "rtl" ? ArrowLeft : ArrowRight;

  const extraFaqsAr = [
    ...STORAGE_FAQS_AR,
    {
      q: "هل يشمل مستودع تخزين اثاث بالرياض خدمة النقل والتغليف من المنزل؟",
      a: "نعم، يتولى فريقنا فك الأثاث وتغليفه بـ 5 طبقات ونقله بدينات مقفلة إلى مستودعات تخزين بالرياض ثم إعادته وتركيبه عند انتهاء عقد التخزين.",
    },
    {
      q: "ما هي أقل مدة متاحة لتخزين الاثاث في الرياض؟",
      a: "نوفر باقات تخزين مرنة تبدأ من أسبوعين أو شهر واحد وحتى عقود سنوية حسب احتياجك أثناء السفر أو ترميم المنزل.",
    },
  ];

  const extraFaqsEn = [
    ...STORAGE_FAQS_EN,
    {
      q: "Does self storage in Riyadh include pickup and reassembly?",
      a: "Yes, our crew handles dismantling, 5-layer packing, enclosed Dyna pickup, and full reassembly on redelivery.",
    },
    {
      q: "What is the minimum storage duration in Riyadh?",
      a: "Flexible plans start from 2 weeks or 1 month with easy monthly renewals for travel or home renovations.",
    },
  ];

  const faqs = isAr ? extraFaqsAr : extraFaqsEn;

  const storageRows = isAr
    ? [
        { unit: "جناح صغير (غرفة / كراتين)", space: "حتى 10 متر مكعب", ideal: "غرفة نوم واحدة، أجهزة، أو 25 كرتوناً", price: "من 350 ريال / شهر" },
        { unit: "جناح متوسط (شقة 2–3 غرف)", space: "20 – 30 متر مكعب", ideal: "أثاث شقة عائلية كاملة مع الأجهزة", price: "من 650 ريال / شهر" },
        { unit: "جناح كبير (فيلا / مكاتب)", space: "40+ متر مكعب", ideal: "أثاث فيلا كاملة أو أرشيف ومكاتب شركة", price: "من 1,100 ريال / شهر" },
      ]
    : [
        { unit: "Small Bay (Studio / Boxes)", space: "Up to 10 m³", ideal: "1 bedroom set, appliances, or 25 cartons", price: "From 350 SAR / mo" },
        { unit: "Medium Bay (2–3BR Flat)", space: "20 – 30 m³", ideal: "Full 2–3 bedroom apartment household", price: "From 650 SAR / mo" },
        { unit: "Large Bay (Villa / Office)", space: "40+ m³", ideal: "Full villa furniture or corporate archive", price: "From 1,100 SAR / mo" },
      ];

  return (
    <div className="min-h-screen bg-slate-50">
      <section className="bg-gradient-to-b from-[#002B49] via-[#001D33] to-[#002B49] text-white pt-10 pb-16 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto space-y-8">
          <Breadcrumb
            items={[{ name: { en: "Self Storage Riyadh", ar: "تخزين اثاث بالرياض" } }]}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F5A623]/20 border border-[#F5A623]/40 text-[#F5A623] text-xs font-black">
                <Warehouse className="w-4 h-4" />
                <span>
                  {isAr
                    ? "مستودعات تخزين آمنة ومراقبة 24 ساعة في الرياض"
                    : "24/7 Secure Climate-Protected Storage in Riyadh"}
                </span>
              </span>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white leading-tight">
                {isAr ? "تخزين اثاث بالرياض" : "Furniture & Self Storage in Riyadh"}
              </h1>

              <p className="text-slate-200 text-sm sm:text-base leading-relaxed">
                {isAr ? (
                  <>
                    خدمة <strong>تخزين اثاث بالرياض</strong> في <strong>مستودعات تخزين بالرياض</strong> مؤمنة ومجهزة بالكامل مع النقل والفك والتغليف. نوفر حلول <strong>تخزين اثاث</strong> و<strong>تخزين عفش بالرياض</strong> مرنة بالشهر أو السنة للأسر المسافرة أو خلال فترة ترميم المنازل والانتقال.
                  </>
                ) : (
                  <>
                    Reliable <strong>self storage in Riyadh</strong> with full pickup, 5-layer packing, and enclosed Dyna warehouse transport. Flexible short-term and monthly plans for home renovations, travel, and mid-move transitions.
                  </>
                )}
              </p>

              <div className="flex flex-wrap gap-3 pt-1">
                <a
                  href={`tel:+${phoneRaw}`}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#F5A623] hover:bg-[#D98D10] text-[#002B49] font-black text-sm shadow-lg"
                  dir="ltr"
                >
                  <Phone className="w-4 h-4 fill-[#002B49]" />
                  <span>{isAr ? "اسأل عن السعر الشهري: 0530328860" : "Ask Monthly Rate: 0530328860"}</span>
                </a>
                <a
                  href={`https://wa.me/${phoneRaw}?text=${encodeURIComponent(
                    isAr ? "أرغب بالاستفسار عن تخزين اثاث بالرياض" : "I need a quote for furniture storage in Riyadh"
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-white font-black text-sm shadow-lg"
                >
                  <WhatsAppIcon className="w-4 h-4 text-white" />
                  <span>{isAr ? "واتساب" : "WhatsApp"}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative h-72 sm:h-80 rounded-3xl overflow-hidden border-2 border-[#F5A623]/40 shadow-2xl">
                <Image
                  src="/images/service-packing.jpg"
                  alt={isAr ? "مستودعات تخزين اثاث بالرياض مع التغليف" : "Furniture packing and storage in Riyadh"}
                  fill
                  priority
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-12">
        {/* 4 Feature Cards */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              icon: Lock,
              title: isAr ? "حراسة وكاميرات 24/7" : "24/7 Security & CCTV",
              desc: isAr ? "غرف وأجنحة تخزين مغلقة ومراقبة بالكاميرات طوال الوقت." : "Gated warehouse access with continuous CCTV monitoring.",
            },
            {
              icon: ThermometerSnowflake,
              title: isAr ? "عزل حراري ورطوبة" : "Thermal & Dust Protection",
              desc: isAr ? "تهوية وعزل يحمي الأخشاب والأجهزة من حرارة الصيف." : "Insulated bays shield wood and electronics from Riyadh heat.",
            },
            {
              icon: Package,
              title: isAr ? "تغليف خاص للتخزين" : "Long-Term Storage Packing",
              desc: isAr ? "تغليف خماسي الطبقات يمنع الغبار والرطوبة طوال مدة الحفظ." : "5-layer bubble wrap and stretch film keep items spotless.",
            },
            {
              icon: ShieldCheck,
              title: isAr ? "نقل وإعادة تركيب" : "Pickup & Redelivery",
              desc: isAr ? "فك ونقل من منزلك إلى المستودع وإعادته عند الطلب." : "Door-to-warehouse pickup and full reassembly on return.",
            },
          ].map((c, i) => (
            <div key={i} className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-3">
              <div className="w-11 h-11 rounded-xl bg-[#002B49] text-[#F5A623] flex items-center justify-center">
                <c.icon className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-black text-[#002B49]">{c.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{c.desc}</p>
            </div>
          ))}
        </section>

        {/* Storage Size & Monthly Price Table */}
        <section className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-sm space-y-6">
          <div className="max-w-3xl space-y-2">
            <h2 className="text-2xl sm:text-3xl font-black text-[#002B49]">
              {isAr ? "مساحات وأسعار مستودعات تخزين بالرياض 2027" : "2027 Riyadh Storage Unit Sizes & Monthly Rates"}
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              {isAr
                ? "اختر المساحة المناسبة لحجم أثاثك مع إمكانية النقل والتغليف من الباب إلى المستودع:"
                : "Choose the storage bay size matched to your home or office volume with full door-to-warehouse transport:"}
            </p>
          </div>
          {/* Mobile Storage Unit Cards */}
          <div className="md:hidden space-y-3">
            {storageRows.map((row, idx) => (
              <div key={idx} className="rounded-2xl border border-slate-200 bg-slate-50 p-4 space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-sm font-black text-[#002B49]">{row.unit}</h3>
                  <span className="shrink-0 px-2.5 py-1 rounded-lg bg-emerald-700 text-white text-xs font-black">
                    {row.price}
                  </span>
                </div>
                <p className="text-xs font-bold text-slate-700">{row.space}</p>
                <p className="text-xs text-slate-600">{row.ideal}</p>
              </div>
            ))}
          </div>

          <div className="hidden md:block overflow-x-auto rounded-2xl border border-slate-200">
            <table className="w-full text-start border-collapse text-sm">
              <thead>
                <tr className="bg-[#002B49] text-white">
                  <th className="py-3.5 px-4 text-start font-black">{isAr ? "حجم الوحدة" : "Unit Size"}</th>
                  <th className="py-3.5 px-4 text-start font-black">{isAr ? "السعة التقريبية" : "Capacity"}</th>
                  <th className="py-3.5 px-4 text-start font-black">{isAr ? "مناسب لـ" : "Ideal For"}</th>
                  <th className="py-3.5 px-4 text-start font-black">{isAr ? "التكلفة الشهرية" : "Monthly Rate"}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {storageRows.map((row, idx) => (
                  <tr key={idx} className={idx % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                    <td className="py-3.5 px-4 font-bold text-[#002B49]">{row.unit}</td>
                    <td className="py-3.5 px-4 text-slate-700">{row.space}</td>
                    <td className="py-3.5 px-4 text-slate-600">{row.ideal}</td>
                    <td className="py-3.5 px-4 font-black text-emerald-700">{row.price}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Detailed Specs & Mid-Move Section */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white rounded-3xl p-7 border border-slate-200 shadow-sm space-y-4">
            <h2 className="text-2xl font-black text-[#002B49]">
              {isAr ? "مواصفات مستودعات تخزين بالرياض" : "Warehouse Specifications & Safety"}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {isAr
                ? "تم تجهيز مستودعات تخزين لدينا بأرضيات مرتفعة، ممرات منظمة، ورش وقائي دوري ضد الحشرات، مع تقسيم المساحات لتناسب تخزين غرفة واحدة أو أثاث فيلا كاملة مع حماية تامة للكنب والأخشاب والأجهزة."
                : "Our Riyadh partner warehouses feature raised pallets, pest-control maintenance, and modular bays sized for single rooms, 3-bedroom flats, or full villas."}
            </p>
            <ul className="space-y-2 text-sm text-slate-700">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>{isAr ? "عقود تخزين شهرية وسنوية مرنة" : "Flexible monthly and annual storage plans"}</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>{isAr ? "جرد وترقيم كافة الكراتين والأثاث عند الاستلام" : "Itemized inventory tagging upon warehouse check-in"}</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>{isAr ? "أنظمة إطفاء وحماية ضد الرطوبة والغبار" : "Fire suppression and humidity/dust barriers"}</span>
              </li>
            </ul>
          </div>

          <div className="bg-white rounded-3xl p-7 border border-slate-200 shadow-sm space-y-4">
            <h2 className="text-2xl font-black text-[#002B49]">
              {isAr ? "تخزين عفش بالرياض أثناء الانتقال أو الترميم" : "Ideal for Mid-Move Gaps & Renovations"}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {isAr
                ? "إذا لم يكن منزلك الجديد جاهزاً للاستلام بعد أو كنت تسافر خارج المملكة لفترة، فإن خدمة مستودع تخزين اثاث بالرياض تحفظ ممتلكاتك بأمان تام مع إمكانية التوصيل والتركيب في أي يوم عبر سيارات دينا مقفلة."
                : "Waiting for your new villa handover or traveling abroad? We safely store your household goods and redeliver + reassemble everything on your chosen move-in date."}
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <Link
                href={localePath("/prices")}
                className="inline-flex items-center gap-1.5 text-sm font-black text-[#002B49] hover:text-[#F5A623]"
              >
                <span>{isAr ? "اطلع على أسعار النقل والتغليف" : "View Moving & Packing Rates"}</span>
                <ArrowIcon className="w-4 h-4" />
              </Link>
              {isAr && (
                <Link
                  href="/naql-athath-riyadh"
                  className="inline-flex items-center gap-1.5 text-sm font-black text-slate-600 hover:text-[#002B49]"
                >
                  <span>شركة نقل اثاث بالرياض</span>
                  <ArrowIcon className="w-4 h-4" />
                </Link>
              )}
            </div>
          </div>
        </section>

        {/* FAQs */}
        <PackingVideosSection
          variant="embedded"
          badgeText={{
            en: "Storage-Grade Packing",
            ar: "تغليف مخصص للتخزين طويل الأمد",
          }}
          titleText={{
            en: "Dust & Moisture-Sealed Wrapping Before Furniture Storage",
            ar: "تغليف الأثاث المقاوم للغبار والرطوبة قبل دخوله مستودعات التخزين",
          }}
          subtitleText={{
            en: "Before entering our climate-monitored Riyadh warehouses, every sofa, mattress, and cabinet is sealed in 5-layer stretch and bubble wrap.",
            ar: "قبل حفظ ممتلكاتك في مستودعات تخزين الأثاث بالرياض، نغلف الكنب والمراتب والأخشاب بطبقات عازلة للرطوبة والغبار.",
          }}
        />

        <section className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-sm space-y-6">
          <h2 className="text-2xl sm:text-3xl font-black text-[#002B49]">
            {isAr ? "الأسئلة الشائعة عن مستودعات تخزين الاثاث بالرياض" : "Riyadh Furniture Storage FAQs"}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {faqs.map((f, i) => (
              <div key={i} className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                <h3 className="text-base font-black text-[#002B49]">{f.q}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{f.a}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Pre-Footer CTA */}
        <section className="bg-[#002B49] text-white rounded-3xl p-8 sm:p-12 text-center space-y-4">
          <h2 className="text-2xl sm:text-3xl font-black text-white">
            {isAr ? "احجز مساحة تخزين اثاث بالرياض الآن" : "Reserve Secure Furniture Storage in Riyadh"}
          </h2>
          <p className="text-slate-200 text-sm sm:text-base max-w-2xl mx-auto">
            {isAr
              ? "اتصل أو راسلنا عبر واتساب لمعرفة السعر الشهري المناسب لحجم أثاثك."
              : "Call or WhatsApp 0530328860 for a custom monthly storage & moving quote."}
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <a
              href={`tel:+${phoneRaw}`}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#F5A623] text-[#002B49] font-black text-sm"
              dir="ltr"
            >
              <Phone className="w-4 h-4 fill-[#002B49]" />
              <span>0530328860</span>
            </a>
            <a
              href={`https://wa.me/${phoneRaw}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#25D366] text-white font-black text-sm"
            >
              <WhatsAppIcon className="w-4 h-4 text-white" />
              <span>{isAr ? "واتساب" : "WhatsApp"}</span>
            </a>
          </div>
        </section>
      </main>
    </div>
  );
};
