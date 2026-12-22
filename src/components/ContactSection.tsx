"use client";

import React, { useState } from "react";
import { Phone, Clock, MapPin, Send } from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { useLanguage } from "@/context/LanguageContext";

export const ContactSection: React.FC = () => {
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
    <section id="contact" className="py-20 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <span className="inline-block text-xs uppercase tracking-wider font-extrabold text-[#002B49] bg-blue-50 px-4 py-1.5 rounded-full border border-blue-200">
            {t.contact.tagline}
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900">
            {lang === "ar" ? (
              <>
                تواصل معنا واحصل على <span className="text-[#F5A623]">عرض سعر فوري</span>
              </>
            ) : (
              <>
                Get in Touch &amp; Book Your <span className="text-[#F5A623]">Move Today</span>
              </>
            )}
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            {t.contact.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Direct Contact Cards (5 Cols) */}
          <div className="lg:col-span-5 space-y-4">
            {/* Phone Card */}
            <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-custom-sm flex items-start gap-4 hover:border-[#F5A623] transition-all">
              <div className="w-12 h-12 rounded-2xl bg-blue-50 text-[#002B49] flex items-center justify-center flex-shrink-0">
                <Phone className="w-6 h-6 text-[#F5A623]" />
              </div>
              <div className="space-y-1">
                <h3 className="font-bold text-base text-slate-900">
                  {t.contact.directCards.callTitle}
                </h3>
                <p className="text-xs text-slate-500">
                  {t.contact.directCards.callSubtitle}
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

            {/* WhatsApp Card with Real Icon */}
            <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-custom-sm flex items-start gap-4 hover:border-[#25D366] transition-all">
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-[#25D366] flex items-center justify-center flex-shrink-0">
                <WhatsAppIcon className="w-6 h-6 text-[#25D366]" />
              </div>
              <div className="space-y-1">
                <h3 className="font-bold text-base text-slate-900">
                  {t.contact.directCards.waTitle}
                </h3>
                <p className="text-xs text-slate-500">
                  {t.contact.directCards.waSubtitle}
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
                    <span>{t.contact.directCards.waBtn}</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Working Hours Card */}
            <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-custom-sm flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-amber-50 text-[#F5A623] flex items-center justify-center flex-shrink-0">
                <Clock className="w-6 h-6 text-[#F5A623]" />
              </div>
              <div className="space-y-1">
                <h3 className="font-bold text-base text-slate-900">
                  {t.contact.directCards.hoursTitle}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed font-medium">
                  {t.contact.directCards.hoursVal}
                </p>
              </div>
            </div>

            {/* Location & Coverage Card */}
            <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-custom-sm flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-blue-50 text-[#002B49] flex items-center justify-center flex-shrink-0">
                <MapPin className="w-6 h-6 text-[#002B49]" />
              </div>
              <div className="space-y-1">
                <h3 className="font-bold text-base text-slate-900">
                  {t.contact.directCards.locTitle}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed font-medium">
                  {t.contact.directCards.locVal}
                </p>
              </div>
            </div>
          </div>

          {/* Direct WhatsApp Forwarding Form (7 Cols) */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-9 border border-slate-200 shadow-custom-lg">
            <h3 className="text-xl sm:text-2xl font-black text-slate-900 mb-6">
              {lang === "ar" ? "أرسل بياناتك للحصول على تسعيرة دقيقة" : "Send Details for an Instant Booking Confirmation"}
            </h3>

            <form
              onSubmit={handleSubmit}
              toolname="request_moving_quote"
              tooldescription="Request an instant moving and packing quote in Riyadh by submitting name, phone number, service type, and pickup/destination districts."
              className="space-y-4"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-800 mb-1.5">
                    {t.contact.form.name} *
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
                    {t.contact.form.phone} *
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
                <label htmlFor="contact-service" className="block text-xs font-bold text-slate-800 mb-1.5">
                  {t.contact.form.service}
                </label>
                <select
                  id="contact-service"
                  aria-label={t.contact.form.service}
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
                    {t.contact.form.fromDistrict}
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
                    {t.contact.form.toDistrict}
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
                  {t.contact.form.message}
                </label>
                <textarea
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={
                    lang === "ar"
                      ? "اكتب أي تفاصيل إضافية عن كمية الأثاث أو الطابق أو الموعد المفضل..."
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
                <span>{submitted ? t.contact.form.successMessage : (lang === "ar" ? "إرسال وتأكيد الطلب عبر واتساب" : "Send & Confirm On WhatsApp")}</span>
              </button>
            </form>
          </div>

        </div>

      </div>
    </section>
  );
};
