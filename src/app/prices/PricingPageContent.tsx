"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  DollarSign,
  Phone,
  CheckCircle2,
  HelpCircle,
  Truck,
  Users,
  Clock,
  ShieldCheck,
  ChevronDown,
  Info,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  Layers,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { Breadcrumb } from "@/components/Breadcrumb";
import { PackingVideosSection } from "@/components/PackingVideosSection";
import { useLanguage } from "@/context/LanguageContext";
import { PRICING_TABLE, ADDON_PRICING, PRICE_FACTORS } from "@/data/pricingData";

export const PricingPageContent: React.FC = () => {
  const { lang, dir, localePath } = useLanguage();
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const phoneRaw = "966530328860";
  const phoneFormatted = "0530328860";

  const ArrowIcon = dir === "rtl" ? ArrowLeft : ArrowRight;

  const faqs = [
    {
      q: {
        en: "How much does moving furniture cost inside Riyadh on average?",
        ar: "كم متوسط تكلفة وسعر نقل العفش داخل الرياض؟",
      },
      a: {
        en: "Moving prices inside Riyadh typically start from 300 to 450 SAR for a single room or studio, 450 to 650 SAR for a 2-bedroom apartment, 650 to 950 SAR for a 3-bedroom apartment, and 1,500 to 2,800+ SAR for detached villas. Prices include a closed Dyna truck, loading crew, and master carpentry dismantling and reassembly.",
        ar: "يبدأ سعر نقل العفش داخل الرياض عموماً من 300 إلى 450 ريال للاستوديو والغرفة الواحدة، ومن 450 إلى 650 ريال لشقة غرفتين وصالة، ومن 650 إلى 950 ريال لشقة 3 غرف وصالة، ويبدأ من 1,500 ريال للفلل الكاملة. السعر يشمل دينا مقفلة، عمال تحميل، وفك وتركيب غرف النوم.",
      },
    },
    {
      q: {
        en: "Does the quote include carpentry disassembly and reassembly?",
        ar: "هل السعر المعروض يشمل خدمات الفك والتركيب والنجارة؟",
      },
      a: {
        en: "Yes, our standard pricing packages include professional carpenters to dismantle beds, wardrobes, and closets in your current home and reassemble and level them in your new home.",
        ar: "نعم، كافة باقاتنا الأساسية تشمل نجارين متخصصين لفك الدواليب والأسرة والمجالس في الموقع القديم وإعادة تركيبها وضبط ميزان الأبواب والأدراج في المسكن الجديد.",
      },
    },
    {
      q: {
        en: "Are there any hidden costs or unexpected extra fees on moving day?",
        ar: "هل توجد أي رسوم إضافية أو تكاليف خفية غير متفق عليها؟",
      },
      a: {
        en: "No. We believe in 100% transparent pricing. Once the volume of furniture, floor numbers, and requirements are agreed upon via WhatsApp or phone, that fixed quote is final with zero surprise charges.",
        ar: "لا توجد أي رسوم خفية إطلاقاً. السعر المتفق عليه بعد توضيح حجم العفش والطوابق والخدمات المطلوبة يكون نهائياً وشاملاً لكافة مراحل النقل المتفق عليها.",
      },
    },
    {
      q: {
        en: "Can I get an immediate price quote via WhatsApp photos?",
        ar: "هل يمكنني الحصول على تسعيرة فورية عبر إرسال صور العفش بالواتساب؟",
      },
      a: {
        en: "Yes! Simply snap photos or a quick video of your rooms and send them to our WhatsApp desk (+966 53 032 8860). We will evaluate the volume and send you an exact, guaranteed quote within 5 minutes.",
        ar: "نعم بالتأكيد! يمكنك تصوير الغرف والمفروشات بفيديو قصير أو صور وإرسالها إلى رقم الواتساب المباشر (0530328860)، وسيقوم مسؤول الحجوزات بتحديد السعر الدقيق خلال 5 دقائق.",
      },
    },
    {
      q: {
        en: "How can I book cheap or affordable movers in Riyadh without risking damage?",
        ar: "كيف أحصل على نقل عفش رخيص بالرياض مع الحفاظ على سلامة الأثاث؟",
      },
      a: {
        en: "To get the lowest moving rate in Riyadh (from 250–350 SAR for studios/single items), pack small boxes and clothes yourself, book mid-week (Sunday–Wednesday) outside end-of-month rush, and choose a compact 2-ton Wanait or 4.5m closed Dyna.",
        ar: "للحصول على أرخص سعر نقل عفش بالرياض (يبدأ من 250–350 ريال للاستوديو والقطع المفردة)، قم بتعبئة الملابس والأغراض الشخصية بنفسك، واحجز في منتصف الأسبوع (الأحد–الأربعاء) بعيداً عن ضغط نهاية الشهر.",
      },
    },
    {
      q: {
        en: "Do you offer discounted intercity moving rates from Riyadh?",
        ar: "هل توفرون عروض نقل عفش رخيص من الرياض إلى المدن الأخرى؟",
      },
      a: {
        en: "Yes. Scheduling your move on our daily consolidated runs or return-trip backhaul Dynas between Riyadh and Jeddah, Makkah, Dammam, or Qassim saves up to 25%.",
        ar: "نعم، نقدم خصومات تصل إلى 25% عبر رحلات العودة اليومية والشحن المشترك الاقتصادي بين الرياض وجدة ومكة والدمام والقصيم.",
      },
    },
  ];

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* 1. Page Header & Answer-First Snippet for Google & AI Engines */}
      <section className="bg-gradient-to-b from-[#002B49] via-[#001D33] to-[#002B49] text-white pt-10 pb-16 px-4 sm:px-6 relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <Breadcrumb
            items={[
              {
                name: {
                  en: "Riyadh Moving Prices",
                  ar: "أسعار نقل العفش بالرياض",
                },
              },
            ]}
          />

          <div className="max-w-4xl mx-auto text-center mt-6 space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F5A623]/20 border border-[#F5A623]/40 text-[#F5A623] text-xs font-bold">
              <DollarSign className="w-3.5 h-3.5" />
              <span>
                {lang === "ar"
                  ? "دليل الأسعار الرسمي المحدث لعام 2027"
                  : "Official 2027 Transparent Moving Price Guide"}
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight leading-tight">
              {lang === "ar" ? (
                <>
                  كم سعر نقل العفش بالرياض؟ <br />
                  <span className="text-[#F5A623]">
                    جدول الأسعار وتكلفة النقل بالريال
                  </span>
                </>
              ) : (
                <>
                  Furniture Moving Cost in Riyadh <br />
                  <span className="text-[#F5A623]">
                    Official Price Guide in SAR
                  </span>
                </>
              )}
            </h1>

            {/* Answer-First Summary Box (AI Search & Google Snippet Magnet) */}
            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-5 sm:p-6 text-start max-w-3xl mx-auto mt-6 shadow-xl">
              <div className="flex items-start gap-3">
                <Info className="w-5 h-5 text-[#F5A623] flex-shrink-0 mt-0.5" />
                <p className="text-xs sm:text-sm text-slate-100 leading-relaxed font-medium">
                  {lang === "ar"
                    ? "تبدأ تكلفة نقل العفش داخل مدينة الرياض من 300 إلى 450 ريال للاستوديو والغرفة الواحدة، ومن 450 إلى 650 ريال لشقة غرفتين وصالة، وتتراوح بين 650 إلى 950 ريال لشقة 3 غرف وصالة، وتبدأ الفلل من 1,500 ريال. تشمل الخدمة سيارة دينا مقفلة، عمال تحميل، فك وتركيب غرف النوم، وتغليف لحماية الأثاث بدون أي رسوم خفية."
                    : "Moving furniture inside Riyadh starts from 300 to 450 SAR for a studio/1-bedroom, 450 to 650 SAR for a 2-bedroom apartment, 650 to 950 SAR for a 3-bedroom home, and 1,500 to 2,800+ SAR for villas. Pricing includes an enclosed Dyna truck, loading crew, carpentry disassembly/reassembly, and protective wrapping."}
                </p>
              </div>
            </div>

            {/* Quick Action Buttons */}
            <div className="pt-4 flex flex-wrap items-center justify-center gap-3">
              <a
                href={`tel:+${phoneRaw}`}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#F5A623] hover:bg-[#D98D10] text-[#002B49] font-black text-sm shadow-md transition-all"
              >
                <Phone className="w-4 h-4 fill-[#002B49]" />
                <span>{lang === "ar" ? "اتصل للتسعير: 0530328860" : "Call for Quote: 0530328860"}</span>
              </a>

              <a
                href={`https://wa.me/${phoneRaw}?text=${encodeURIComponent(
                  lang === "ar"
                    ? "السلام عليكم، أحتاج عرض سعر لنقل عفش داخل الرياض."
                    : "Hello, I would like an exact furniture moving quote in Riyadh."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-white font-black text-sm shadow-md transition-all"
              >
                <WhatsAppIcon className="w-4 h-4 text-white" />
                <span>{lang === "ar" ? "تسعير فوري عبر الواتساب" : "Instant WhatsApp Quote"}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Featured Visual: Transparent In-Home Quoting & Packing */}
      <section className="py-8 px-4 sm:px-6 max-w-7xl mx-auto -mt-10">
        <div className="bg-white rounded-3xl border border-slate-200 shadow-lg overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-0">
          <div className="lg:col-span-6 relative min-h-[300px] sm:min-h-[360px] lg:min-h-full">
            <Image
              src="/images/prices-hero.jpg"
              alt={lang === "ar" ? "فريق عمل محترف يقوم بتسعير وتغليف العفش داخل فيلا بالرياض" : "Professional moving team packing and inventorying furniture in a Riyadh villa"}
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent lg:hidden" />
            <div className="absolute bottom-4 start-4 end-4 text-white text-xs font-bold lg:hidden bg-black/40 backdrop-blur-sm p-2.5 rounded-xl">
              {lang === "ar" ? "معاينة دقيقة، ترقيم للصناديق، وتغليف أصلي لحماية المقتنيات" : "Accurate inventory, labeled boxes, and certified packaging"}
            </div>
          </div>

          <div className="lg:col-span-6 p-6 sm:p-10 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-bold border border-emerald-200">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>{lang === "ar" ? "تسعير شفاف 100% بدون أي تكاليف خفية" : "100% Transparent Fixed Quote Guarantee"}</span>
              </div>

              <h2 className="text-xl sm:text-2xl font-black text-[#002B49] leading-tight">
                {lang === "ar"
                  ? "ماذا يشمل سعر نقل العفش عند الحجز معنا؟"
                  : "What is Included in Your Guaranteed Riyadh Moving Quote?"}
              </h2>

              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {lang === "ar"
                  ? "عند طلب خدمة نقل العفش في الرياض، نلتزم بتقديم باقة شاملة لا تتطلب منك دفع أي مبالغ إضافية للعمالة أو السائق يوم الانتقال:"
                  : "Every quote provided by our Riyadh dispatch desk is comprehensive and turnkey. You will never encounter hidden weekend or stair surcharges on moving day:"}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs pt-1">
                <div className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <span className="text-slate-700 font-medium">
                    {lang === "ar" ? "دينا مقفلة ومجهزة لخطوط السير بالرياض" : "Closed, weatherproof Dyna truck"}
                  </span>
                </div>

                <div className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <span className="text-slate-700 font-medium">
                    {lang === "ar" ? "نجارون لفك وتركيب غرف النوم والمطابخ" : "Carpenters for bedroom & kitchen setup"}
                  </span>
                </div>

                <div className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <span className="text-slate-700 font-medium">
                    {lang === "ar" ? "تغليف فقاعي أصلي متعدد الطبقات" : "3-layer heavy-duty bubble wrapping"}
                  </span>
                </div>

                <div className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <span className="text-slate-700 font-medium">
                    {lang === "ar" ? "ضمان سلامة 100% ضد الكسر أو الخدش" : "100% zero-damage safety guarantee"}
                  </span>
                </div>
              </div>
            </div>

            <div className="pt-2 flex items-center justify-between border-t border-slate-100">
              <span className="text-xs text-slate-500 font-bold">
                {lang === "ar" ? "أرسل فيديو أو صور العفش للتسعير الفوري:" : "Send room photos for immediate pricing:"}
              </span>
              <a
                href={`https://wa.me/${phoneRaw}?text=${encodeURIComponent(
                  lang === "ar"
                    ? "السلام عليكم، أرغب بإرسال صور العفش للحصول على تسعيرة فورية."
                    : "Hello, I want to send furniture photos for an immediate quote."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#25D366] hover:bg-[#1EBE5D] text-white text-xs font-bold rounded-xl transition-colors shadow-xs"
              >
                <WhatsAppIcon className="w-3.5 h-3.5 text-white" />
                <span>{lang === "ar" ? "واتساب: 0530328860" : "WhatsApp Estimate"}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Main Price Table by Residence Type */}
      <section className="py-12 px-4 sm:px-6 max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-10 space-y-2">
          <h2 className="text-2xl sm:text-3xl font-black text-[#002B49]">
            {lang === "ar"
              ? "جدول أسعار نقل العفش حسب حجم السكن بالرياض"
              : "Moving Cost Breakdown by Residence Size in Riyadh"}
          </h2>
          <p className="text-sm text-slate-600">
            {lang === "ar"
              ? "أسعار تقريبية واضحة وشاملة للدينا والعمال والفك والتركيب لكافة أحياء الرياض"
              : "Clear, transparent estimates including truck, crew, and carpentry setup"}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PRICING_TABLE.map((item, idx) => (
            <div
              key={idx}
              className={`rounded-3xl border bg-white shadow-md p-6 flex flex-col justify-between transition-all duration-200 hover:shadow-xl ${
                item.id === "3-bedroom"
                  ? "border-[#F5A623] ring-2 ring-[#F5A623]/30 relative"
                  : "border-slate-200"
              }`}
            >
              {item.id === "3-bedroom" && (
                <div className="absolute -top-3 start-6 bg-[#F5A623] text-[#002B49] text-[11px] font-black px-3 py-1 rounded-full shadow-sm">
                  {lang === "ar" ? "الخيار الأكثر طلباً" : "Most Popular Choice"}
                </div>
              )}

              <div>
                <div className="pb-4 border-b border-slate-100">
                  <h3 className="text-lg font-black text-[#002B49]">
                    {item.residenceType[lang]}
                  </h3>
                  <p className="text-xs text-slate-500 font-medium mt-1">
                    {item.rooms[lang]}
                  </p>
                  <div className="mt-4 flex items-baseline gap-1">
                    <span className="text-2xl sm:text-3xl font-black text-[#F5A623]">
                      {item.priceRange}
                    </span>
                  </div>
                </div>

                {/* Specs List */}
                <div className="py-4 space-y-2.5 text-xs text-slate-700">
                  <div className="flex items-center gap-2">
                    <Truck className="w-4 h-4 text-[#002B49] flex-shrink-0" />
                    <span className="font-semibold">{item.truckType[lang]}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-[#002B49] flex-shrink-0" />
                    <span>{item.crewSize[lang]}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-[#002B49] flex-shrink-0" />
                    <span>{item.duration[lang]}</span>
                  </div>
                </div>

                {/* What is Included */}
                <div className="pt-2 border-t border-slate-100 space-y-2">
                  <p className="text-[11px] font-black uppercase text-slate-400">
                    {lang === "ar" ? "يشمل السعر:" : "Package Includes:"}
                  </p>
                  <ul className="space-y-1.5 text-xs text-slate-600">
                    {item.includes[lang].map((inc, iIdx) => (
                      <li key={iIdx} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0 mt-0.5" />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-6">
                <a
                  href={`https://wa.me/${phoneRaw}?text=${encodeURIComponent(
                    lang === "ar"
                      ? `السلام عليكم، أرغب بحجز خدمة نقل عفش (${item.residenceType.ar}) بسعر ${item.priceRange}.`
                      : `Hello, I would like to book a moving service for (${item.residenceType.en}) with estimated price ${item.priceRange}.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#002B49] hover:bg-[#F5A623] hover:text-[#002B49] text-white font-bold text-xs transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>{lang === "ar" ? "احجز هذه الباقة بالواتساب" : "Book This Plan on WhatsApp"}</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Add-on Services Price List */}
      <section className="py-12 px-4 sm:px-6 max-w-5xl mx-auto">
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm">
          <div className="text-center max-w-2xl mx-auto mb-8 space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-[#002B49] text-xs font-bold">
              <Sparkles className="w-3.5 h-3.5 text-[#F5A623]" />
              <span>{lang === "ar" ? "خدمات إضافية اختيارية" : "Optional Add-on Services"}</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-[#002B49]">
              {lang === "ar"
                ? "قائمة أسعار الخدمات التكميلية (فك مكيفات، مطابخ، وكراتين)"
                : "Add-on Services Pricing (AC, Kitchen Fitting & Boxes)"}
            </h2>
          </div>

          <div className="divide-y divide-slate-100">
            {ADDON_PRICING.map((addon, aIdx) => (
              <div
                key={aIdx}
                className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="space-y-1">
                  <h3 className="text-sm sm:text-base font-bold text-[#002B49]">
                    {addon.service[lang]}
                  </h3>
                  <p className="text-xs text-slate-500">{addon.note[lang]}</p>
                </div>
                <div className="text-start sm:text-end flex-shrink-0">
                  <span className="text-base sm:text-lg font-black text-[#002B49] bg-amber-50 px-3 py-1 rounded-lg border border-amber-200">
                    {addon.price}
                  </span>
                  <p className="text-[11px] text-slate-400 mt-1">
                    {addon.unit[lang]}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. What Factors Influence the Final Price? */}
      <PackingVideosSection
        badgeText={{
          en: "Included Packing Value",
          ar: "قيمة التغليف المشمولة بالسعر",
        }}
        titleText={{
          en: "See the Packing & Wrapping Quality Included in Our Moving Rates",
          ar: "شاهد جودة التغليف وحماية الأثاث المشمولة في باقات أسعارنا",
        }}
        subtitleText={{
          en: "Transparent 2027 SAR pricing with real bubble wrap, stretch film, and protective handling — no hidden material fees.",
          ar: "أسعار شفافة بالريال السعودي لعام 2027 تشمل تغليفاً حقيقياً بالفقاعات والاسترتش وحماية كاملة للأثاث دون رسوم خفية.",
        }}
      />

      <section className="py-12 px-4 sm:px-6 max-w-5xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
          <h2 className="text-xl sm:text-2xl font-black text-[#002B49]">
            {lang === "ar"
              ? "ما هي العوامل التي تحدد سعر نقل العفش بدقة؟"
              : "What Factors Determine Your Moving Cost in Riyadh?"}
          </h2>
          <p className="text-xs sm:text-sm text-slate-600">
            {lang === "ar"
              ? "معرفة هذه العوامل يساعدك على تقدير التكلفة الدقيقة وتفادي أي تكاليف إضافية"
              : "Understanding these variables helps you get the most accurate quote"}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {PRICE_FACTORS.map((factor, fIdx) => (
            <div
              key={fIdx}
              className="bg-white p-5 rounded-2xl border border-slate-200 space-y-2 shadow-xs"
            >
              <h3 className="text-sm font-black text-[#002B49] flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#F5A623]" />
                <span>{factor.factor[lang]}</span>
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                {factor.desc[lang]}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 4B. Affordable & Budget Moving Packages + 6 Ways to Save (SEO: Cheap/Affordable Movers Riyadh) */}
      <section className="py-10 px-4 sm:px-6 max-w-6xl mx-auto space-y-10">
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 shadow-sm space-y-6">
          <div className="max-w-3xl space-y-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-black">
              <span>{lang === "ar" ? "باقات اقتصادية مرنة • نقل عفش رخيص بالرياض" : "Budget-Friendly Tiers • Affordable Movers Riyadh"}</span>
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-[#002B49]">
              {lang === "ar"
                ? "مقارنة باقات التوفير: كيف تختار أرخص باقة نقل عفش مناسبة لميزانيتك؟"
                : "Economy vs. Standard vs. Turnkey: Choose the Best-Value Package"}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {lang === "ar"
                ? "نوفر خيارات مرنة لمن يبحث عن أرخص شركة نقل عفش بالرياض دون التنازل عن أمان الشاحنة المقفلة أو احترافية الطاقم:"
                : "Compare our three transparent pricing tiers—whether you need a budget single-room pickup or full white-glove villa relocation:"}
            </p>
          </div>

          {/* Mobile Tier Cards */}
          <div className="md:hidden space-y-3">
            {(lang === "ar"
              ? [
                  { tier: "الباقة الاقتصادية (توفير)", rate: "250 – 400 ريال", scope: "ونيت مقفل أو دينا 4.5م + سائق وعاملين تحميل", best: "الاستوديوهات، العزاب، أو الكراتين المجهزة مسبقاً" },
                  { tier: "الباقة القياسية (الأكثر طلباً)", rate: "450 – 950 ريال", scope: "دينا مقفلة + 3–5 عمال + نجار فك وتركيب + تغليف أساسي", best: "شقق غرفتين إلى 3 غرف وعائلات الرياض" },
                  { tier: "باقة الفلل والكمباوندات الشاملة", rate: "1,500 – 2,800+ ريال", scope: "2–4 دينات جامبو 6م + نجارين مطابخ وايكيا + تغليف 5 طبقات + مكيفات", best: "الفلل والقصور والكمباوندات المغلقة" },
                ]
              : [
                  { tier: "Economy Budget Tier", rate: "250 – 400 SAR", scope: "Enclosed Wanait or 4.5m Dyna + driver & 2 loaders", best: "Studios, single items, or self-packed boxes" },
                  { tier: "Standard Apartment Tier", rate: "450 – 950 SAR", scope: "Closed Dyna + 3–5 crew + carpenter + essential bubble wrap", best: "2–3 bedroom Riyadh apartments" },
                  { tier: "Turnkey Villa & Compound Tier", rate: "1,500 – 2,800+ SAR", scope: "2–4 Jumbo 6m Dynas + joiners + 5-layer wrap + Split AC tech", best: "Villas, duplexes & gated compounds" },
                ]
            ).map((row, idx) => (
              <div key={idx} className="rounded-2xl border border-slate-200 bg-slate-50 p-4 space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-sm font-black text-[#002B49]">{row.tier}</h3>
                  <span className="shrink-0 px-2.5 py-1 rounded-lg bg-emerald-700 text-white text-xs font-black">
                    {row.rate}
                  </span>
                </div>
                <p className="text-xs text-slate-700 leading-relaxed">{row.scope}</p>
                <p className="text-[11px] font-bold text-slate-500 pt-1 border-t border-slate-200">
                  {lang === "ar" ? "الأنسب لـ: " : "Best For: "}{row.best}
                </p>
              </div>
            ))}
          </div>

          <div className="hidden md:block overflow-x-auto rounded-2xl border border-slate-200">
            <table className="w-full text-start border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="bg-[#002B49] text-white">
                  <th className="py-3.5 px-4 text-start font-black">{lang === "ar" ? "الباقة" : "Package Tier"}</th>
                  <th className="py-3.5 px-4 text-start font-black">{lang === "ar" ? "السعر المبدئي" : "Starting Rate"}</th>
                  <th className="py-3.5 px-4 text-start font-black">{lang === "ar" ? "ما تشمله" : "Included Scope"}</th>
                  <th className="py-3.5 px-4 text-start font-black">{lang === "ar" ? "الأنسب لـ" : "Best For"}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {(lang === "ar"
                  ? [
                      { tier: "الباقة الاقتصادية (توفير)", rate: "250 – 400 ريال", scope: "ونيت مقفل أو دينا 4.5م + سائق وعاملين تحميل", best: "الاستوديوهات، العزاب، أو الكراتين المجهزة مسبقاً" },
                      { tier: "الباقة القياسية (الأكثر طلباً)", rate: "450 – 950 ريال", scope: "دينا مقفلة + 3–5 عمال + نجار فك وتركيب + تغليف أساسي", best: "شقق غرفتين إلى 3 غرف وعائلات الرياض" },
                      { tier: "باقة الفلل والكمباوندات الشاملة", rate: "1,500 – 2,800+ ريال", scope: "2–4 دينات جامبو 6م + نجارين مطابخ وايكيا + تغليف 5 طبقات + مكيفات", best: "الفلل والقصور والكمباوندات المغلقة" },
                    ]
                  : [
                      { tier: "Economy Budget Tier", rate: "250 – 400 SAR", scope: "Enclosed Wanait or 4.5m Dyna + driver & 2 loaders", best: "Studios, single items, or self-packed boxes" },
                      { tier: "Standard Apartment Tier", rate: "450 – 950 SAR", scope: "Closed Dyna + 3–5 crew + carpenter + essential bubble wrap", best: "2–3 bedroom Riyadh apartments" },
                      { tier: "Turnkey Villa & Compound Tier", rate: "1,500 – 2,800+ SAR", scope: "2–4 Jumbo 6m Dynas + joiners + 5-layer wrap + Split AC tech", best: "Villas, duplexes & gated compounds" },
                    ]
                ).map((row, idx) => (
                  <tr key={idx} className={idx % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                    <td className="py-3.5 px-4 font-bold text-[#002B49]">{row.tier}</td>
                    <td className="py-3.5 px-4 font-black text-emerald-700">{row.rate}</td>
                    <td className="py-3.5 px-4 text-slate-700">{row.scope}</td>
                    <td className="py-3.5 px-4 text-slate-600">{row.best}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* 6 Ways to Lower Your Moving Cost */}
        <div className="bg-amber-50/70 border border-amber-200 rounded-3xl p-6 sm:p-10 space-y-6">
          <h2 className="text-2xl sm:text-3xl font-black text-[#002B49]">
            {lang === "ar"
              ? "6 نصائح لتخفيض تكلفة نقل العفش بالرياض بنسبة 15% – 25%"
              : "6 Proven Ways to Cut Your Riyadh Moving Cost by 15%–25%"}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-xs sm:text-sm">
            {(lang === "ar"
              ? [
                  { t: "احجز منتصف الأسبوع (الأحد–الأربعاء)", d: "تنخفض تكاليف التشغيل مقارنة بضغط نهاية الأسبوع ونهاية الشهر الهجري والميلادي." },
                  { t: "عبّئ الملابس والأغراض الشخصية بنفسك", d: "تجهيز حقائب الملابس والأدوات الصغيرة يقلل وقت العمالة وساعات التحميل." },
                  { t: "استفد من رحلات العودة بين المدن", d: "الحجز على دينات العودة من جدة أو الدمام أو مكة يوفر حتى 25%." },
                  { t: "أرسل فيديو عبر واتساب للمعاينة", d: "يساعدنا على إرسال مقاس الدينا الدقيق (ونيت أم 4.5م أم 6م) دون دفع فرق شاحنة أكبر." },
                  { t: "ادمج النجارة وفك المكيفات بطلب واحد", d: "حجز النجار وفني التكييف ضمن باقة النقل أوفر بـ 30% من استقدام فنيين منفصلين." },
                  { t: "انقل خارج أوقات المنع المروري", d: "التحرك بين 8:30 ص – 3:30 م أو بعد 9:00 م يختصر ساعات الانتظار بالزحام." },
                ]
              : [
                  { t: "Book Mid-Week (Sunday–Wednesday)", d: "Avoid weekend and end-of-month demand spikes for more flexible rates." },
                  { t: "Self-Pack Clothes & Linens", d: "Packing personal bags ahead of arrival cuts crew hours and carton volume." },
                  { t: "Use Intercity Return-Trip Slots", d: "Returning Dynas from Jeddah, Makkah, or Dammam save up to 25%." },
                  { t: "Send a 60-Second WhatsApp Video", d: "Ensures we dispatch the exact truck size (Wanait vs 4.5m vs 6m) with zero waste." },
                  { t: "Bundle Carpentry & Split AC Transfer", d: "Combining IKEA joiners and AC techs in one booking saves ~30% vs separate visits." },
                  { t: "Schedule Inside Open Traffic Windows", d: "Moving between 8:30 AM–3:30 PM or after 9:00 PM avoids Riyadh truck-ban delays." },
                ]
            ).map((tip, idx) => (
              <div key={idx} className="bg-white rounded-2xl p-4 border border-amber-200/80 space-y-1">
                <h3 className="font-black text-[#002B49]">{tip.t}</h3>
                <p className="text-slate-600 leading-relaxed">{tip.d}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <Link href={localePath("/villa-moving-riyadh")} className="px-4 py-2.5 rounded-xl bg-[#002B49] text-white text-xs font-black">
              {lang === "ar" ? "أسعار نقل عفش الفلل" : "Villa Moving Rates"}
            </Link>
            <Link href={localePath("/ikea-kitchen-assembly-riyadh")} className="px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-[#002B49] text-xs font-black">
              {lang === "ar" ? "أسعار تركيب مطابخ ايكيا" : "IKEA & Kitchen Rates"}
            </Link>
            <Link href={localePath("/compound-moving-riyadh")} className="px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-[#002B49] text-xs font-black">
              {lang === "ar" ? "أسعار نقل الكمباوندات" : "Compound Moving Rates"}
            </Link>
            <Link href={localePath("/moving-checklist-riyadh")} className="px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-[#002B49] text-xs font-black">
              {lang === "ar" ? "أوقات منع الشاحنات بالرياض" : "Riyadh Truck-Ban Hours"}
            </Link>
          </div>
        </div>
      </section>

      {/* 5. Server-Rendered FAQ Accordion */}
      <section className="py-14 px-4 sm:px-6 max-w-4xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
          <span className="text-xs font-black uppercase text-[#F5A623]">
            {lang === "ar" ? "أسئلة وأجوبة شائعة" : "Frequently Asked Questions"}
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-[#002B49]">
            {lang === "ar"
              ? "أهم الأسئلة الشائعة حول أسعار نقل العفش بالرياض"
              : "Moving Cost FAQs in Riyadh"}
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={idx}
                className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  id={`price-faq-q-${idx}`}
                  aria-controls={`price-faq-a-${idx}`}
                  aria-expanded={isOpen}
                  className="w-full p-4 sm:p-5 text-start font-bold text-sm text-[#002B49] flex items-center justify-between gap-3 hover:bg-slate-50 transition-colors"
                >
                  <span className="flex items-center gap-2.5">
                    <HelpCircle className="w-4 h-4 text-[#F5A623] flex-shrink-0" />
                    <span>{faq.q[lang]}</span>
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-400 transition-transform duration-200 flex-shrink-0 ${
                      isOpen ? "rotate-180 text-[#002B49]" : ""
                    }`}
                  />
                </button>

                <div
                  id={`price-faq-a-${idx}`}
                  role="region"
                  aria-labelledby={`price-faq-q-${idx}`}
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${
                    isOpen
                      ? "max-h-[500px] opacity-100 px-5 pb-5 pt-2 border-t border-slate-100 bg-white"
                      : "max-h-0 opacity-0 px-5"
                  }`}
                >
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {faq.a[lang]}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 6. Bottom Direct Quote CTA */}
      <section className="bg-[#002B49] text-white py-12 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto text-center space-y-4">
          <h2 className="text-2xl sm:text-3xl font-black text-white">
            {lang === "ar"
              ? "احصل على عرض سعر دقيق ومضمون الآن"
              : "Get Your Exact, Guaranteed Moving Quote Today"}
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto">
            {lang === "ar"
              ? "أرسل تفاصيل منزلك عبر الواتساب واحصل على تسعيرة فورية وتأكيد حجز الدينا خلال 5 دقائق فقط."
              : "Send your moving details via WhatsApp and receive a fixed quote and Dyna confirmation in under 5 minutes."}
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <a
              href={`https://wa.me/${phoneRaw}?text=${encodeURIComponent(
                lang === "ar"
                  ? "السلام عليكم، أحتاج تسعيرة نقل عفش بالرياض."
                  : "Hello, I need a furniture moving price quote in Riyadh."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-white font-bold text-sm shadow-md transition-all"
            >
              <WhatsAppIcon className="w-5 h-5 text-white" />
              <span>{lang === "ar" ? "تواصل عبر الواتساب" : "Chat on WhatsApp"}</span>
            </a>
            <a
              href={`tel:+${phoneRaw}`}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#F5A623] hover:bg-[#D98D10] text-[#002B49] font-black text-sm shadow-md transition-all"
            >
              <Phone className="w-4 h-4 fill-[#002B49]" />
              <span>{phoneFormatted}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
