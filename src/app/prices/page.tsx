import { Metadata } from "next";
import { PricingPageContent } from "@/app/prices/PricingPageContent";
import { getLanguageAlternates, buildSocialMeta } from "@/config/site";

export const metadata: Metadata = {
  title: "كم سعر نقل العفش بالرياض 2027؟ | جدول أسعار دينا النقل",
  description:
    "أسعار نقل العفش بالرياض 2027: الاستوديو من 300 ريال، غرفتين 450–650 ريال، 3 غرف 650–950 ريال، والفلل 1,500+ ريال شاملة الدينا والنجارين. اتصل 0530328860.",
  alternates: getLanguageAlternates("/prices", "ar"),
  ...buildSocialMeta({
    title: "كم سعر نقل العفش بالرياض 2027؟ | جدول أسعار دينا النقل",
    description: "أسعار شفافة لنقل أثاث الشقق والفلل مع الدينا والنجارين والتغليف بالرياض.",
    path: "/prices",
    lang: "ar",
    image: "/images/hero-movers.jpg",
  }),
};

export default function ArabicPricingPage() {
  const pricingArabicSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "كم متوسط تكلفة وسعر نقل العفش داخل الرياض؟",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "يبدأ سعر نقل العفش داخل الرياض عموماً من 300 إلى 450 ريال للاستوديو والغرفة الواحدة، ومن 450 إلى 650 ريال لشقة غرفتين وصالة، ومن 650 إلى 950 ريال لشقة 3 غرف وصالة، ويبدأ من 1,500 ريال للفلل الكاملة. السعر يشمل دينا مقفلة، عمال تحميل، وفك وتركيب غرف النوم."
        }
      },
      {
        "@type": "Question",
        "name": "هل السعر المعروض يشمل خدمات الفك والتركيب والنجارة؟",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "نعم، كافة باقاتنا الأساسية تشمل نجارين متخصصين لفك الدواليب والأسرة والمجالس في الموقع القديم وإعادة تركيبها وضبط ميزان الأبواب والأدراج في المسكن الجديد."
        }
      },
      {
        "@type": "Question",
        "name": "هل توجد أي رسوم إضافية أو تكاليف خفية غير متفق عليها؟",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "لا توجد أي رسوم خفية إطلاقاً. السعر المتفق عليه بعد توضيح حجم العفش والطوابق والخدمات المطلوبة يكون نهائياً وشاملاً لكافة مراحل النقل المتفق عليها."
        }
      },
      {
        "@type": "Question",
        "name": "كم تكلفة فك وتركيب مكيف سبليت في الرياض؟",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "تبلغ تكلفة فك وتركيب مكيف السبليت من 120 إلى 180 ريال للوحدة، وتتضمن عملية حبس غاز الفريون داخل الكمبروسر لضمان عدم تسريبه مع إعادة التركيب والتأكد من التبريد."
        }
      }
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pricingArabicSchema) }}
      />
      <PricingPageContent />
    </>
  );
}
