"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import {
  Phone,
  Clock,
  MapPin,
  Send,
  MessageSquare,
  ShieldCheck,
  Camera,
  CheckCircle2,
  HelpCircle,
  ChevronDown,
  Building,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { Breadcrumb } from "@/components/Breadcrumb";
import { PageHero } from "@/components/PageHero";
import { useLanguage } from "@/context/LanguageContext";

export const ContactPageContent: React.FC = () => {
  const { lang, t } = useLanguage();
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const phoneRaw = "966530328860";
  const phoneFormatted = "+966 53 032 8860";

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState("Residential Villa & Apartment Moving");
  const [fromDistrict, setFromDistrict] = useState("");
  const [toDistrict, setToDistrict] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const w = window as unknown as { gtag?: (...args: unknown[]) => void };
    if (typeof w.gtag === "function") {
      w.gtag("event", "conversion", {
        send_to: "AW-18618100717/_BM5CNHV6McdEO3X5q1F",
      });
      try {
        sessionStorage.setItem("rpm_contact_conv_sent", "1");
      } catch {}
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);

    const w = window as unknown as { gtag?: (...args: unknown[]) => void };
    if (typeof w.gtag === "function") {
      w.gtag("event", "contact_form_submit", {
        service_type: service,
        language: lang,
      });
    }

    const waMsg =
      lang === "ar"
        ? `طلب عرض سعر جديد لنقل العفش:
- الاسم: ${name}
- الجوال: ${phone}
- الخدمة: ${service}
- من حي: ${fromDistrict || "غير محدد"}
- إلى حي: ${toDistrict || "غير محدد"}
- تفاصيل إضافية: ${message || "لا توجد"}`
        : `New Moving Inquiry:
- Name: ${name}
- Phone: ${phone}
- Service: ${service}
- From District: ${fromDistrict || "Not specified"}
- To District: ${toDistrict || "Not specified"}
- Details: ${message || "None"}`;

    setTimeout(() => {
      window.open(`https://wa.me/${phoneRaw}?text=${encodeURIComponent(waMsg)}`, "_blank");
      setSubmitted(false);
    }, 600);
  };

  const contactFaqs = [
    {
      q: {
        en: "How quickly can a moving Dyna arrive at my location in Riyadh?",
        ar: "كم يستغرق وصول دينا نقل العفش إلى موقعي في الرياض؟",
      },
      a: {
        en: "For immediate emergency bookings, our trucks are strategically stationed along the Northern Ring, King Fahd Road, and Khurais Road, achieving an average arrival time of 20 to 30 minutes across most Riyadh districts.",
        ar: "في حالات الحجز الفوري السريع، تتمركز شاحناتنا بالقرب من الدائري الشمالي وطريق الملك فهد وخريص، ونصل إلى موقعك في أغلب أحياء الرياض خلال 20 إلى 30 دقيقة.",
      },
    },
    {
      q: {
        en: "Can I receive an exact, binding price quote just by sending photos on WhatsApp?",
        ar: "هل يمكنني الحصول على تسعيرة دقيقة ونهائية فقط بإرسال صور بالواتساب؟",
      },
      a: {
        en: "Yes! Simply record a quick 30-second walkthrough video or photos of the rooms and furniture items you wish to move, and send them to our WhatsApp (+966 53 032 8860). Our dispatch supervisor will calculate the truck sizing and reply with a fixed, binding quote within 5 minutes.",
        ar: "نعم بالتأكيد! يكفي تصوير فيديو سريع أو صور للغرف والمفروشات وإرسالها عبر الواتساب (0530328860)، وسيقوم المشرف بتحديد حجم الشاحنة والعمالة وإرسال تسعيرة ثابتة خلال 5 دقائق.",
      },
    },
    {
      q: {
        en: "Do you operate on Fridays and during late night hours?",
        ar: "هل تعملون أيام الجمعة وفي الساعات المتأخرة من الليل؟",
      },
      a: {
        en: "Yes. We operate 24 hours a day, 7 days a week, including Fridays (after Friday prayer) and late night shifts, which are popular for avoiding Riyadh daytime heat and commercial traffic.",
        ar: "نعم، نعمل على مدار 24 ساعة طوال أيام الأسبوع بما في ذلك أيام الجمعة (بعد صلاة الجمعة) والفترات المسائية المتأخرة التي يفضلها الكثير لتفادي حرارة النهار وزحمة السير.",
      },
    },
    {
      q: {
        en: "How should I prepare building elevator and parking access on moving day?",
        ar: "كيف يجب أن أرتب لمصعد البناية وموقف الدينا في يوم النقل؟",
      },
      a: {
        en: "We advise reserving the building service elevator with your building security and reserving a close parking spot for our 4.5m or 6m Dyna truck to ensure loading proceeds smoothly and quickly.",
        ar: "ننصح دائماً بالتنسيق المسبق مع حارس العمارة لحجز مصعد الخدمات وتأمين موقف قريب لشاحنة الدينا (طول 4.5 إلى 6 أمتار) لتسريع عملية التحميل والتنزيل.",
      },
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      <Breadcrumb
        items={[
          {
            name: { en: "Contact Us", ar: "اتصل بنا" },
          },
        ]}
      />

      <PageHero
        badge={{
          en: "24/7 Available For Immediate Moving Bookings",
          ar: "متاحون على مدار 24 ساعة للحجوزات الفورية في الرياض",
        }}
        title={{
          en: "Contact Riyadh Packers Movers",
          ar: "اتصل بنا وتواصل مباشرة مع فريق التنسيق",
        }}
        subtitle={{
          en: "Speak directly with our central Riyadh dispatch team, send inventory photos on WhatsApp, or request an instant on-site moving quote.",
          ar: "تواصل هاتفياً أو عبر الواتساب مع منسق العمليات الرئيسي في الرياض للحصول على عرض سعر فوري أو حجز شاحنة دينا في أسرع وقت.",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 sm:py-20 space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Direct Contact Cards (5 Cols) */}
          <div className="lg:col-span-5 space-y-4">
            
            {/* Phone Card */}
            <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm flex items-start gap-4 hover:border-[#F5A623] transition-all">
              <div className="w-12 h-12 rounded-2xl bg-blue-50 text-[#002B49] flex items-center justify-center flex-shrink-0">
                <Phone className="w-6 h-6 text-[#F5A623]" />
              </div>
              <div className="space-y-1">
                <h2 className="font-bold text-base text-slate-900">
                  {lang === "ar" ? "الاتصال الهاتفي المباشر" : "Direct Phone Call"}
                </h2>
                <p className="text-xs text-slate-500">
                  {lang === "ar" ? "تحدث فوراً مع مسؤول التنسيق والحجوزات" : "Speak immediately with our Riyadh dispatch coordinator"}
                </p>
                <div className="pt-2">
                  <a
                    href={`tel:+${phoneRaw}`}
                    className="inline-flex items-center gap-2 text-sm font-black text-[#002B49] hover:underline"
                    dir="ltr"
                  >
                    <span>{phoneFormatted}</span>
                  </a>
                </div>
              </div>
            </div>

            {/* WhatsApp Card */}
            <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm flex items-start gap-4 hover:border-[#25D366] transition-all">
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-[#25D366] flex items-center justify-center flex-shrink-0">
                <WhatsAppIcon className="w-6 h-6 text-[#25D366]" />
              </div>
              <div className="space-y-1">
                <h2 className="font-bold text-base text-slate-900">
                  {lang === "ar" ? "تسعيرة الواتساب الفورية (5 دقائق)" : "5-Minute WhatsApp Estimation"}
                </h2>
                <p className="text-xs text-slate-500">
                  {lang === "ar" ? "أرسل صور العفش وسنرسل لك السعر فوراً" : "Send room photos or a video walkthrough for a fixed quote"}
                </p>
                <div className="pt-2">
                  <a
                    href={`https://wa.me/${phoneRaw}?text=${encodeURIComponent(
                      lang === "ar"
                        ? "السلام عليكم، أرغب بالحصول على تسعيرة لنقل العفش في الرياض."
                        : "Hello, I would like to get a moving quote in Riyadh."
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-black text-[#25D366] hover:underline"
                  >
                    <span>{lang === "ar" ? "مراسلة الواتساب المباشرة" : "Open WhatsApp Chat"}</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Hours Card */}
            <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-amber-50 text-[#F5A623] flex items-center justify-center flex-shrink-0">
                <Clock className="w-6 h-6 text-[#F5A623]" />
              </div>
              <div className="space-y-1">
                <h2 className="font-bold text-base text-slate-900">
                  {lang === "ar" ? "ساعات العمل والتغطية" : "Operational Hours"}
                </h2>
                <p className="text-xs text-slate-500">
                  {lang === "ar" ? "متاحون 24/7 طوال أيام الأسبوع" : "Available 24 hours a day, 7 days a week"}
                </p>
                <p className="text-xs text-emerald-700 font-bold pt-1">
                  {lang === "ar" ? "● ورديات ليلية ونهارية مستمرة" : "● Day and night moving shifts available"}
                </p>
              </div>
            </div>

            {/* Headquarters Location */}
            <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-slate-100 text-slate-700 flex items-center justify-center flex-shrink-0">
                <MapPin className="w-6 h-6 text-[#002B49]" />
              </div>
              <div className="space-y-1">
                <h2 className="font-bold text-base text-slate-900">
                  {lang === "ar" ? "المقر والمستودعات المركزية" : "Central Riyadh Hub"}
                </h2>
                <p className="text-xs text-slate-500 leading-relaxed">
                  {lang === "ar"
                    ? "طريق الملك فهد، حي العليا، الرياض 12211، المملكة العربية السعودية"
                    : "King Fahd Road, Al Olaya, Riyadh 12211, Kingdom of Saudi Arabia"}
                </p>
              </div>
            </div>

            {/* Team Visual Trust Card */}
            <div className="relative rounded-3xl overflow-hidden border border-slate-200 shadow-sm min-h-[220px]">
              <Image
                src="/images/crew-team.jpg"
                alt={lang === "ar" ? "فريق عمل دينا نقل عفش بالرياض" : "Full-time professional Riyadh moving crew"}
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#002B49]/90 via-black/40 to-transparent flex items-end p-5">
                <div>
                  <span className="text-[#F5A623] text-xs font-black block mb-0.5">
                    {lang === "ar" ? "طاقم عمل نظامي متكامل 100%" : "100% Certified Full-Time Staff"}
                  </span>
                  <p className="text-white text-xs leading-relaxed">
                    {lang === "ar"
                      ? "عمالة مدربة ونجارون متفرغون جاهزون للانطلاق الفوري لكافة أحياء الرياض."
                      : "Uniformed carpenters and movers ready for rapid dispatch across all Riyadh zones."}
                  </p>
                </div>
              </div>
            </div>

          </div>

          {/* Quick Quote Request Form (7 Cols) */}
          <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 shadow-sm">
            <div className="space-y-2 mb-6">
              <h2 className="text-2xl font-black text-[#002B49]">
                {lang === "ar" ? "احجز شاحنة دينا أو اطلب تسعيرة" : "Book a Dyna Truck or Get a Quote"}
              </h2>
              <p className="text-xs sm:text-sm text-slate-500">
                {lang === "ar"
                  ? "املأ النموذج وسيتم تحويلك فوراً للواتساب مع كامل التفاصيل لتثبيت الحجز"
                  : "Fill in the details below to generate an instant WhatsApp booking request"}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {lang === "ar" ? "الاسم الكريم *" : "Your Name *"}
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={lang === "ar" ? "مثال: عبدالله الشمري" : "e.g. John Doe"}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#002B49] bg-slate-50"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {lang === "ar" ? "رقم الجوال *" : "Phone Number *"}
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="05XXXXXXXX"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#002B49] bg-slate-50"
                    dir="ltr"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  {lang === "ar" ? "نوع الخدمة المطلوبة" : "Service Type"}
                </label>
                <select
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#002B49] bg-slate-50"
                >
                  <option value="Villa & Apartment Moving">
                    {lang === "ar" ? "نقل عفش شقق وفلل وقصور" : "Villa & Apartment Moving"}
                  </option>
                  <option value="Furniture Assembly Only">
                    {lang === "ar" ? "فك وتركيب أثاث ومطابخ فقط" : "Furniture Assembly Only"}
                  </option>
                  <option value="Packing & Cartons Supply">
                    {lang === "ar" ? "تغليف كرتوني وفقاعي وتوريد كراتين" : "Packing & Boxes Supply"}
                  </option>
                  <option value="Corporate Office Relocation">
                    {lang === "ar" ? "نقل مكاتب وشركات" : "Corporate Office Relocation"}
                  </option>
                  <option value="Split AC Servicing">
                    {lang === "ar" ? "فك وتركيب مكيفات سبليت" : "Split AC Servicing"}
                  </option>
                  <option value="Intercity Moving Across KSA">
                    {lang === "ar" ? "نقل بين مدن المملكة" : "Intercity Moving Across KSA"}
                  </option>
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {lang === "ar" ? "من حي (موقع التحميل)" : "From District (Pickup)"}
                  </label>
                  <input
                    type="text"
                    value={fromDistrict}
                    onChange={(e) => setFromDistrict(e.target.value)}
                    placeholder={lang === "ar" ? "مثال: حي الملقا" : "e.g. Al Malqa"}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#002B49] bg-slate-50"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {lang === "ar" ? "إلى حي (موقع التسليم)" : "To District (Delivery)"}
                  </label>
                  <input
                    type="text"
                    value={toDistrict}
                    onChange={(e) => setToDistrict(e.target.value)}
                    placeholder={lang === "ar" ? "مثال: حي الروضة" : "e.g. Al Rawdah"}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#002B49] bg-slate-50"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  {lang === "ar" ? "ملاحظات إضافية أو عدد الغرف" : "Additional Notes or Room Count"}
                </label>
                <textarea
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={
                    lang === "ar"
                      ? "أخبرنا بعدد الغرف، وجود مصعد، أو أي أثاث يحتاج فك وتركيب خاص..."
                      : "Mention room count, floor level, elevator availability, or fragile items..."
                  }
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#002B49] bg-slate-50"
                />
              </div>

              <button
                type="submit"
                disabled={submitted}
                className="w-full py-4 rounded-xl bg-[#002B49] hover:bg-[#F5A623] hover:text-[#002B49] text-white font-black text-sm shadow-md transition-all flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" />
                <span>
                  {submitted
                    ? lang === "ar"
                      ? "جارِ التحويل للواتساب..."
                      : "Opening WhatsApp..."
                    : lang === "ar"
                    ? "إرسال الطلب عبر الواتساب فوراً"
                    : "Send Request via WhatsApp Now"}
                </span>
              </button>
            </form>
          </div>

        </div>

        {/* Contact & Booking FAQs */}
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 shadow-sm space-y-6">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 text-slate-800 text-xs font-bold">
              <HelpCircle className="w-3.5 h-3.5 text-[#F5A623]" />
              <span>{lang === "ar" ? "الأسئلة الشائعة حول الحجز والتواصل" : "Booking & Dispatch FAQs"}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-[#002B49]">
              {lang === "ar" ? "إجابات فورية لأهم استفسارات العملاء" : "Quick Answers About Moving Booking"}
            </h2>
          </div>

          <div className="space-y-3 max-w-3xl mx-auto pt-4">
            {contactFaqs.map((faq, fIdx) => {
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
