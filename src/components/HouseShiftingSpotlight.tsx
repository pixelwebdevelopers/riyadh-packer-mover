"use client";

import React from "react";
import Link from "next/link";
import { Home, CheckCircle2, ArrowRight, ArrowLeft, ShieldCheck } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export const HouseShiftingSpotlight: React.FC = () => {
  const { lang, localePath } = useLanguage();
  const isAr = lang === "ar";
  const ArrowIcon = isAr ? ArrowLeft : ArrowRight;

  const tiers = isAr
    ? [
        { label: "استوديو / غرفة وصالة", truck: "دينا 4.5م", price: "300 – 450 ريال" },
        { label: "شقة غرفتين وصالة", truck: "دينا 4.5م", price: "450 – 650 ريال" },
        { label: "شقة 3 غرف وصالة", truck: "دينا جامبو 6م", price: "650 – 950 ريال" },
        { label: "فيلا كاملة / تاون هاوس", truck: "2 دينا مقفلة", price: "1,500+ ريال" },
        { label: "نقل مكتب / شركة", truck: "فريق تقني ونجارة", price: "حسب المعاينة" },
      ]
    : [
        { label: "Studio / 1-Bed Flat", truck: "4.5m Dyna", price: "300 – 450 SAR" },
        { label: "2-Bed Apartment Moving", truck: "4.5m Dyna", price: "450 – 650 SAR" },
        { label: "3-Bed Apartment Moving", truck: "6m Jumbo Dyna", price: "650 – 950 SAR" },
        { label: "Family Villa Moving", truck: "2 Closed Dynas", price: "1,500+ SAR" },
        { label: "Office Relocation", truck: "IT & Carpentry Crew", price: "Custom Quote" },
      ];

  const highlights = isAr
    ? [
        "شاحنات دينا مقفلة ومبطنة بالكامل ضد غبار وحرارة الرياض",
        "نجارون محترفون لفك وتركيب غرف نوم ايكيا والإيطالي والمطابخ",
        "تغليف خماسي الطبقات بالفقاعات والكراتين المقواة مع فك وتركيب المكيفات",
        "التزام كامل بتصاريح دخول الكمباوندات وحماية المصاعد والممرات",
      ]
    : [
        "100% enclosed, felt-lined Dyna box trucks shielded from dust & summer heat",
        "Certified master carpenters for IKEA, European bedrooms & modular kitchens",
        "5-layer bubble packing & cartons plus Freon-safe split AC installation & removal",
        "Full compliance with gated compound gate passes & elevator padding",
      ];

  return (
    <section id="pricing-preview" className="py-16 bg-white border-y border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="bg-gradient-to-br from-[#002B49] via-[#00223A] to-[#001728] rounded-3xl p-8 sm:p-12 text-white shadow-xl border border-blue-900/40">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F5A623]/15 border border-[#F5A623]/40 text-[#F5A623] text-xs font-extrabold">
                <Home className="w-3.5 h-3.5" />
                <span>
                  {isAr
                    ? "الخدمة الأكثر طلباً • نقل عفش منازل بالرياض"
                    : "2027 Official Rates • Movers in Riyadh"}
                </span>
              </div>

              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black leading-tight text-white">
                {isAr ? (
                  <>
                    دليل <span className="text-[#F5A623]">نقل عفش المنازل بالرياض</span> للشقق والفلل 2027
                  </>
                ) : (
                  <>
                    Complete <span className="text-[#F5A623]">House Shifting in Riyadh</span> &amp; 2027 Moving Prices
                  </>
                )}
              </h2>

              <p className="text-slate-200 text-sm sm:text-base leading-relaxed">
                {isAr
                  ? "سواء كنت تنتقل من شقة في العليا أو فيلا في الملقا والياسمين، نوفر لك خدمة نقل منزل متكاملة من الباب إلى الباب بأسعار ثابتة وشفافة تشمل الدينا المقفلة والنجارة والتغليف."
                  : "As a licensed moving company in Riyadh, we handle villa moving, apartment moving, and furniture moving across North, East, Central, West, and South districts with transparent SAR pricing."}
              </p>

              <ul className="space-y-2.5">
                {highlights.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-100">
                    <CheckCircle2 className="w-4 h-4 text-[#F5A623] flex-shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href={localePath("/house-shifting-riyadh")}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#F5A623] hover:bg-[#D98D10] text-[#002B49] font-black text-xs sm:text-sm shadow-lg transition-all"
                >
                  <span>
                    {isAr
                      ? "تصفح دليل نقل عفش المنازل"
                      : "Explore House Shifting Riyadh Guide"}
                  </span>
                  <ArrowIcon className="w-4 h-4" />
                </Link>
                <Link
                  href={localePath("/prices")}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/20 font-bold text-xs sm:text-sm transition-all"
                >
                  <span>{isAr ? "جدول الأسعار الكامل" : "Full 2027 Pricing Guide"}</span>
                  <ArrowIcon className="w-4 h-4" />
                </Link>
                <Link
                  href={localePath("/villa-moving-riyadh")}
                  className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-[#F5A623] border border-white/20 font-bold text-xs sm:text-sm transition-all"
                >
                  <span>{isAr ? "نقل عفش فلل بالرياض" : "Villa Moving Riyadh"}</span>
                </Link>
                <Link
                  href={localePath("/compound-moving-riyadh")}
                  className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-emerald-300 border border-white/20 font-bold text-xs sm:text-sm transition-all"
                >
                  <span>{isAr ? "نقل عفش للكمباوندات" : "Compound & Expat Moving"}</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 bg-white/5 backdrop-blur-sm border border-white/15 rounded-2xl p-5 sm:p-6 space-y-4">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <span className="text-sm font-black text-white">
                  {isAr ? "جدول أسعار نقل الأثاث بالرياض 2027" : "2027 Riyadh Moving & Shifting Rates"}
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-400">
                  <ShieldCheck className="w-4 h-4" />
                  {isAr ? "سعر ثابت" : "Fixed Quote"}
                </span>
              </div>

              {/* Mobile Rate Cards */}
              <div className="sm:hidden space-y-2.5">
                {tiers.map((tier, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border border-white/10 bg-white/5 p-3 flex items-center justify-between gap-3"
                  >
                    <div>
                      <p className="text-xs font-bold text-slate-100">{tier.label}</p>
                      <p className="text-[11px] text-slate-300 mt-0.5">{tier.truck}</p>
                    </div>
                    <span className="shrink-0 text-xs font-black text-[#F5A623] bg-[#001D33] px-2.5 py-1 rounded-lg border border-white/10">
                      {tier.price}
                    </span>
                  </div>
                ))}
              </div>

              {/* Desktop Rate Table */}
              <div className="hidden sm:block overflow-x-auto rounded-xl border border-white/10">
                <table className="w-full text-start border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="bg-white/10 text-[#F5A623]">
                      <th className="py-2.5 px-3 text-start font-black">
                        {isAr ? "نوع السكن" : "Property Type"}
                      </th>
                      <th className="py-2.5 px-3 text-start font-black">
                        {isAr ? "الشاحنة" : "Fleet"}
                      </th>
                      <th className="py-2.5 px-3 text-start font-black">
                        {isAr ? "التكلفة (ريال)" : "2027 Rate"}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10">
                    {tiers.map((tier, idx) => (
                      <tr key={idx} className="hover:bg-white/5 transition-colors">
                        <td className="py-2.5 px-3 font-bold text-slate-100">{tier.label}</td>
                        <td className="py-2.5 px-3 text-slate-300">{tier.truck}</td>
                        <td className="py-2.5 px-3 font-black text-[#F5A623]">{tier.price}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <p className="text-[11px] text-slate-300 leading-relaxed pt-1">
                {isAr
                  ? "يشمل الدينا المقفلة، العمال، النجارين، ومستلزمات التغليف الأساسية."
                  : "Includes enclosed Dyna truck, loading crew, master carpenters & standard wrapping."}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
