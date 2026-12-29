"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Phone, ShieldCheck, CheckCircle2, Building2, Home, Wrench, Package, ArrowLeft, Award } from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { Breadcrumb } from "@/components/Breadcrumb";
import { PackingVideosSection } from "@/components/PackingVideosSection";
import { ATHATH_FAQS } from "@/data/moneyPagesFaqs";

export const NaqlAthathContent: React.FC = () => {
  const phoneRaw = "966530328860";

  const rateRows = [
    { type: "نقل اثاث غرفة واحدة / استوديو", scope: "دينا 4.5م أو ونيت + فك وتركيب", price: "300 – 450 ريال" },
    { type: "نقل اثاث شقة غرفتين وصالة", scope: "دينا 4.5م مقفلة + نجار + 4 عمال", price: "450 – 650 ريال" },
    { type: "نقل اثاث شقة 3 غرف وصالة", scope: "دينا جامبو 6م + نجارين + تغليف", price: "650 – 950 ريال" },
    { type: "نقل اثاث فيلا كاملة / دوبلكس", scope: "2 دينا جامبو + طاقم نجارة وتكييف", price: "1,500 – 2,800+ ريال" },
    { type: "نقل اثاث مكتبي / شركات", scope: "فريق تقني + كراتين أرشيف + مسائي", price: "حسب المعاينة" },
  ];

  const extraFaqs = [
    ...ATHATH_FAQS,
    {
      q: "هل تقدمون خدمة نقل اثاث داخل الرياض لجميع الأحياء؟",
      a: "نعم، ننفذ عمليات نقل اثاث داخل الرياض على مدار 24 ساعة في شمال وشرق وغرب وجنوب ووسط الرياض مع وصول خلال 20 إلى 30 دقيقة.",
    },
    {
      q: "كم يستغرق نقل الاثاث بالرياض لفيلا أو شقة؟",
      a: "يستغرق نقل شقة غرفتين إلى ثلاث غرف من 3 إلى 6 ساعات شاملة الفك والتغليف والتركيب، بينما يكتمل نقل الفيلا الكاملة خلال يوم واحد من 7 إلى 10 ساعات.",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      <section className="bg-gradient-to-b from-[#002B49] via-[#001D33] to-[#002B49] text-white pt-10 pb-16 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto space-y-8">
          <Breadcrumb
            items={[{ name: { en: "Furniture Moving Riyadh", ar: "شركة نقل اثاث بالرياض" } }]}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F5A623]/20 border border-[#F5A623]/40 text-[#F5A623] text-xs font-black">
                <ShieldCheck className="w-4 h-4" />
                <span>نقل اثاث الفلل والشقق والمكاتب بالرياض • ضمان شامل 100%</span>
              </span>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white leading-tight">
                شركة نقل اثاث بالرياض
              </h1>

              <p className="text-slate-200 text-sm sm:text-base leading-relaxed">
                <strong>شركة نقل اثاث بالرياض</strong> متخصصة في نقل أثاث الفلل، المكاتب الإدارية، غرف النوم، والمطابخ بأعلى معايير الحماية. نجمع بين التغليف المتقن، النجارة الدقيقة، والسيارات المغطاة لنقدم لك تجربة <strong>نقل اثاث</strong> خالية من الخدوش والتوتر في كافة أحياء العاصمة.
              </p>

              <div className="flex flex-wrap gap-3 pt-1">
                <a
                  href={`tel:+${phoneRaw}`}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#F5A623] hover:bg-[#D98D10] text-[#002B49] font-black text-sm sm:text-base shadow-lg"
                  dir="ltr"
                >
                  <Phone className="w-4 h-4 fill-[#002B49]" />
                  <span>اطلب عرض سعر: 0530328860</span>
                </a>
                <a
                  href={`https://wa.me/${phoneRaw}?text=${encodeURIComponent(
                    "السلام عليكم، أرغب بطلب عرض سعر من شركة نقل اثاث بالرياض."
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-white font-black text-sm sm:text-base shadow-lg"
                >
                  <WhatsAppIcon className="w-4 h-4 text-white" />
                  <span>معاينة مجانية عبر واتساب</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative h-72 sm:h-80 rounded-3xl overflow-hidden border-2 border-[#F5A623]/40 shadow-2xl">
                <Image
                  src="/images/service-residential.jpg"
                  alt="شركة نقل اثاث الفلل والمكاتب بالرياض"
                  fill
                  priority
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-14">
        {/* Section 1: Villas & Offices */}
        <section className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-sm space-y-5">
          <h2 className="text-2xl sm:text-3xl font-black text-[#002B49]">
            نقل اثاث بالرياض للفلل والقصور والمكاتب والشركات
          </h2>
          <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
            عند التخطيط لعملية <strong>نقل اثاث بالرياض</strong> للفلل الكبيرة أو المقرات الإدارية، فإن الأولوية تكون للحفاظ على سلامة القطع الثمينة، المجالس الفاخرة، طاولات الاجتماعات، والأجهزة المكتبية الحساسة. توفر <strong>شركة نقل اثاث</strong> لدينا فرقاً مقسمة إلى تخصصات: فريق للتغليف الكامل، فريق للنجارة، وفريق للتحميل والترتيب.
          </p>
          <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
            كما نلبي طلبات <strong>نقل اثاث الرياض</strong> و<strong>نقل اثاث داخل الرياض</strong> للمنازل الحديثة والشقق الدوبلكس عبر استخدام واقيات الزوايا وأغطية الأرضيات الرخامية والباركيه لمنع أي احتكاك أثناء الإنزال والرفع، مع تسليم الموقع جاهزاً للسكن في نفس اليوم.
          </p>
        </section>

        {/* Section 2: Pricing Table */}
        <section className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-sm space-y-6">
          <div className="max-w-3xl space-y-2">
            <h2 className="text-2xl sm:text-3xl font-black text-[#002B49]">
              جدول أسعار نقل اثاث بالرياض 2027 (شقق، فلل، ومكاتب)
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              نلتزم بتقديم أوضح تسعيرة في السوق تجمع بين جودة <strong>افضل شركة نقل اثاث بالرياض</strong> وتنافسية <strong>ارخص شركة نقل اثاث بالرياض</strong> دون أي تكاليف مخفية:
            </p>
          </div>
          {/* Mobile Rate Cards */}
          <div className="md:hidden space-y-3">
            {rateRows.map((row, idx) => (
              <div key={idx} className="rounded-2xl border border-slate-200 bg-slate-50 p-4 space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-sm font-black text-[#002B49]">{row.type}</h3>
                  <span className="shrink-0 px-2.5 py-1 rounded-lg bg-emerald-700 text-white text-xs font-black">
                    {row.price}
                  </span>
                </div>
                <p className="text-xs text-slate-700 leading-relaxed">{row.scope}</p>
              </div>
            ))}
          </div>

          <div className="hidden md:block overflow-x-auto rounded-2xl border border-slate-200">
            <table className="w-full text-start border-collapse text-sm">
              <thead>
                <tr className="bg-[#002B49] text-white">
                  <th className="py-3.5 px-4 text-start font-black">نوع الخدمة</th>
                  <th className="py-3.5 px-4 text-start font-black">المشمولات</th>
                  <th className="py-3.5 px-4 text-start font-black">السعر التقديري (2027)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {rateRows.map((row, idx) => (
                  <tr key={idx} className={idx % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                    <td className="py-3.5 px-4 font-bold text-[#002B49]">{row.type}</td>
                    <td className="py-3.5 px-4 text-slate-700">{row.scope}</td>
                    <td className="py-3.5 px-4 font-black text-emerald-700">{row.price}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Section 3: Bedrooms & Kitchens */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              icon: Home,
              title: "نقل الاثاث بالرياض للفلل",
              desc: "عناية خاصة بالمجالس، التحف، الثريات، والكنب الكلاسيكي والمودرن.",
            },
            {
              icon: Wrench,
              title: "فك وتركيب غرف النوم",
              desc: "نجارون محترفون لغرف نوم ايكيا والغرف الإيطالية والوطنية والمطابخ.",
            },
            {
              icon: Building2,
              title: "نقل الأثاث المكتبي",
              desc: "نقل المكاتب وخزائن الملفات ومحطات العمل والشاشات دون تعطيل الدوام.",
            },
            {
              icon: Package,
              title: "تغليف احترافي 5 طبقات",
              desc: "فقاعات هوائية، استرتش 60 ميكرون، وكراتين مقواة مزدوجة الجدار.",
            },
          ].map((item, i) => (
            <div key={i} className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-3">
              <div className="w-11 h-11 rounded-xl bg-[#002B49] text-[#F5A623] flex items-center justify-center">
                <item.icon className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-black text-[#002B49]">{item.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </section>

        {/* Section 4: Spelling variant H2 + Safety Standards */}
        <section className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-sm space-y-6">
          <h2 className="text-2xl sm:text-3xl font-black text-[#002B49]">
            معايير الأمان في نقل الاثاث بالرياض وخدمات التغليف الشامل
          </h2>
          <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
            يدرك فريق <strong>شركة نقل اثاث بالرياض</strong> أن كل قطعة أثاث تحمل قيمة مادية ومعنوية؛ لذلك نستخدم أغطية مخصصة للمراتب والكنب، وزوايا فوم للشاشات والمرايا، مع فصل الأواني الزجاجية بفواصل كرتونية آمنة قبل رصها داخل السيارات المبطنة.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-slate-700">
            {[
              "تغليف الأخشاب والزجاج بطبقات مزدوجة من الفقاعات الهوائية والكراتين",
              "ترقيم كل قطعة أثاث وربط مساميرها في أكياس مخصصة لسهولة التركيب",
              "فحص وتجربة الأبواب والأدراج والمفصلات بعد إعادة التركيب",
              "شاحنات مغطاة ومبطنة تحمي الأثاث من الغبار والشمس والأمطار",
            ].map((point, idx) => (
              <div key={idx} className="flex items-start gap-2.5 p-4 rounded-xl bg-slate-50 border border-slate-200">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                <span>{point}</span>
              </div>
            ))}
          </div>
          <div className="p-5 rounded-2xl bg-blue-50/70 border border-blue-200 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Award className="w-6 h-6 text-[#002B49]" />
              <p className="text-xs sm:text-sm text-slate-700 font-bold">
                تحتاج إلى شاحنة دينا مقفلة أو مستودع تخزين أثناء الانتقال؟ تصفح خدماتنا المساندة:
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/dyna-naql-afsh-riyadh"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-black text-[#002B49] hover:text-[#F5A623]"
              >
                <span>دينا نقل عفش بالرياض</span>
                <ArrowLeft className="w-4 h-4" />
              </Link>
              <Link
                href="/storage-riyadh"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-black text-[#002B49] hover:text-[#F5A623]"
              >
                <span>تخزين اثاث بالرياض</span>
                <ArrowLeft className="w-4 h-4" />
              </Link>
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-black text-slate-600 hover:text-[#002B49]"
              >
                <span>نقل عفش بالرياض</span>
                <ArrowLeft className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* FAQs */}
        <PackingVideosSection
          variant="embedded"
          badgeText={{
            en: "Luxury & Home Furniture Care",
            ar: "العناية بالأثاث والكنب والغرف",
          }}
          titleText={{
            en: "Our Team Wrapping Sofas, Bedrooms & Home Furniture in Riyadh",
            ar: "فريقنا أثناء تغليف الأثاث الفاخر والكنب وغرف النوم قبل النقل",
          }}
          subtitleText={{
            en: "Real clips of our furniture-moving specialists protecting upholstery, wood panels, and glass surfaces against scratches.",
            ar: "مقاطع حقيقية توضح عناية طاقم نقل الأثاث بتغليف المجالس والخشب والزجاج لمنع أي خدش أو احتكاك.",
          }}
        />

        <section className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-sm space-y-6">
          <h2 className="text-2xl sm:text-3xl font-black text-[#002B49]">
            الأسئلة الشائعة حول نقل اثاث بالرياض
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {extraFaqs.map((f, i) => (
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
            احصل على عرض سعر من شركة نقل اثاث بالرياض الآن
          </h2>
          <p className="text-slate-200 text-sm sm:text-base max-w-2xl mx-auto">
            تواصل معنا عبر الهاتف أو واتساب لحجز موعد المعاينة والنقل مع الضمان الشامل.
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
              href={`https://wa.me/${phoneRaw}?text=${encodeURIComponent("أرغب بعرض سعر نقل اثاث بالرياض")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#25D366] text-white font-black text-sm"
            >
              <WhatsAppIcon className="w-4 h-4 text-white" />
              <span>تواصل عبر واتساب</span>
            </a>
          </div>
        </section>
      </main>
    </div>
  );
};
