"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Phone,
  Clock,
  CheckCircle2,
  ClipboardCheck,
  AlertTriangle,
  Truck,
  FileCheck2,
  ChevronRight,
  ChevronLeft,
  ShieldCheck,
  DollarSign,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { Breadcrumb } from "@/components/Breadcrumb";
import { PackingVideosSection } from "@/components/PackingVideosSection";
import { useLanguage } from "@/context/LanguageContext";
import {
  MOVING_CHECKLIST_FAQS_AR,
  MOVING_CHECKLIST_FAQS_EN,
} from "@/data/movingChecklistData";

export const MovingChecklistContent: React.FC = () => {
  const { lang, dir, localePath } = useLanguage();
  const isAr = lang === "ar";
  const phoneRaw = "966530328860";
  const phoneFormatted = "0530328860";
  const ArrowIcon = dir === "rtl" ? ChevronLeft : ChevronRight;
  const faqs = isAr ? MOVING_CHECKLIST_FAQS_AR : MOVING_CHECKLIST_FAQS_EN;

  const truckBanSchedule = isAr
    ? [
        {
          window: "ذروة الصباح (نحو 05:30 – 08:30 ص)",
          status: "مقيدة على المحاور الرئيسية",
          corridors: "طريق الملك فهد، الدائري الشمالي والشرقي، طريق خريص",
          strategy: "نبدأ الفك والتغليف داخل المنزل عند 7:30 ص لتكون الدينا جاهزة للتحرك فور انتهاء الذروة.",
        },
        {
          window: "الفترة النهارية (08:30 ص – 03:30 م)",
          status: "مسموحة ومثالية للنقل",
          corridors: "كافة أحياء الرياض والشوارع الداخلية والدائرية",
          strategy: "الوقت الذهبي لتحرك دينات 4.5م و6م جامبو وإتمام نقل الشقق والفلل في نفس اليوم.",
        },
        {
          window: "ذروة المساء (نحو 03:30 – 09:00 م)",
          status: "منع مروري للشاحنات الكبيرة",
          corridors: "الطرق السريعة والدائرية الرئيسية بالرياض",
          strategy: "نستخدم ونيت 2 طن للمشاوير السريعة أو نُكمل التركيب داخل المنزل حتى فتح الطريق.",
        },
        {
          window: "الفترة الليلية (09:00 م – 05:30 ص)",
          status: "مفتوحة وأسرع عبور بالمدينة",
          corridors: "جميع طرق الرياض السريعة والرحلات بين المدن",
          strategy: "مثالية للنقل الليلي الهادئ أو انطلاق رحلات السفر إلى جدة ومكة والدمام وتبوك.",
        },
      ]
    : [
        {
          window: "Morning Rush (Approx. 05:30 – 08:30 AM)",
          status: "Restricted on Major Arteries",
          corridors: "King Fahd Rd, Northern & Eastern Ring Roads, Khurais Rd",
          strategy: "Our crew starts dismantling & packing at 7:30 AM so loading finishes as roads open.",
        },
        {
          window: "Midday Window (08:30 AM – 03:30 PM)",
          status: "Open & Ideal for Relocation",
          corridors: "All Riyadh districts, compounds & ring roads",
          strategy: "Prime window for 4.5m & 6m Jumbo Dynas to complete apartment & villa shifts same-day.",
        },
        {
          window: "Evening Peak (Approx. 03:30 – 09:00 PM)",
          status: "Heavy-Truck Restriction",
          corridors: "Primary Riyadh highways & ring corridors",
          strategy: "We deploy compact 2-ton Wanait pickups or perform indoor reassembly until 9:00 PM.",
        },
        {
          window: "Night Window (09:00 PM – 05:30 AM)",
          status: "Open & Fastest Cross-City Transit",
          corridors: "All Riyadh expressways & intercity highways",
          strategy: "Ideal for low-traffic night moves and overnight Jeddah, Makkah, or Dammam dispatches.",
        },
      ];

  const checklistPhases = isAr
    ? [
        {
          phase: "قبل النقل بـ 7–14 يوماً",
          items: [
            "تحديد موعد تسليم العقار القديم والتنسيق مع المالك أو إدارة الكمباوند.",
            "تصوير الغرف والمطبخ وإرسال فيديو سريع عبر واتساب لتثبيت السعر ومقاس الدينا.",
            "فرز الأغراض غير المستخدمة والتبرع بها لتقليل عدد الكراتين والتكلفة.",
          ],
        },
        {
          phase: "قبل النقل بـ 2–3 أيام",
          items: [
            "طلب صور هويات السائقين وأرقام لوحات الدينا لتسليمها لأمن الكمباوند أو البرج.",
            "حجز مصعد الخدمة (Service Elevator) وتأكيد موقف الشاحنة أمام المدخل.",
            "ترقيم الغرف (غرفة رئيسية، مجلس، مطبخ) لتسهيل توزيع الكراتين في المنزل الجديد.",
          ],
        },
        {
          phase: "قبل النقل بـ 24 ساعة",
          items: [
            "فصل الثلاجة والفريزر قبل 12–24 ساعة وتجفيفهما تماماً لتفادي تسرب المياه.",
            "فك خراطيم الغسالة الأوتوماتيك وتفريغها، وتجهيز حقيبة المستندات والذهب والأدوية.",
            "شحن الجوالات والباور بانك وتجهيز زجاجات مياه باردة لفريق العمل.",
          ],
        },
        {
          phase: "يوم النقل والتسليم",
          items: [
            "التأكد من فرش لباد الحماية على الدرج الرخامي وداخل المصاعد قبل تنزيل الأثاث.",
            "عدّ الكراتين والأكياس ومراجعة أكياس مسامير غرف النوم وايكيا مع المشرف.",
            "تشغيل المكيفات بعد التركيب، وترك الثلاجة واقفة ساعتين قبل توصيل الكهرباء.",
          ],
        },
      ]
    : [
        {
          phase: "7–14 Days Before Moving",
          items: [
            "Confirm lease handover dates with your landlord or compound management.",
            "Send a 60-second WhatsApp walkthrough video to lock your fixed SAR quote & Dyna truck size.",
            "Declutter unused furniture or boxes to lower truck volume and moving time.",
          ],
        },
        {
          phase: "2–3 Days Before Moving",
          items: [
            "Request driver Iqama copies & Dyna plate numbers from us for gated compound permits.",
            "Reserve your tower's service elevator and clear a parking spot near the villa/lobby.",
            "Assign room color/number labels (Master, Majlis, Kitchen) for faster placement.",
          ],
        },
        {
          phase: "24 Hours Before Moving",
          items: [
            "Unplug and defrost refrigerators/freezers 12–24 hours early to prevent water leaks.",
            "Drain washing machine hoses and pack passports, Iqamas, jewelry & meds in a personal bag.",
            "Confirm your exact arrival window with our dispatch team on 0530328860.",
          ],
        },
        {
          phase: "On Moving Day",
          items: [
            "Verify felt floor runners and elevator pads are laid before heavy furniture is moved.",
            "Track labeled hardware pouches for IKEA Pax, beds, and curtain rods with the supervisor.",
            "Test re-mounted Split ACs and wait 2 hours before powering on the refrigerator.",
          ],
        },
      ];

  const permitTable = isAr
    ? [
        {
          property: "كمباوند سكني / الحي الدبلوماسي",
          docs: "صورة إقامة السائق + لوحة الدينا + رقم الفيلا",
          lead: "24 – 48 ساعة مسبقاً",
          hours: "الأحد–الخميس (8:00 ص – 4:30 م)",
        },
        {
          property: "أبراج سكنية (كافد / العليا)",
          docs: "تصريح إدارة المبنى + حجز مصعد الخدمات",
          lead: "24 ساعة مسبقاً",
          hours: "حسب نظام البرج (غالباً نهاراً)",
        },
        {
          property: "فيلا مستقلة أو شقة شارع عام",
          docs: "لا يلزم تصريح إدارة — تنسيق موقف أمام الباب فقط",
          lead: "نفس اليوم (فوري)",
          hours: "24/7 (مع مراعاة أوقات منع الشاحنات)",
        },
      ]
    : [
        {
          property: "Gated Compound / Diplomatic Quarter",
          docs: "Driver Iqama + Truck Plate + Villa/Unit No.",
          lead: "24 – 48 Hours Prior",
          hours: "Sun–Thu (8:00 AM – 4:30 PM)",
        },
        {
          property: "Residential Towers (KAFD / Al Olaya)",
          docs: "Building Management Permit + Service Lift Booking",
          lead: "24 Hours Prior",
          hours: "Per Tower Rules (Usually Daytime)",
        },
        {
          property: "Standalone Villa / Street Apartment",
          docs: "No Building Permit Needed — Curbside Parking Only",
          lead: "Same-Day Instant",
          hours: "24/7 (Respecting Riyadh Truck-Ban Hours)",
        },
      ];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* 1. Hero Section */}
      <section className="bg-gradient-to-b from-[#002B49] via-[#001D33] to-[#002B49] text-white pt-10 pb-16 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto space-y-8">
          <Breadcrumb
            items={[
              { name: { en: "Moving Process", ar: "خطوات النقل" }, href: "/process" },
              {
                name: {
                  en: "Riyadh Moving Checklist & Truck-Ban Hours",
                  ar: "دليل نقل العفش وأوقات منع الشاحنات بالرياض",
                },
              },
            ]}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F5A623]/20 border border-[#F5A623]/40 text-[#F5A623] text-xs font-black">
                <ClipboardCheck className="w-3.5 h-3.5" />
                <span>
                  {isAr
                    ? "تحديث 2027 • دليل أوقات منع الشاحنات وتصاريح الكمباوندات بالرياض"
                    : "2027 Updated Guide • Riyadh Truck-Ban Hours & Permit Checklist"}
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black leading-tight text-white">
                {isAr ? (
                  <>
                    دليل نقل العفش وأوقات منع الشاحنات في الرياض{" "}
                    <span className="text-[#F5A623]">(تحديث 2027)</span>
                  </>
                ) : (
                  <>
                    Riyadh Moving Checklist, Truck-Ban Hours &amp;{" "}
                    <span className="text-[#F5A623]">Permit Guide (2027)</span>
                  </>
                )}
              </h1>

              <p className="mc-summary text-slate-200 text-sm sm:text-base leading-relaxed">
                {isAr
                  ? "قبل حجز دينا نقل عفش بالرياض، تعرف على أوقات منع الشاحنات في الطرق الدائرية وطريق الملك فهد (الذروة الصباحية 5:30–8:30 ص والمسائية 3:30–9:00 م)، أوقات منع دخول الدينات في رمضان ومواسم المدارس، ومتطلبات تصاريح الكمباوندات، وقائمة الفحص الكاملة من 14 يوماً قبل النقل."
                  : "Plan a delay-free move in Riyadh with verified 2027 Riyadh truck-ban hours (morning rush ~5:30–8:30 AM & evening peak ~3:30–9:00 PM on major arteries), Ramadan/school-term rules, compound security permit templates, and our complete 4-phase household moving checklist."}
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href={localePath("/prices")}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#F5A623] hover:bg-[#D98D10] text-[#002B49] font-black text-sm shadow-lg"
                >
                  <DollarSign className="w-4 h-4" />
                  <span>{isAr ? "اطلع على أسعار 2027" : "View 2027 SAR Prices"}</span>
                </Link>
                <a
                  href={`https://wa.me/${phoneRaw}?text=${encodeURIComponent(
                    isAr
                      ? "السلام عليكم، أرغب في تنسيق موعد نقل عفش بالرياض خارج أوقات المنع."
                      : "Hello, I want to schedule a Riyadh move within permitted truck hours."
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-white font-black text-sm shadow-lg"
                >
                  <WhatsAppIcon className="w-4 h-4 text-white" />
                  <span>{isAr ? "نسق موعدك عبر واتساب" : "Schedule via WhatsApp"}</span>
                </a>
                <a
                  href={`tel:+${phoneRaw}`}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-black text-sm border border-white/20"
                  dir="ltr"
                >
                  <Phone className="w-4 h-4 text-[#F5A623]" />
                  <span>{phoneFormatted}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative w-full h-[270px] sm:h-[330px] rounded-3xl overflow-hidden border-2 border-white/15 shadow-2xl">
                <Image
                  src="/images/moving-checklist-riyadh.webp"
                  alt={
                    isAr
                      ? "تجهيز كراتين نقل العفش وأوقات منع الشاحنات بالرياض"
                      : "Riyadh moving checklist boxes, bubble wrap and packing preparation"
                  }
                  fill
                  priority
                  sizes="(max-width: 1023px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-16">
        {/* 2. 2027 Riyadh Truck-Ban Hours Table */}
        <section className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-sm space-y-6">
          <div className="max-w-3xl space-y-2">
            <h2 className="text-2xl sm:text-3xl font-black text-[#002B49]">
              {isAr
                ? "أوقات منع الشاحنات في الرياض 2027 وكيف نجدول رحلتك"
                : "2027 Riyadh Truck-Ban Hours & Moving Dispatch Windows"}
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              {isAr
                ? "جدول عملي لفترات السماح والمنع على طرق الرياض الرئيسية لضمان وصول الدينا في موعدها دون توقف:"
                : "How Riyadh Traffic Department peak-hour restrictions affect moving trucks—and how we schedule around them:"}
            </p>
          </div>

          {/* Mobile Truck-Ban Cards */}
          <div className="md:hidden space-y-3">
            {truckBanSchedule.map((row, i) => (
              <div key={i} className="rounded-2xl border border-slate-200 bg-slate-50 p-4 space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-sm font-black text-[#002B49]">{row.window}</h3>
                  <span className="shrink-0 px-2 py-0.5 rounded-md bg-amber-100 text-[#002B49] text-[11px] font-black">
                    {row.status}
                  </span>
                </div>
                <p className="text-xs text-slate-600">{row.corridors}</p>
                <p className="text-xs font-bold text-emerald-800 pt-1 border-t border-slate-200">{row.strategy}</p>
              </div>
            ))}
          </div>

          <div className="hidden md:block overflow-x-auto rounded-2xl border border-slate-200">
            <table className="w-full text-start border-collapse text-sm">
              <thead>
                <tr className="bg-[#002B49] text-white">
                  <th className="py-3.5 px-4 text-start font-black">
                    {isAr ? "الفترة الزمنية" : "Time Window"}
                  </th>
                  <th className="py-3.5 px-4 text-start font-black">
                    {isAr ? "حالة المرور للشاحنات" : "Truck Access Status"}
                  </th>
                  <th className="py-3.5 px-4 text-start font-black">
                    {isAr ? "المحاور المشمولة" : "Affected Corridors"}
                  </th>
                  <th className="py-3.5 px-4 text-start font-black">
                    {isAr ? "خطة التنفيذ لدينا" : "Our Dispatch Strategy"}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {truckBanSchedule.map((row, i) => (
                  <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                    <td className="py-3.5 px-4 font-bold text-[#002B49]">{row.window}</td>
                    <td className="py-3.5 px-4 font-bold text-slate-800">{row.status}</td>
                    <td className="py-3.5 px-4 text-slate-600">{row.corridors}</td>
                    <td className="py-3.5 px-4 text-slate-700">{row.strategy}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500">
            {isAr
              ? "* ملاحظة: قد تتغير ساعات المنع الرسمية خلال شهر رمضان المبارك ومواسم المدارس حسب تحديثات المرور، ويتولى فريق التشغيل لدينا التأكد من المسار يومياً."
              : "* Note: Exact restriction windows may shift during Ramadan and school terms per Riyadh Traffic Department notices; our dispatch desk verifies corridor rules daily."}
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center pt-4 border-t border-slate-100">
            <div className="lg:col-span-5 relative h-[210px] sm:h-[240px] rounded-2xl overflow-hidden border border-slate-200">
              <Image
                src="/images/riyadh-truck-ban-fleet.webp"
                alt={
                  isAr
                    ? "أوقات منع دخول الدينات والشاحنات بالرياض وتنسيق أسطول النقل"
                    : "Closed Dyna fleet scheduled outside Riyadh truck-ban hours"
                }
                fill
                sizes="(max-width: 1023px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
            <div className="lg:col-span-7 space-y-2.5">
              <h3 className="text-xl font-black text-[#002B49]">
                {isAr
                  ? "أوقات منع الشاحنات في الرياض خلال رمضان ومواسم المدارس"
                  : "Ramadan & School-Season Riyadh Truck-Ban Adjustments"}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {isAr
                  ? "يتكرر البحث عن متى يمنع دخول الشاحنات في الرياض خلال شهر رمضان وبداية العام الدراسي؛ حيث تشدد الإدارة العامة للمرور الرقابة على طريق الملك فهد والدائري الشمالي والشرقي قبل الإفطار وعند خروج المدارس. نجدول شاحناتنا بين 10:00 ص – 3:00 عصراً أو ليلاً بعد 9:30 م."
                  : "During Ramadan and school-term openings, Riyadh Traffic shifts peak restrictions around pre-Iftar hours and morning/afternoon school commutes. Our dispatch team routes 4.5m/6m Dynas in open daytime slots or after 9:30 PM so your move stays on schedule."}
              </p>
            </div>
          </div>
        </section>

        {/* 3. 4-Phase Riyadh Moving Checklist */}
        <section className="space-y-8">
          <div className="max-w-3xl space-y-2">
            <h2 className="text-2xl sm:text-3xl font-black text-[#002B49]">
              {isAr
                ? "قائمة فحص ونصائح نقل العفش بالرياض (من 14 يوماً قبل الانتقال)"
                : "Complete 4-Phase Riyadh Moving Checklist"}
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              {isAr
                ? "اتبع هذه الخطوات المرتبة زمنياً لتفادي أي ارتباك أو تلف للأجهزة والأثاث في يوم الانتقال:"
                : "Follow this chronological checklist to avoid compound gate delays, fridge leaks, or lost hardware:"}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {checklistPhases.map((p, idx) => (
              <div
                key={idx}
                className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-4"
              >
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#002B49] text-[#F5A623] text-xs font-black">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{p.phase}</span>
                </div>
                <ul className="space-y-3">
                  {p.items.map((item, iIdx) => (
                    <li key={iIdx} className="flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed">
                      <CheckCircle2 className="w-4 h-4 text-emerald-700 flex-shrink-0 mt-1" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* 4. Compound & Building Permit Requirements Table */}
        <section className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-sm space-y-6">
          <div className="max-w-3xl space-y-2">
            <h2 className="text-2xl sm:text-3xl font-black text-[#002B49]">
              {isAr
                ? "متطلبات تصاريح دخول الكمباوندات والأبراج السكنية بالرياض"
                : "Riyadh Compound & Residential Tower Permit Requirements"}
            </h2>
          </div>

          {/* Mobile Permit Cards */}
          <div className="md:hidden space-y-3">
            {permitTable.map((row, i) => (
              <div key={i} className="rounded-2xl border border-slate-200 bg-slate-50 p-4 space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-sm font-black text-[#002B49]">{row.property}</h3>
                  <span className="shrink-0 text-[11px] font-black text-emerald-700">{row.lead}</span>
                </div>
                <p className="text-xs text-slate-700">{row.docs}</p>
                <p className="text-[11px] text-slate-500 font-semibold pt-1 border-t border-slate-200">{row.hours}</p>
              </div>
            ))}
          </div>

          <div className="hidden md:block overflow-x-auto rounded-2xl border border-slate-200">
            <table className="w-full text-start border-collapse text-sm">
              <thead>
                <tr className="bg-[#002B49] text-white">
                  <th className="py-3.5 px-4 text-start font-black">
                    {isAr ? "نوع السكن" : "Property Type"}
                  </th>
                  <th className="py-3.5 px-4 text-start font-black">
                    {isAr ? "المستندات المطلوبة" : "Required Details"}
                  </th>
                  <th className="py-3.5 px-4 text-start font-black">
                    {isAr ? "وقت التقديم المسبق" : "Advance Notice"}
                  </th>
                  <th className="py-3.5 px-4 text-start font-black">
                    {isAr ? "أوقات العمل المسموحة" : "Allowed Hours"}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {permitTable.map((row, i) => (
                  <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                    <td className="py-3.5 px-4 font-bold text-[#002B49]">{row.property}</td>
                    <td className="py-3.5 px-4 text-slate-700">{row.docs}</td>
                    <td className="py-3.5 px-4 font-semibold text-emerald-700">{row.lead}</td>
                    <td className="py-3.5 px-4 text-slate-600">{row.hours}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 5. 5 Costly Mistakes to Avoid */}
        <section className="bg-amber-50/70 border border-amber-200 rounded-3xl p-6 sm:p-10 space-y-5">
          <div className="flex items-center gap-2 text-[#002B49]">
            <AlertTriangle className="w-6 h-6 text-[#F5A623]" />
            <h2 className="text-2xl sm:text-3xl font-black text-[#002B49]">
              {isAr
                ? "5 أخطاء شائعة تجنبها عند نقل العفش في الرياض"
                : "5 Costly Moving Mistakes to Avoid in Riyadh"}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {(isAr
              ? [
                  {
                    t: "النقل في دينا مكشوفة صيفاً",
                    d: "حرارة الرياض تتجاوز 45° م؛ الشمس والغبار يتلفان الكنب والخشب خلال دقائق بدون صندوق مقفل.",
                  },
                  {
                    t: "نسيان حبس فريون المكيفات",
                    d: "فك المكيف بدون حبس الغاز يضيع الفريون ويكلفك إعادة تعبئة وتنظيف مواسير لاحقاً.",
                  },
                  {
                    t: "تشغيل الثلاجة فور الوصول",
                    d: "تحريك الثلاجة يحرك زيت الكمبروسر؛ انتظر ساعتين بعد تثبيتها عمودياً قبل توصيل الكهرباء.",
                  },
                  {
                    t: "تجاهل تصريح الكمباوند حتى الصباح",
                    d: "منع البوابة للشاحنة يضيع نصف اليوم؛ أرسل الهويات واللوحات للإدارة قبل 24 ساعة.",
                  },
                  {
                    t: "عدم تغليف الزوايا والرخام",
                    d: "أكثر التلفيات تحدث عند زوايا الأبواب والدرج؛ اطلب لباد حماية وحاميات زوايا.",
                  },
                ]
              : [
                  {
                    t: "Using Open Trucks in 45°C Heat",
                    d: "Riyadh sun and dust storms warp wood and stain sofas—always book an enclosed box Dyna.",
                  },
                  {
                    t: "Skipping Split AC Freon Lock",
                    d: "Unbolting AC pipes without pumping down gas wastes refrigerant and damages compressors.",
                  },
                  {
                    t: "Plugging In the Fridge Immediately",
                    d: "Let compressor oil settle upright for 2 hours after delivery before powering on.",
                  },
                  {
                    t: "Waiting Until Morning for Gate Passes",
                    d: "Unannounced trucks get turned away at compound gates—submit IDs 24h in advance.",
                  },
                  {
                    t: "Skipping Stair & Elevator Padding",
                    d: "Scuffed compound lobbies can cost your security deposit; insist on felt runners.",
                  },
                ]
            ).map((m, i) => (
              <div key={i} className="bg-white rounded-2xl p-5 border border-amber-200/80 space-y-1.5">
                <h3 className="text-base font-black text-[#002B49]">{m.t}</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{m.d}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 6. Packing Videos Section */}
        <PackingVideosSection
          variant="embedded"
          badgeText={{
            en: "On-Site Packing Checklist",
            ar: "تطبيق عملي لمعايير التغليف",
          }}
          titleText={{
            en: "Watch Proper 5-Layer Furniture Wrapping Before Moving Day",
            ar: "شاهد الطريقة الصحيحة لتغليف الأثاث قبل التحميل بالرياض",
          }}
          subtitleText={{
            en: "See how our crew protects sofas, corners, and household boxes using bubble wrap and stretch film.",
            ar: "تطبيق عملي لتغليف الكنب والغرف والكراتين وفق قائمة الفحص الاحترافية.",
          }}
        />

        {/* 7. Internal Linking Funnel */}
        <section className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-sm space-y-5">
          <h2 className="text-2xl font-black text-[#002B49]">
            {isAr ? "صفحات وأدوات تساعدك في التخطيط" : "Next Steps: Prices, Fleet & Specialized Moving"}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 text-sm">
            {[
              { href: "/prices", ar: "جدول الأسعار الرسمي 2027", en: "2027 Moving Price Guide" },
              { href: "/villa-moving-riyadh", ar: "نقل عفش فلل بالرياض", en: "Villa Moving in Riyadh" },
              { href: "/compound-moving-riyadh", ar: "نقل عفش للكمباوندات", en: "Compound & Expat Moving" },
              { href: "/house-shifting-riyadh", ar: "نقل عفش منازل بالرياض", en: "House Shifting Riyadh" },
              { href: "/fleet", ar: "مقاسات شاحنات الدينا", en: "Closed Dyna Fleet Specs" },
              { href: "/storage-riyadh", ar: "تخزين اثاث بالرياض", en: "Climate-Safe Storage" },
              { href: "/areas", ar: "تغطية 97 حياً بالرياض", en: "97 Riyadh Districts" },
              { href: "/routes", ar: "النقل بين مدن المملكة", en: "Intercity Saudi Routes" },
            ].map((l) => (
              <Link
                key={l.href}
                href={localePath(l.href)}
                className="p-4 rounded-2xl bg-slate-50 border border-slate-200 hover:border-[#F5A623] font-black text-[#002B49] flex items-center justify-between gap-2"
              >
                <span>{isAr ? l.ar : l.en}</span>
                <ArrowIcon className="w-4 h-4 text-[#F5A623] flex-shrink-0" />
              </Link>
            ))}
          </div>
        </section>

        {/* 8. FAQs */}
        <section id="faqs" className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-sm space-y-6">
          <h2 className="text-2xl sm:text-3xl font-black text-[#002B49]">
            {isAr
              ? "أسئلة شائعة عن أوقات منع الشاحنات ونصائح النقل بالرياض"
              : "Riyadh Truck-Ban Hours & Moving Checklist FAQs"}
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

        {/* 9. Bottom CTA */}
        <section className="bg-gradient-to-r from-[#002B49] to-[#001A2E] text-white rounded-3xl p-8 sm:p-12 text-center space-y-5 shadow-xl">
          <h2 className="text-2xl sm:text-4xl font-black text-white">
            {isAr
              ? "جاهز لحجز موعد نقل عفش مضبوط خارج أوقات المنع؟"
              : "Ready to Book a Delay-Free Riyadh Move?"}
          </h2>
          <p className="text-slate-200 max-w-2xl mx-auto text-sm sm:text-base">
            {isAr
              ? "دعنا ننسق لك توقيت الدينا وتصريح الكمباوند والنجارين والتغليف بـ 5 طبقات بسعر ثابت."
              : "Let our dispatch team handle truck-ban timing, compound gate passes, carpentry, and 5-layer packing at a fixed SAR rate."}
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
              href={`https://wa.me/${phoneRaw}`}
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
