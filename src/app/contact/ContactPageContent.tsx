"use client";

import React, { useState } from "react";
import { Phone, Clock, MapPin, Send, MessageSquare } from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { Breadcrumb } from "@/components/Breadcrumb";
import { PageHero } from "@/components/PageHero";
import { useLanguage } from "@/context/LanguageContext";

export const ContactPageContent: React.FC = () => {
  const { lang, t } = useLanguage();
  const phoneRaw = "966530328860";
  const phoneFormatted = "+966 53 032 8860";

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState("Residential Villa & Apartment Moving");
  const [fromDistrict, setFromDistrict] = useState("");
  const [toDistrict, setToDistrict] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);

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

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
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
                  {lang === "ar" ? "محادثة الواتساب الفورية" : "Instant WhatsApp Chat"}
                </h2>
                <p className="text-xs text-slate-500">
                  {lang === "ar" ? "أرسل صور العفش واحصل على تسعيرة في دقائق" : "Send photos or inventory list for a fast quote within minutes"}
                </p>
                <div className="pt-2">
                  <a
                    href={`https://wa.me/${phoneRaw}?text=${encodeURIComponent(
                      lang === "ar"
                        ? "السلام عليكم، أرغب بالتواصل المباشر بشأن نقل العفش بالرياض."
                        : "Hello, I want to inquire directly regarding moving in Riyadh."
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-black text-[#25D366] hover:underline"
                  >
                    <span>{lang === "ar" ? "مراسلة عبر واتساب" : "Chat on WhatsApp"}</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Working Hours Card */}
            <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-amber-50 text-[#F5A623] flex items-center justify-center flex-shrink-0">
                <Clock className="w-6 h-6 text-[#F5A623]" />
              </div>
              <div className="space-y-1">
                <h2 className="font-bold text-base text-slate-900">
                  {lang === "ar" ? "ساعات العمل الرسمية" : "Working Hours"}
                </h2>
                <p className="text-xs text-slate-600 leading-relaxed font-medium">
                  {lang === "ar"
                    ? "نعمل على مدار 24 ساعة طوال أيام الأسبوع (بما فيها أيام الجمعة والسبت والإجازات)"
                    : "Open 24 Hours / 7 Days a week (including Fridays, weekends & holidays)"}
                </p>
              </div>
            </div>

            {/* Location & Coverage Card */}
            <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-blue-50 text-[#002B49] flex items-center justify-center flex-shrink-0">
                <MapPin className="w-6 h-6 text-[#002B49]" />
              </div>
              <div className="space-y-1">
                <h2 className="font-bold text-base text-slate-900">
                  {lang === "ar" ? "المركز الرئيسي والتغطية" : "Headquarters & Area Coverage"}
                </h2>
                <p className="text-xs text-slate-600 leading-relaxed font-medium">
                  {lang === "ar"
                    ? "طريق الملك فهد، حي العليا، الرياض - سياراتنا متواجدة في كافة الأحياء"
                    : "King Fahd Road, Al Olaya, Riyadh, Saudi Arabia - Trucks stationed city-wide"}
                </p>
              </div>
            </div>

          </div>

          {/* Form Card (7 Cols) */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-9 border border-slate-200 shadow-lg">
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 mb-6">
              {lang === "ar" ? "أرسل بياناتك للحصول على تسعيرة دقيقة" : "Send Details for an Instant Booking Confirmation"}
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-800 mb-1.5">
                    {lang === "ar" ? "الاسم الكريم *" : "Your Name *"}
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={lang === "ar" ? "الاسم الكريم" : "Your Name"}
                    className="w-full px-4 py-3.5 rounded-xl border border-slate-200 focus:outline-none focus:border-[#F5A623] text-sm bg-slate-50"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-800 mb-1.5">
                    {lang === "ar" ? "رقم الجوال *" : "Mobile Number *"}
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="0530328860"
                    dir="ltr"
                    className="w-full px-4 py-3.5 rounded-xl border border-slate-200 focus:outline-none focus:border-[#F5A623] text-sm bg-slate-50"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1.5">
                  {lang === "ar" ? "الخدمة المطلوبة" : "Service Required"}
                </label>
                <select
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="w-full px-4 py-3.5 rounded-xl border border-slate-200 focus:outline-none focus:border-[#F5A623] text-sm bg-slate-50"
                >
                  <option value="Residential Villa & Apartment Moving">
                    {lang === "ar" ? "نقل عفش شقق وفلل بالرياض" : "Residential Moving (Apartments / Villas)"}
                  </option>
                  <option value="Furniture Assembly & AC Servicing">
                    {lang === "ar" ? "فك وتركيب أثاث ومطابخ ومكيفات" : "Furniture Assembly & AC Servicing"}
                  </option>
                  <option value="Corporate Office Relocation">
                    {lang === "ar" ? "نقل مكاتب ومؤسسات تجارية" : "Corporate Office Relocation"}
                  </option>
                  <option value="Full Bubble Wrap & Carton Packaging">
                    {lang === "ar" ? "تغليف شامل للأثاث والأجهزة" : "Full Bubble Wrap & Carton Packaging"}
                  </option>
                  <option value="Intercity Relocation (Jeddah, Dammam, etc.)">
                    {lang === "ar" ? "نقل عفش بين المدن (خارج الرياض)" : "Intercity Relocation (Jeddah, Dammam, etc.)"}
                  </option>
                  <option value="Book Moving Dyna Truck Only">
                    {lang === "ar" ? "حجز دينا نقل عفش فقط" : "Book Moving Dyna Truck Only"}
                  </option>
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-800 mb-1.5">
                    {lang === "ar" ? "الحي المنقول منه" : "Moving From (District)"}
                  </label>
                  <input
                    type="text"
                    value={fromDistrict}
                    onChange={(e) => setFromDistrict(e.target.value)}
                    placeholder={lang === "ar" ? "مثال: حي الروضة" : "e.g. Al Rawdah"}
                    className="w-full px-4 py-3.5 rounded-xl border border-slate-200 focus:outline-none focus:border-[#F5A623] text-sm bg-slate-50"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-800 mb-1.5">
                    {lang === "ar" ? "الحي المنقول إليه" : "Moving To (District)"}
                  </label>
                  <input
                    type="text"
                    value={toDistrict}
                    onChange={(e) => setToDistrict(e.target.value)}
                    placeholder={lang === "ar" ? "مثال: حي الياسمين" : "e.g. Al Yasmin"}
                    className="w-full px-4 py-3.5 rounded-xl border border-slate-200 focus:outline-none focus:border-[#F5A623] text-sm bg-slate-50"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1.5">
                  {lang === "ar" ? "تفاصيل إضافية (عدد الغرف، الأدوار، الموعد المفضل)" : "Additional Details"}
                </label>
                <textarea
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={
                    lang === "ar"
                      ? "اكتب أي تفاصيل عن كمية الأثاث أو الطابق أو الموعد المفضل..."
                      : "Write any details regarding furniture inventory, floor level, or preferred date..."
                  }
                  className="w-full px-4 py-3.5 rounded-xl border border-slate-200 focus:outline-none focus:border-[#F5A623] text-sm bg-slate-50"
                />
              </div>

              <button
                type="submit"
                disabled={submitted}
                className="w-full py-4 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-white font-black text-sm sm:text-base flex items-center justify-center gap-2.5 shadow-md transition-all active:scale-95"
              >
                <WhatsAppIcon className="w-5 h-5 text-white" />
                <span>
                  {submitted
                    ? (lang === "ar" ? "جاري تحويلك إلى الواتساب..." : "Redirecting to WhatsApp...")
                    : (lang === "ar" ? "إرسال وتأكيد الطلب عبر واتساب" : "Send & Confirm On WhatsApp")}
                </span>
              </button>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
};
