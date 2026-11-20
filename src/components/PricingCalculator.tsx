"use client";

import React, { useState } from "react";
import { Calculator, MessageCircle, Check, Info } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export const PricingCalculator: React.FC = () => {
  const { lang, t } = useLanguage();
  const phoneRaw = "966530328860";

  const [propertyType, setPropertyType] = useState<string>("apartment-small");
  const [fromDistrict, setFromDistrict] = useState<string>("");
  const [toDistrict, setToDistrict] = useState<string>("");
  const [includeAC, setIncludeAC] = useState<boolean>(true);
  const [includePackaging, setIncludePackaging] = useState<boolean>(true);
  const [includeStorage, setIncludeStorage] = useState<boolean>(false);

  // Price Calculation Logic (SAR)
  const basePrices: Record<string, number> = {
    studio: 350,
    "apartment-small": 550,
    "apartment-large": 850,
    "villa-medium": 1400,
    "villa-large": 2200,
    office: 1200,
  };

  const calculateEstimate = () => {
    let cost = basePrices[propertyType] || 550;
    if (includeAC) cost += 200;
    if (includePackaging) cost += 150;
    if (includeStorage) cost += 400;
    return cost;
  };

  const estimatedTotal = calculateEstimate();

  const handleSendToWhatsApp = () => {
    const selectedProp =
      t.calculator.propertyOptions.find((p) => p.value === propertyType)?.label || propertyType;

    const extras: string[] = [];
    if (includeAC) extras.push(t.calculator.acService);
    if (includePackaging) extras.push(t.calculator.packagingService);
    if (includeStorage) extras.push(t.calculator.storageService);

    const message =
      lang === "ar"
        ? `السلام عليكم، حسبت تكلفة النقل على موقعكم وأرغب بتأكيد الحجز:
- نوع السكن: ${selectedProp}
- من حي: ${fromDistrict || "غير محدد"}
- إلى حي: ${toDistrict || "غير محدد"}
- الخدمات الإضافية: ${extras.join(" + ") || "بدون"}
- التقدير المبدئي: ${estimatedTotal} ${t.calculator.sar}
يرجى إفادتي بالعرض النهائي والموعد المتاح.`
        : `Hello, I calculated my moving estimate on your website and would like to confirm:
- Property: ${selectedProp}
- From District: ${fromDistrict || "Not specified"}
- To District: ${toDistrict || "Not specified"}
- Add-on Services: ${extras.join(" + ") || "None"}
- Estimated Cost: ${estimatedTotal} ${t.calculator.sar}
Please provide final confirmation and available schedule.`;

    window.open(`https://wa.me/${phoneRaw}?text=${encodeURIComponent(message)}`, "_blank");
  };

  return (
    <section id="calculator" className="py-20 bg-surface-alt relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <span className="inline-block text-xs uppercase tracking-wider font-extrabold text-brand-primary bg-brand-primary-subtle px-3.5 py-1.5 rounded-full border border-blue-100">
            {t.calculator.tagline}
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-textUi-main">
            {t.calculator.title}
          </h2>
          <p className="text-textUi-body text-base sm:text-lg">
            {t.calculator.subtitle}
          </p>
        </div>

        {/* Interactive Estimator Card */}
        <div className="max-w-3xl mx-auto bg-white rounded-3xl p-6 sm:p-10 shadow-custom-lg border border-borderUi-subtle">
          
          <div className="space-y-6">
            {/* 1. Property Type */}
            <div>
              <label className="block text-sm font-bold text-textUi-main mb-2">
                {t.calculator.propertyType}
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
                {t.calculator.propertyOptions.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setPropertyType(opt.value)}
                    className={`p-3.5 rounded-xl text-xs font-bold text-center border transition-all ${
                      propertyType === opt.value
                        ? "bg-brand-primary text-white border-brand-primary shadow-sm"
                        : "bg-slate-50 text-slate-700 hover:bg-slate-100 border-slate-200"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* 2. From & To Districts */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-textUi-main mb-1.5">
                  {t.calculator.fromArea}
                </label>
                <input
                  type="text"
                  placeholder={lang === "ar" ? "مثال: حي الصحافة" : "e.g. Al Sahafa"}
                  value={fromDistrict}
                  onChange={(e) => setFromDistrict(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-brand-primary text-sm bg-slate-50"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-textUi-main mb-1.5">
                  {t.calculator.toArea}
                </label>
                <input
                  type="text"
                  placeholder={lang === "ar" ? "مثال: حي الملقا" : "e.g. Al Malqa"}
                  value={toDistrict}
                  onChange={(e) => setToDistrict(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-brand-primary text-sm bg-slate-50"
                />
              </div>
            </div>

            {/* 3. Add-on Services Checkboxes */}
            <div>
              <label className="block text-sm font-bold text-textUi-main mb-2">
                {t.calculator.extraServices}
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <button
                  type="button"
                  onClick={() => setIncludeAC(!includeAC)}
                  className={`flex items-center gap-2.5 p-3 rounded-xl border text-xs font-semibold transition-all ${
                    includeAC
                      ? "bg-blue-50 border-brand-primary text-brand-primary"
                      : "bg-slate-50 border-slate-200 text-slate-600"
                  }`}
                >
                  <div
                    className={`w-4 h-4 rounded flex items-center justify-center border ${
                      includeAC ? "bg-brand-primary border-brand-primary text-white" : "border-slate-300"
                    }`}
                  >
                    {includeAC && <Check className="w-3 h-3" />}
                  </div>
                  <span>{t.calculator.acService}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setIncludePackaging(!includePackaging)}
                  className={`flex items-center gap-2.5 p-3 rounded-xl border text-xs font-semibold transition-all ${
                    includePackaging
                      ? "bg-blue-50 border-brand-primary text-brand-primary"
                      : "bg-slate-50 border-slate-200 text-slate-600"
                  }`}
                >
                  <div
                    className={`w-4 h-4 rounded flex items-center justify-center border ${
                      includePackaging ? "bg-brand-primary border-brand-primary text-white" : "border-slate-300"
                    }`}
                  >
                    {includePackaging && <Check className="w-3 h-3" />}
                  </div>
                  <span>{t.calculator.packagingService}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setIncludeStorage(!includeStorage)}
                  className={`flex items-center gap-2.5 p-3 rounded-xl border text-xs font-semibold transition-all ${
                    includeStorage
                      ? "bg-blue-50 border-brand-primary text-brand-primary"
                      : "bg-slate-50 border-slate-200 text-slate-600"
                  }`}
                >
                  <div
                    className={`w-4 h-4 rounded flex items-center justify-center border ${
                      includeStorage ? "bg-brand-primary border-brand-primary text-white" : "border-slate-300"
                    }`}
                  >
                    {includeStorage && <Check className="w-3 h-3" />}
                  </div>
                  <span>{t.calculator.storageService}</span>
                </button>
              </div>
            </div>

            {/* Result Box */}
            <div className="bg-gradient-to-r from-slate-900 to-slate-800 text-white rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-lg">
              <div>
                <p className="text-xs text-slate-400 font-medium">
                  {t.calculator.estimatedCost}
                </p>
                <div className="flex items-baseline gap-2 mt-1">
                  <span className="text-3xl sm:text-4xl font-extrabold text-brand-accent">
                    {estimatedTotal}
                  </span>
                  <span className="text-sm font-bold text-slate-300">
                    {t.calculator.sar}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleSendToWhatsApp}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-action-whatsapp hover:bg-action-whatsapp-hover text-white text-xs sm:text-sm font-extrabold shadow-md transition-all pulse-whatsapp"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{t.calculator.getExactQuote}</span>
              </button>
            </div>

            {/* Disclaimer */}
            <p className="text-xs text-slate-400 flex items-start gap-1.5">
              <Info className="w-4 h-4 text-slate-400 flex-shrink-0 mt-0.5" />
              <span>{t.calculator.disclaimer}</span>
            </p>

          </div>

        </div>

      </div>
    </section>
  );
};
