"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Phone,
  Clock,
  Zap,
  CheckCircle2,
  Truck,
  ShieldCheck,
  MapPin,
  ChevronRight,
  ChevronLeft,
  Moon,
  AlertCircle,
  Warehouse,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { Breadcrumb } from "@/components/Breadcrumb";
import { PackingVideosSection } from "@/components/PackingVideosSection";
import { useLanguage } from "@/context/LanguageContext";
import { SAME_DAY_FAQS_AR, SAME_DAY_FAQS_EN } from "@/data/sameDayData";

export const SameDayContent: React.FC = () => {
  const { lang, dir, localePath } = useLanguage();
  const isAr = lang === "ar";
  const phoneRaw = "966530328860";
  const phoneFormatted = "0530328860";
  const ArrowIcon = dir === "rtl" ? ChevronLeft : ChevronRight;
  const faqs = isAr ? SAME_DAY_FAQS_AR : SAME_DAY_FAQS_EN;

  const zoneDispatchTable = isAr
    ? [
        {
          sector: "شمال الرياض (الملقا، الياسمين، النرجس، حطين)",
          eta: "20 – 30 دقيقة",
          trucks: "دينا 4.5م و6م جامبو + ونيت طوارئ",
          rate: "من 300 ريال",
          href: "/areas/north-riyadh",
        },
        {
          sector: "وسط الرياض (العليا، السليمانية، الملز)",
          eta: "20 – 25 دقيقة",
          trucks: "دينا 4.2م للأبراج والشوارع الضيقة",
          rate: "من 300 ريال",
          href: "/areas/al-olaya",
        },
        {
          sector: "شرق الرياض (الروضة، قرطبة، الرمال، الحمراء)",
          eta: "25 – 35 دقيقة",
          trucks: "دينات مقفلة 4.5م و6م جاهزة 24/7",
          rate: "من 300 ريال",
          href: "/areas/east-riyadh",
        },
        {
          sector: "غرب الرياض (ظهرة لبن، طويق، السويدي، عرقة)",
          eta: "25 – 35 دقيقة",
          trucks: "أسطول متمركز قرب الجسر المعلق والدائري",
          rate: "من 300 ريال",
          href: "/areas/west-riyadh",
        },
        {
          sector: "جنوب الرياض (العزيزية، الشفا، الدار البيضاء)",
          eta: "25 – 35 دقيقة",
          trucks: "دينات مقفلة وونيتات توصيل سريعة",
          rate: "من 300 ريال",
          href: "/areas/south-riyadh",
        },
      ]
    : [
        {
          sector: "North Riyadh (Al Malqa, Al Yasmin, Al Narjis, Hittin)",
          eta: "20 – 30 mins",
          trucks: "4.5m & 6m Jumbo Dynas + Standby Wanait",
          rate: "From 300 SAR",
          href: "/areas/north-riyadh",
        },
        {
          sector: "Central Riyadh (Al Olaya, Al Sulaimaniyah, Al Malaz)",
          eta: "20 – 25 mins",
          trucks: "Compact 4.2m Closed Dynas for Narrow Streets",
          rate: "From 300 SAR",
          href: "/areas/al-olaya",
        },
        {
          sector: "East Riyadh (Al Rawdah, Qurtubah, Al Rimal, Al Hamra)",
          eta: "25 – 35 mins",
          trucks: "24/7 Stationed 4.5m & 6m Closed Dynas",
          rate: "From 300 SAR",
          href: "/areas/east-riyadh",
        },
        {
          sector: "West Riyadh (Dhahiat Laban, Tuwaiq, Al Suwaidi, Irqah)",
          eta: "25 – 35 mins",
          trucks: "Crews Stationed Near Western Ring Road",
          rate: "From 300 SAR",
          href: "/areas/west-riyadh",
        },
        {
          sector: "South Riyadh (Al Aziziyah, Al Shifa, Al Dar Al Baida)",
          eta: "25 – 35 mins",
          trucks: "Closed Box Dynas & Express Pickups",
          rate: "From 300 SAR",
          href: "/areas/south-riyadh",
        },
      ];

  const shiftComparison = isAr
    ? [
        {
          shift: "الوردية النهارية (08:30 ص – 03:30 م)",
          traffic: "طرق مفتوحة للشاحنات داخل الأحياء والدائري",
          best: "نقل الشقق والفلل وتصاريح الكمباوندات",
        },
        {
          shift: "وردية ذروة المساء (03:30 م – 09:00 م)",
          traffic: "تقييد الشاحنات الكبيرة على المحاور الرئيسية",
          best: "الفك والتغليف داخل المنزل أو النقل بونيت 2 طن",
        },
        {
          shift: "الوردية الليلية السريعة (09:00 م – 05:30 ص)",
          traffic: "أسرع عبور في الرياض بدون زحام أو منع شاحنات",
          best: "الانتقالات الطارئة، نقل الفلل والمكاتب، والسفر بين المدن",
        },
      ]
    : [
        {
          shift: "Daytime Shift (08:30 AM – 03:30 PM)",
          traffic: "Open access across Riyadh neighborhoods & ring roads",
          best: "Apartments, villas & compound permit windows",
        },
        {
          shift: "Evening Peak (03:30 PM – 09:00 PM)",
          traffic: "Heavy-truck restriction on main expressways",
          best: "Indoor dismantling/packing or 2-ton Wanait small moves",
        },
        {
          shift: "Night Express Shift (09:00 PM – 05:30 AM)",
          traffic: "Fastest cross-Riyadh transit with zero gridlock",
          best: "Emergency rescues, offices & overnight city moves",
        },
      ];

  const rescueCase = isAr
    ? [
        { t: "08:15 م", d: "اتصال طارئ من عائلة في حي الصحافة بعد إلغاء شركة أخرى موعدها في آخر لحظة." },
        { t: "08:40 م", d: "وصول دينا جامبو 6م مقفلة مع 4 عمال ونجار وفني تكييف خلال 25 دقيقة." },
        { t: "10:15 م", d: "إتمام فك 3 غرف نوم ومكيفين سبليت وتغليف الكنب والشاشات بالفقاعات." },
        { t: "11:00 م", d: "تحرك الشاحنة بسلاسة في الفترة الليلية المفتوحة إلى الشقة الجديدة بحي قرطبة." },
        { t: "01:30 ص", d: "إعادة تركيب غرف النوم والمكيفات وتسليم المفاتيح في نفس الليلة بدون أي خدش." },
      ]
    : [
        { t: "08:15 PM", d: "Emergency call from an Al Sahafa family after their booked mover failed to show up." },
        { t: "08:40 PM", d: "Standby 6m Jumbo closed Dyna + 4 movers, joiner & AC tech arrive in 25 minutes." },
        { t: "10:15 PM", d: "3 bedrooms & 2 Split ACs dismantled; sofas and TVs wrapped in 5-layer bubble film." },
        { t: "11:00 PM", d: "Smooth traffic-free night transit across Northern Ring Road to Qurtubah." },
        { t: "01:30 AM", d: "Bedrooms & ACs reassembled same night with zero damage or missed handover deadline." },
      ];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* 1. Hero Section */}
      <section className="bg-gradient-to-b from-[#002B49] via-[#001D33] to-[#002B49] text-white pt-10 pb-16 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto space-y-8">
          <Breadcrumb
            items={[
              { name: { en: "Services", ar: "الخدمات" }, href: "/services" },
              {
                name: {
                  en: "24/7 Urgent & Same-Day Movers",
                  ar: "نقل عفش فوري ونفس اليوم 24 ساعة",
                },
              },
            ]}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F5A623]/20 border border-[#F5A623]/40 text-[#F5A623] text-xs font-black">
                <Zap className="w-3.5 h-3.5" />
                <span>
                  {isAr
                    ? "استجابة فورية 24/7 • وصول خلال 20–35 دقيقة في الرياض"
                    : "Live 24/7 Standby Crews • 20–35 Min Riyadh Arrival"}
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black leading-tight text-white">
                {isAr ? (
                  <>
                    نقل عفش فوري بالرياض 24 ساعة –{" "}
                    <span className="text-[#F5A623]">نقل نفس اليوم ودينا جاهزة خلال 30 دقيقة</span>
                  </>
                ) : (
                  <>
                    24/7 Urgent &amp; Same-Day Movers in Riyadh —{" "}
                    <span className="text-[#F5A623]">Closed Dyna &amp; Crew in 30 Mins</span>
                  </>
                )}
              </h1>

              <p className="sd-summary text-slate-200 text-sm sm:text-base leading-relaxed max-w-2xl">
                {isAr
                  ? "تحتاج دينا نقل عفش فوري بالرياض اليوم أو الليلة؟ طواقمنا الاحتياطية متمركزة في شمال ووسط وشرق وغرب وجنوب الرياض على مدار 24 ساعة لإنجاز النقل الطارئ في نفس اليوم، مع نجاري الفك والتركيب والتغليف بالفقاعات بسعر ثابت يبدأ من 300 ريال."
                  : "Need urgent or same-day movers in Riyadh right now? Our standby closed Dyna trucks, carpenters, and packers operate 24/7 (including night shifts and Fridays) with 20–35 minute dispatch across every Riyadh district starting from 300 SAR."}
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={`tel:+${phoneRaw}`}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#F5A623] hover:bg-[#D98D10] text-[#002B49] font-black text-sm shadow-lg transition-all"
                  dir="ltr"
                >
                  <Phone className="w-4 h-4 fill-[#002B49]" />
                  <span>{isAr ? `اطلب دينا فورية الآن: ${phoneFormatted}` : `Urgent Dispatch: ${phoneFormatted}`}</span>
                </a>
                <a
                  href={`https://wa.me/${phoneRaw}?text=${encodeURIComponent(
                    isAr
                      ? "السلام عليكم، أحتاج نقل عفش فوري في نفس اليوم بالرياض."
                      : "Hello, I need urgent same-day movers in Riyadh right now."
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-white font-black text-sm shadow-lg transition-all"
                >
                  <WhatsAppIcon className="w-4 h-4 text-white" />
                  <span>{isAr ? "أرسل اللوكيشن عبر واتساب" : "Send Pin on WhatsApp"}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative w-full h-[290px] sm:h-[360px] rounded-3xl overflow-hidden border-2 border-white/15 shadow-2xl">
                <Image
                  src="/images/same-day-movers-riyadh.webp"
                  alt={
                    isAr
                      ? "نقل عفش فوري ونفس اليوم 24 ساعة بالرياض"
                      : "24/7 urgent and same-day movers loading Dyna truck in Riyadh"
                  }
                  fill
                  priority
                  sizes="(max-width: 1023px) 100vw, 42vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#001D33]/85 via-transparent to-transparent" />
                <div className="absolute bottom-4 start-4 end-4 bg-[#001D33]/90 backdrop-blur-md border border-white/15 rounded-2xl p-3.5 flex items-center justify-between text-xs">
                  <span className="font-bold text-white">
                    {isAr ? "طواقم طوارئ متاحة الآن" : "Standby Crews Active Now"}
                  </span>
                  <span className="px-2.5 py-1 rounded-lg bg-[#F5A623] text-[#002B49] font-black">
                    {isAr ? "20–35 دقيقة" : "20–35 Mins"}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* 4 Key Figures Strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
            {[
              {
                val: isAr ? "20 – 35 دقيقة" : "20–35 Mins",
                lbl: isAr ? "متوسط زمن وصول الدينا بالرياض" : "Average Dispatch Arrival Time",
              },
              {
                val: "24 / 7",
                lbl: isAr ? "نقل نهاري وليلي ويوم الجمعة" : "Day, Night & Friday Shifts",
              },
              {
                val: isAr ? "من 300 ريال" : "From 300 SAR",
                lbl: isAr ? "أسعار ثابتة بدون رسوم طوارئ" : "Fixed Rates • Zero Rush Markup",
              },
              {
                val: isAr ? "تغليف ونجارة" : "Full Service",
                lbl: isAr ? "فك وتركيب وحماية 5 طبقات" : "Joiners & 5-Layer Wrap Included",
              },
            ].map((kpi, i) => (
              <div
                key={i}
                className="bg-white/10 backdrop-blur-sm border border-white/15 rounded-2xl p-4 text-center space-y-1"
              >
                <p className="text-lg sm:text-2xl font-black text-[#F5A623]">{kpi.val}</p>
                <p className="text-[11px] sm:text-xs text-slate-200 font-medium">{kpi.lbl}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-16">
        {/* 2. Dispatch ETA & Rates by Riyadh Zone */}
        <section className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-sm space-y-6">
          <div className="max-w-3xl space-y-2">
            <h2 className="text-2xl sm:text-3xl font-black text-[#002B49]">
              {isAr
                ? "أوقات وصول دينا نقل العفش الفوري حسب قطاعات الرياض 2027"
                : "24/7 Urgent Dispatch Arrival Times & Rates Across Riyadh"}
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              {isAr
                ? "تغطية فورية من أقرب نقطة تمركز في مدينتك لتقليل وقت الانتظار:"
                : "Live standby trucks stationed in all 5 Riyadh zones for immediate dispatch:"}
            </p>
          </div>

          {/* Mobile Zone Dispatch Cards */}
          <div className="md:hidden space-y-3">
            {zoneDispatchTable.map((row, i) => (
              <div key={i} className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <Link href={localePath(row.href)} className="text-sm font-black text-[#002B49] hover:text-[#F5A623]">
                    {row.sector}
                  </Link>
                  <span className="shrink-0 px-2.5 py-1 rounded-lg bg-emerald-700 text-white text-xs font-black">
                    {row.eta}
                  </span>
                </div>
                <p className="text-xs text-slate-700">{row.trucks}</p>
                <p className="text-xs font-black text-[#002B49] pt-1 border-t border-slate-200">{row.rate}</p>
              </div>
            ))}
          </div>

          <div className="hidden md:block overflow-x-auto rounded-2xl border border-slate-200">
            <table className="w-full text-start border-collapse text-sm">
              <thead>
                <tr className="bg-[#002B49] text-white">
                  <th className="py-3.5 px-4 text-start font-black">{isAr ? "القطاع والأحياء" : "Riyadh Zone"}</th>
                  <th className="py-3.5 px-4 text-start font-black">{isAr ? "زمن الوصول" : "Dispatch ETA"}</th>
                  <th className="py-3.5 px-4 text-start font-black">{isAr ? "الأسطول المتاح" : "Standby Fleet"}</th>
                  <th className="py-3.5 px-4 text-start font-black">{isAr ? "السعر المبدئي" : "Starting Rate"}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {zoneDispatchTable.map((row, i) => (
                  <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                    <td className="py-3.5 px-4 font-bold text-[#002B49]">
                      <Link href={localePath(row.href)} className="hover:text-[#F5A623] underline-offset-4 hover:underline">
                        {row.sector}
                      </Link>
                    </td>
                    <td className="py-3.5 px-4 font-black text-emerald-700">{row.eta}</td>
                    <td className="py-3.5 px-4 text-slate-700">{row.trucks}</td>
                    <td className="py-3.5 px-4 font-bold text-slate-900">{row.rate}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 3. 6 Urgent Scenarios */}
        <section className="space-y-8">
          <div className="max-w-3xl space-y-2">
            <h2 className="text-2xl sm:text-3xl font-black text-[#002B49]">
              {isAr
                ? "6 حالات طارئة ننقذك فيها بخدمة نقل العفش في نفس اليوم"
                : "6 Urgent Relocation Scenarios We Solve Same-Day in Riyadh"}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: AlertCircle,
                title: isAr ? "إلغاء شركة نقل أخرى باللحظة الأخيرة" : "Last-Minute Mover Cancellation",
                desc: isAr
                  ? "نوفر سيارات دينا احتياطية ونجارين جاهزين للتحرك الفوري إذا تأخر أو ألغى ناقلك السابق."
                  : "Standby Dynas and carpenters rescue your move immediately if another mover no-shows.",
              },
              {
                icon: Clock,
                title: isAr ? "موعد تسليم شقة أو فيلا عاجل اليوم" : "Same-Day Lease Handover Deadline",
                desc: isAr
                  ? "فك وتغليف وتحميل سريع لتسليم العقار قبل غروب الشمس دون غرامات تأخير."
                  : "Fast packing, dismantling, and key-handover clearance before your landlord deadline.",
              },
              {
                icon: Moon,
                title: isAr ? "نقل عفش ليلي بالرياض (بعد 9:00 م)" : "Night-Shift Moving (After 9:00 PM)",
                desc: isAr
                  ? "أفضل حل لتجنب حرارة الصيف وأوقات منع الشاحنات والزحام على الدائري وطريق الملك فهد."
                  : "Zero traffic, zero Riyadh truck-ban delays, and cooler temperatures after 9:00 PM.",
              },
              {
                icon: Warehouse,
                title: isAr ? "نقل عاجل مع تخزين مؤقت فوري" : "Emergency Move + Instant Storage",
                desc: isAr
                  ? "في حالات تسرب المياه أو الترميم الطارئ ننقل أثاثك مغلفاً إلى مستودعاتنا الآمنة بالرياض."
                  : "For sudden leaks or renovations, we pack and shift furniture straight into safe storage.",
              },
              {
                icon: Truck,
                title: isAr ? "نقل قطعة واحدة أو شراء من حراج/ايكيا" : "Urgent Single-Item & Store Pickup",
                desc: isAr
                  ? "ونيت مقفل 2 طن لنقل كنب أو ثلاجة أو غرفة نوم في نفس الساعة داخل الرياض."
                  : "2-ton enclosed Wanait pickup for immediate sofa, fridge, or marketplace delivery.",
              },
              {
                icon: ShieldCheck,
                title: isAr ? "إخلاء مكتب أو معرض خلال 24 ساعة" : "Rapid Office & Shop Clearance",
                desc: isAr
                  ? "طواقم مسائية لنقل المكاتب، السيرفرات، والأرشيف دون تعطيل دوام الموظفين."
                  : "Overnight commercial crews relocate desks, IT, and files outside business hours.",
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:border-[#F5A623] transition-all space-y-3"
              >
                <div className="w-11 h-11 rounded-xl bg-[#002B49] text-[#F5A623] flex items-center justify-center">
                  <item.icon className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-black text-slate-900">{item.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 4. Day vs Night Shift Table + 2nd WebP Image */}
        <section className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-sm space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 relative h-[230px] sm:h-[270px] rounded-2xl overflow-hidden border border-slate-200">
              <Image
                src="/images/urgent-night-dispatch-riyadh.webp"
                alt={
                  isAr
                    ? "دينا نقل عفش فوري 24 ساعة بالرياض ليلاً ونهاراً"
                    : "Closed Dyna truck for 24/7 day and night urgent moving in Riyadh"
                }
                fill
                sizes="(max-width: 1023px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
            <div className="lg:col-span-7 space-y-4">
              <h2 className="text-2xl sm:text-3xl font-black text-[#002B49]">
                {isAr
                  ? "ورديات النقل الفوري على مدار 24 ساعة وأوقات المنع"
                  : "24/7 Dispatch Shifts & Riyadh Traffic-Window Strategy"}
              </h2>
              {/* Mobile Shift Cards */}
              <div className="md:hidden space-y-2.5">
                {shiftComparison.map((r, i) => (
                  <div key={i} className="rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-1 text-xs">
                    <p className="font-black text-[#002B49]">{r.shift}</p>
                    <p className="text-slate-700">{r.traffic}</p>
                    <p className="text-slate-500 font-semibold">{r.best}</p>
                  </div>
                ))}
              </div>

              <div className="hidden md:block overflow-x-auto rounded-2xl border border-slate-200">
                <table className="w-full text-start border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="bg-[#002B49] text-white">
                      <th className="py-3 px-4 text-start font-black">{isAr ? "الوردية" : "Shift"}</th>
                      <th className="py-3 px-4 text-start font-black">{isAr ? "حالة الطرق" : "Traffic Status"}</th>
                      <th className="py-3 px-4 text-start font-black">{isAr ? "الأنسب لـ" : "Best For"}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {shiftComparison.map((r, i) => (
                      <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                        <td className="py-3 px-4 font-bold text-[#002B49]">{r.shift}</td>
                        <td className="py-3 px-4 text-slate-700">{r.traffic}</td>
                        <td className="py-3 px-4 text-slate-600">{r.best}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>

        {/* 5. Packing Videos Section */}
        <PackingVideosSection
          variant="embedded"
          badgeText={{
            en: "Fast & Safe Same-Day Wrapping",
            ar: "تغليف سريع وآمن في نفس اليوم",
          }}
          titleText={{
            en: "Speed Never Compromises Safety: Watch Our Crew Wrap Furniture",
            ar: "السرعة مع الأمان: شاهد دقة تغليف فريقنا حتى في الطلبات الفورية",
          }}
          subtitleText={{
            en: "Even on urgent 24/7 dispatches, every sofa, TV, and bedroom piece gets bubble wrap and stretch protection.",
            ar: "حتى في حالات النقل الطارئ، نلتزم بتغليف الكنب والغرف والشاشات بالفقاعات والاسترتش قبل التحميل.",
          }}
        />

        {/* 6. Real Night Rescue Case Study */}
        <section className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-sm space-y-6">
          <div className="space-y-1.5 border-b border-slate-100 pb-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-black">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>
                {isAr
                  ? "تجربة إنقاذ حقيقية: حي الصحافة ← حي قرطبة (5 ساعات ليلاً)"
                  : "Real Same-Night Rescue: Al Sahafa → Qurtubah (5 Hours)"}
              </span>
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-[#002B49]">
              {isAr
                ? "نقل شقة 3 غرف ومكيفين في نفس الليلة خلال 5 ساعات"
                : "3-Bedroom Family Move Rescued & Completed Overnight"}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {rescueCase.map((step, i) => (
              <div key={i} className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5">
                <span className="inline-block px-2.5 py-0.5 rounded-lg bg-[#002B49] text-[#F5A623] text-xs font-black">
                  {step.t}
                </span>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">{step.d}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <Link href={localePath("/prices")} className="px-4 py-2.5 rounded-xl bg-[#002B49] text-white text-xs sm:text-sm font-black">
              {isAr ? "جدول الأسعار 2027" : "2027 Pricing Guide"}
            </Link>
            <Link href={localePath("/moving-checklist-riyadh")} className="px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-[#002B49] text-xs sm:text-sm font-black">
              {isAr ? "أوقات منع الشاحنات بالرياض" : "Riyadh Truck-Ban Hours"}
            </Link>
            <Link href={localePath("/villa-moving-riyadh")} className="px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-[#002B49] text-xs sm:text-sm font-black">
              {isAr ? "نقل عفش فلل بالرياض" : "Villa Moving Riyadh"}
            </Link>
            <Link href={localePath("/storage-riyadh")} className="px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-[#002B49] text-xs sm:text-sm font-black">
              {isAr ? "تخزين عفش فوري" : "Emergency Storage Riyadh"}
            </Link>
          </div>
        </section>

        {/* 7. FAQs */}
        <section id="faqs" className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-sm space-y-6">
          <h2 className="text-2xl sm:text-3xl font-black text-[#002B49]">
            {isAr
              ? "الأسئلة الشائعة حول النقل الفوري ونفس اليوم 24 ساعة بالرياض"
              : "24/7 Urgent & Same-Day Movers in Riyadh — FAQs"}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {faqs.map((faq, idx) => (
              <div key={idx} className="rounded-2xl bg-slate-50 p-5 border border-slate-200 space-y-2">
                <h3 className="text-base font-black text-[#002B49]">{faq.q}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 8. Bottom Urgent CTA */}
        <section className="bg-gradient-to-r from-[#002B49] to-[#001A2E] text-white rounded-3xl p-8 sm:p-12 text-center space-y-5 shadow-xl">
          <h2 className="text-2xl sm:text-4xl font-black text-white">
            {isAr
              ? "تحتاج دينا نقل عفش بالرياض الآن؟ طواقمنا جاهزة للتحرك"
              : "Need Urgent Same-Day Movers in Riyadh Right Now?"}
          </h2>
          <p className="text-slate-200 max-w-2xl mx-auto text-sm sm:text-base">
            {isAr
              ? "اتصل الآن أو أرسل موقعك عبر واتساب لنرسل أقرب دينا مقفلة ونجاراً إلى بابك خلال 20–35 دقيقة."
              : "Call now or send your WhatsApp pin for a 20–35 minute standby closed Dyna & carpentry crew dispatch."}
          </p>
          <div className="flex flex-wrap justify-center gap-4 pt-2">
            <a
              href={`tel:+${phoneRaw}`}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#F5A623] hover:bg-[#D98D10] text-[#002B49] font-black text-sm shadow-lg"
              dir="ltr"
            >
              <Phone className="w-4 h-4 fill-[#002B49]" />
              <span>{phoneFormatted}</span>
            </a>
            <a
              href={`https://wa.me/${phoneRaw}?text=${encodeURIComponent(
                isAr
                  ? "أحتاج دينا نقل عفش فوري اليوم بالرياض"
                  : "I need urgent same-day movers in Riyadh"
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-white font-black text-sm shadow-lg"
            >
              <WhatsAppIcon className="w-4 h-4 text-white" />
              <span>{isAr ? "تواصل عبر واتساب الآن" : "Chat on WhatsApp Now"}</span>
            </a>
          </div>
        </section>
      </main>
    </div>
  );
};
