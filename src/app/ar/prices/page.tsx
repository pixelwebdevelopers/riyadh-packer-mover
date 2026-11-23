import { Metadata } from "next";
import { PricingPageContent } from "@/app/prices/PricingPageContent";
import { getLanguageAlternates, SITE_CONFIG } from "@/config/site";

export const metadata: Metadata = {
  title: "كم سعر نقل العفش بالرياض؟ | جدول أسعار دينا نقل الأثاث وتكلفة الفك والتركيب",
  description:
    "دليل وتكلفة نقل العفش في الرياض بالتفصيل. تعرف على أسعار نقل الشقق والفلل وسعر مشوار الدينا وتكلفة الفك والتركيب والتغليف بدون أي تكاليف خفية. اتصل 0530328860.",
  alternates: getLanguageAlternates("/prices", "ar"),
  openGraph: {
    title: "كم سعر نقل العفش بالرياض؟ | جدول وتكلفة دينا النقل الرسمية",
    description: "أسعار شفافة لنقل أثاث الشقق والفلل مع الدينا والنجارين والتغليف بالرياض.",
    url: `${SITE_CONFIG.baseUrl}/ar/prices`,
    siteName: "شركة نقل عفش بالرياض",
    locale: "ar_SA",
    type: "website",
  },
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
