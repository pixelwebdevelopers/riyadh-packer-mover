"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Phone,
  Truck,
  ShieldCheck,
  CheckCircle2,
  Clock,
  Box,
  Gauge,
  ArrowLeft,
  ClipboardList,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { Breadcrumb } from "@/components/Breadcrumb";
import { DYNA_FAQS } from "@/data/moneyPagesFaqs";

export const DynaWanaitContent: React.FC = () => {
  const phoneRaw = "966530328860";

  const fleetRows = [
    {
      name: "دينا جامبو مقفلة (5 طن / 6 متر)",
      capacity: "فيلا كاملة أو شقة 4–5 غرف",
      dims: "طول 6م × عرض 2.3م × ارتفاع 2.4م",
      price: "650 – 1,200 ريال",
    },
    {
      name: "دينا وسط مقفلة (3 طن / 4.5 متر)",
      capacity: "شقة غرفتين إلى 3 غرف وصالة",
      dims: "طول 4.5م × عرض 2.1م × ارتفاع 2.2م",
      price: "450 – 650 ريال",
    },
    {
      name: "ونيت نقل عفش سريع (1.5 طن)",
      capacity: "غرفة نوم، كنب، ثلاجة، أو مشوار سريع",
      dims: "صندوق مبطن مناسب للشوارع الضيقة",
      price: "250 – 400 ريال",
    },
  ];

  const comparisonRows = [
    { factor: "الحجم المناسب", dyna: "شقة كاملة، دور، أو فيلا (3–5 طن)", wanait: "غرفة، كنب، ثلاجة، أو مشوار فردي (1.5 طن)" },
    { factor: "الحماية من الغبار والشمس", dyna: "صندوق حديدي مقفل ومبطن بالكامل", wanait: "غطاء مشدود وبطانيات عازلة مع أحزمة" },
    { factor: "الدخول للشوارع الضيقة", dyna: "دينا 4.5م تدخل أغلب الأحياء السكنية", wanait: "وصول مرن لأضيق المداخل والمواقف" },
    { factor: "الفك والتركيب", dyna: "يشمل نجارين وفني تكييف عند الطلب", wanait: "عمال تحميل مع خيار نجار حسب الطلب" },
  ];

  const extraFaqs = [
    ...DYNA_FAQS,
    {
      q: "هل تتوفر دينا نقل عفش الرياض على مدار 24 ساعة وفي يوم الجمعة؟",
      a: "نعم، تعمل سيارات دينا نقل عفش بالرياض لدينا على مدار 24 ساعة طوال أيام الأسبوع بما فيها يوم الجمعة والإجازات الرسمية، مع إمكانية الجدولة الليلية لتفادي أوقات منع الشاحنات.",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* 1. Hero Section */}
      <section className="bg-gradient-to-b from-[#002B49] via-[#001D33] to-[#002B49] text-white pt-10 pb-16 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto space-y-8">
          <Breadcrumb
            items={[{ name: { en: "Dyna & Wanait Riyadh", ar: "دينا نقل عفش بالرياض" } }]}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F5A623]/20 border border-[#F5A623]/40 text-[#F5A623] text-xs font-black">
                <Truck className="w-4 h-4" />
                <span>دينا مغطى ومبطن • متاح 24 ساعة في جميع أحياء الرياض</span>
              </span>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white leading-tight">
                دينا نقل عفش بالرياض
              </h1>

              <p className="text-slate-200 text-sm sm:text-base leading-relaxed">
                احجز <strong>دينا نقل عفش بالرياض</strong> مغطاة ومبطنة بالكامل مع عمال تحميل ونجارين محترفين لفك وتركيب الأثاث، أو اطلب <strong>ونيت نقل عفش بالرياض</strong> للمشاوير السريعة والقطع الفردية. نصل إليك خلال 20 إلى 30 دقيقة بسعر ثابت وواضح قبل التحميل.
              </p>

              <div className="flex flex-wrap gap-3 pt-1">
                <a
                  href={`tel:+${phoneRaw}`}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#F5A623] hover:bg-[#D98D10] text-[#002B49] font-black text-sm sm:text-base shadow-lg"
                  dir="ltr"
                >
                  <Phone className="w-4 h-4 fill-[#002B49]" />
                  <span>اتصل لحجز دينا: 0530328860</span>
                </a>
                <a
                  href={`https://wa.me/${phoneRaw}?text=${encodeURIComponent(
                    "دينا نقل عفش — السلام عليكم، أرغب بحجز دينا نقل عفش في الرياض والحصول على السعر."
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-white font-black text-sm sm:text-base shadow-lg"
                >
                  <WhatsAppIcon className="w-4 h-4 text-white" />
                  <span>واتساب: دينا نقل عفش</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative h-72 sm:h-80 rounded-3xl overflow-hidden border-2 border-[#F5A623]/40 shadow-2xl">
                <Image
                  src="/images/fleet-dyna-large.jpg"
                  alt="دينا مغطى لنقل عفش في الرياض"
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
        {/* 2. Fleet & Price Table */}
        <section className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-sm space-y-6">
          <div className="max-w-3xl space-y-2">
            <h2 className="text-2xl sm:text-3xl font-black text-[#002B49]">
              أسعار ومقاسات دينا نقل عفش بالرياض 2027
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              نوفر أسطولاً حديثاً من سيارات <strong>دينا نقل</strong> المقفلة والمبطنة من الداخل باللباد، مع أحزمة تثبيت تمنع تحرك الأثاث أثناء السير، سواء كنت تبحث عن <strong>دينا نقل عفش</strong> لفيلا كاملة أو شقة عائلية.
            </p>
          </div>

          {/* Mobile Fleet Rate Cards */}
          <div className="md:hidden space-y-3">
            {fleetRows.map((row, idx) => (
              <div key={idx} className="rounded-2xl border border-slate-200 bg-slate-50 p-4 space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-sm font-black text-[#002B49]">{row.name}</h3>
                  <span className="shrink-0 px-2.5 py-1 rounded-lg bg-emerald-700 text-white text-xs font-black">
                    {row.price}
                  </span>
                </div>
                <p className="text-xs text-slate-700">{row.capacity}</p>
                <p className="text-[11px] font-bold text-slate-500 pt-1 border-t border-slate-200">{row.dims}</p>
              </div>
            ))}
          </div>

          <div className="hidden md:block overflow-x-auto rounded-2xl border border-slate-200">
            <table className="w-full text-start border-collapse text-sm">
              <thead>
                <tr className="bg-[#002B49] text-white">
                  <th className="py-3.5 px-4 text-start font-black">نوع الشاحنة</th>
                  <th className="py-3.5 px-4 text-start font-black">الحمولة المناسبة</th>
                  <th className="py-3.5 px-4 text-start font-black">الأبعاد</th>
                  <th className="py-3.5 px-4 text-start font-black">متوسط السعر (ريال)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {fleetRows.map((row, idx) => (
                  <tr key={idx} className={idx % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                    <td className="py-3.5 px-4 font-black text-[#002B49]">{row.name}</td>
                    <td className="py-3.5 px-4 text-slate-700">{row.capacity}</td>
                    <td className="py-3.5 px-4 text-slate-600">{row.dims}</td>
                    <td className="py-3.5 px-4 font-black text-emerald-700">{row.price}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 3. Fleet Cards with Arabic Alt Text */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              img: "/images/fleet-dyna-large.jpg",
              alt: "دينا نقل عفش جامبو 5 طن مغطى بالرياض",
              title: "دينا جامبو 5 طن (6 متر)",
              desc: "الخيار الأول لنقل الفلل والقصور والمنازل الكبيرة دفعة واحدة مع 5–6 عمال ونجارين.",
            },
            {
              img: "/images/fleet-dyna-medium.jpg",
              alt: "دينا نقل اثاث بالرياض 3 طن للشقق",
              title: "دينا وسط 3 طن (4.5 متر)",
              desc: "مخصصة لشقق غرفتين وثلاث غرف، سهلة المناورة في الشوارع السكنية الضيقة.",
            },
            {
              img: "/images/fleet-wanait.jpg",
              alt: "ونيت نقل عفش بالرياض 1.5 طن للمشاوير السريعة",
              title: "ونيت نقل عفش 1.5 طن",
              desc: "الأسرع لتوصيل القطع الفردية، الثلاجات، الكنب، وغرف العزاب بتكلفة اقتصادية.",
            },
          ].map((card, i) => (
            <div key={i} className="bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-sm">
              <div className="relative h-48">
                <Image src={card.img} alt={card.alt} fill className="object-cover" />
              </div>
              <div className="p-6 space-y-2">
                <h3 className="text-lg font-black text-[#002B49]">{card.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{card.desc}</p>
              </div>
            </div>
          ))}
        </section>

        {/* 4. Wanait Section & Errands */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white rounded-3xl p-7 border border-slate-200 shadow-sm space-y-4">
            <h2 className="text-2xl font-black text-[#002B49] flex items-center gap-2">
              <Gauge className="w-6 h-6 text-[#F5A623]" />
              <span>ونيت نقل عفش بالرياض للمشاوير السريعة والقطع الفردية</span>
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              لا تحتاج إلى استئجار شاحنة كبيرة عند نقل كنب، طاولة طعام، غرفة نوم واحدة، أو أجهزة كهربائية. نوفر <strong>ونيت نقل</strong> مجهزاً ببطانيات حماية وأحزمة تثبيت لنقل القطع بأمان تام داخل جميع أحياء الرياض بأسعار تبدأ من 250 ريال، مع خيار توفير عمال تحميل وتنزيل.
            </p>
            <ul className="space-y-2 text-sm text-slate-700">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>مثالي لنقل الأجهزة الجديدة من المعارض أو نقل غرف العزاب</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>إمكانية طلب عاملين للتحميل والتنزيل أو مشوار توصيل فقط</span>
              </li>
            </ul>
          </div>

          <div className="bg-white rounded-3xl p-7 border border-slate-200 shadow-sm space-y-4">
            <h2 className="text-2xl font-black text-[#002B49] flex items-center gap-2">
              <Box className="w-6 h-6 text-[#F5A623]" />
              <span>دينا توصيل مشاوير بالرياض ودينا نقل اثاث بالرياض</span>
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              نقدم أيضاً خدمة <strong>دينا توصيل مشاوير بالرياض</strong> لنقل البضائع، تجهيزات المعارض، وكراتين المتاجر، إلى جانب خدمة <strong>دينا نقل اثاث بالرياض</strong> الشاملة التي تتضمن الفك والتركيب والتغليف الكرتوني والفقاعي. نغطي شمال وشرق وغرب وجنوب الرياض على مدار الساعة.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                href="/areas/north-riyadh"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#002B49] text-white text-xs sm:text-sm font-black hover:bg-[#001D33]"
              >
                <span>دينا نقل عفش شمال الرياض</span>
                <ArrowLeft className="w-4 h-4" />
              </Link>
              <Link
                href="/areas/east-riyadh"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-100 text-[#002B49] text-xs sm:text-sm font-black hover:bg-[#F5A623]"
              >
                <span>دينا نقل عفش شرق الرياض</span>
                <ArrowLeft className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* 5. Dyna vs Wanait Comparison Table + Truck-Ban Guide */}
        <section className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-sm space-y-6">
          <div className="max-w-3xl space-y-2">
            <h2 className="text-2xl sm:text-3xl font-black text-[#002B49]">
              مقارنة: دينا نقل عفش مقابل ونيت نقل عفش في الرياض
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              تساعدك المقارنة التالية في اختيار المركبة الأنسب لحجم أثاثك وميزانيتك وموعد الانتقال:
            </p>
          </div>

          {/* Mobile Dyna vs Wanait Cards */}
          <div className="md:hidden space-y-3">
            {comparisonRows.map((row, idx) => (
              <div key={idx} className="rounded-2xl border border-slate-200 bg-slate-50 p-4 space-y-2">
                <h3 className="text-sm font-black text-[#002B49]">{row.factor}</h3>
                <div className="grid grid-cols-1 gap-1.5 text-xs pt-2 border-t border-slate-200">
                  <p><strong className="text-emerald-800">دينا مقفلة: </strong><span className="text-slate-700">{row.dyna}</span></p>
                  <p><strong className="text-slate-600">ونيت سريع: </strong><span className="text-slate-600">{row.wanait}</span></p>
                </div>
              </div>
            ))}
          </div>

          <div className="hidden md:block overflow-x-auto rounded-2xl border border-slate-200">
            <table className="w-full text-start border-collapse text-sm">
              <thead>
                <tr className="bg-[#002B49] text-white">
                  <th className="py-3.5 px-4 text-start font-black">المعيار</th>
                  <th className="py-3.5 px-4 text-start font-black">دينا نقل عفش مقفلة</th>
                  <th className="py-3.5 px-4 text-start font-black">ونيت نقل عفش سريع</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {comparisonRows.map((row, idx) => (
                  <tr key={idx} className={idx % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                    <td className="py-3.5 px-4 font-bold text-[#002B49]">{row.factor}</td>
                    <td className="py-3.5 px-4 text-slate-700">{row.dyna}</td>
                    <td className="py-3.5 px-4 text-slate-600">{row.wanait}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
              <h3 className="text-base font-black text-[#002B49] flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#F5A623]" />
                <span>جدولة ذكية لتفادي أوقات منع الشاحنات بالرياض</span>
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                تخضع المحاور الرئيسية مثل طريق الملك فهد والدائري الشمالي والشرقي لقيود مرور الشاحنات في أوقات الذروة الصباحية والمسائية. لذلك ننسق تحرك سيارات الدينا في الفترات المسموحة أو ليلاً لضمان وصول سريع دون تأخير.
              </p>
            </div>
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
              <h3 className="text-base font-black text-[#002B49] flex items-center gap-2">
                <ClipboardList className="w-4 h-4 text-[#F5A623]" />
                <span>خطوات حجز دينا نقل عفش الرياض في 3 دقائق</span>
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                أرسل صوراً سريعة للأثاث مع اسم الحي القديم والجديد عبر واتساب 0530328860، وسنحدد لك مقاس الدينا المناسب (4.5م أو جامبو 6م أو ونيت) مع السعر النهائي الثابت وموعد الوصول الفوري. ويمكنك زيارة{" "}
                <Link href="/" className="font-black text-[#002B49] underline hover:text-[#F5A623]">
                  صفحة نقل عفش بالرياض الرئيسية
                </Link>{" "}
                لمعرفة كافة الخدمات المتكاملة.
              </p>
            </div>
          </div>
        </section>

        {/* 6. FAQs */}
        <section className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-sm space-y-6">
          <h2 className="text-2xl sm:text-3xl font-black text-[#002B49]">
            أسئلة شائعة عن دينا نقل عفش بالرياض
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

        {/* 7. Pre-Footer CTA */}
        <section className="bg-[#002B49] text-white rounded-3xl p-8 sm:p-12 text-center space-y-4">
          <div className="inline-flex items-center gap-2 text-[#F5A623] text-xs font-bold">
            <ShieldCheck className="w-4 h-4" />
            <span>ضمان سلامة 100% وسعر ثابت قبل التحميل</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-white">
            احجز دينا نقل عفش بالرياض الآن خلال 20 دقيقة
          </h2>
          <p className="text-slate-200 text-sm sm:text-base max-w-2xl mx-auto">
            تواصل معنا عبر الاتصال أو واتساب مع تحديد الحي وحجم الأثاث لتحصل على سعر نهائي واضح.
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
              href={`https://wa.me/${phoneRaw}?text=${encodeURIComponent("دينا نقل عفش")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#25D366] text-white font-black text-sm"
            >
              <WhatsAppIcon className="w-4 h-4 text-white" />
              <span>واتساب: دينا نقل عفش</span>
            </a>
          </div>
        </section>
      </main>
    </div>
  );
};
