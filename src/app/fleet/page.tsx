import { Metadata } from "next";
import { FleetPageContent } from "@/app/fleet/FleetPageContent";
import { getLanguageAlternates, buildSocialMeta } from "@/config/site";

export const metadata: Metadata = {
  title: "أسطول دينا نقل عفش بالرياض | دينا مقفلة ووانيت 24 ساعة",
  description:
    "أسطول سيارات دينا نقل عفش بالرياض: دينا جامبو 6م للفلل، دينا 4.5م للشقق، وونيت للمشاوير السريعة لحماية الأثاث من الغبار والشمس. اتصل 0530328860.",
  alternates: getLanguageAlternates("/fleet", "ar"),
  ...buildSocialMeta({
    title: "أسطول دينا نقل عفش بالرياض | دينا مقفلة ووانيت 24 ساعة",
    description: "دينا نقل عفش مقفلة ونظيفة ومجهزة بأحدث وسائل التثبيت والحماية داخل الرياض وخارجها.",
    path: "/fleet",
    lang: "ar",
    image: "/images/fleet-dyna-large.jpg",
  }),
};

export default function ArabicFleetPage() {
  const arabicFleetSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "name": "أسطول سيارات دينا نقل عفش بالرياض",
    "description": "سيارات دينا مقفلة ومبطنة ومجهزة لنقل الأثاث في الرياض",
    "itemListElement": [
      {
        "@type": "Vehicle",
        "position": 1,
        "name": "دينا جامبو 6 متر مقفلة (Jumbo 6m Dyna)",
        "description": "صندوق بطول 6 متر وعرض 2.3 متر وارتفاع 2.4 متر (سعة 33 متر مكعب)، مخصصة لنقل أثاث الفلل الكبيرة والقصور والشركات دفعة واحدة.",
        "payload": "4500 كجم"
      },
      {
        "@type": "Vehicle",
        "position": 2,
        "name": "دينا وسط 4.5 متر مقفلة (Standard 4.5m Dyna)",
        "description": "صندوق بطول 4.5 متر وعرض 2.1 متر (سعة 21 متر مكعب)، مثالية لشقق العوائل غرفتين وثلاث غرف وتناسب شوارع الرياض السكنية.",
        "payload": "3500 كجم"
      },
      {
        "@type": "Vehicle",
        "position": 3,
        "name": "ونيت نقل عفش سريع (Express Wanait Pickup)",
        "description": "سيارة وانيت لنقل الغرف الفردية والأجهزة الكهربائية والمشاوير الطارئة داخل أحياء الرياض.",
        "payload": "1500 كجم"
      }
    ]
  };

  const fleetFaqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "هل تدخل سيارات الدينا 4.5 و6 متر أحياء الرياض خلال النهار؟",
        acceptedAnswer: {
          "@type": "Answer",
          text: "نعم، تعمل شاحناتنا المقفلة (4.5 و6 متر) والونيتات بسلاسة داخل أحياء الرياض خارج ذروة المنع الصباحية والمسائية.",
        },
      },
      {
        "@type": "Question",
        name: "ما هو المقاس المناسب للشوارع الضيقة في العليا والملز والسويدي؟",
        acceptedAnswer: {
          "@type": "Answer",
          text: "نخصص دينا مقفلة صغيرة 4.2/4.5 متر أو ونيت مقفل 2 طن للوصول المباشر أمام المداخل الضيقة.",
        },
      },
      {
        "@type": "Question",
        name: "كيف تحمي شاحناتكم الأثاث من حرارة صيف الرياض والغبار؟",
        acceptedAnswer: {
          "@type": "Answer",
          text: "جميع الصناديق مزودة بعزل حراري للسقف وأبواب محكمة ضد الغبار وبطانات داخلية وأحزمة تثبيت.",
        },
      },
      {
        "@type": "Question",
        name: "كم تستوعب دينا جامبو 6 متر من الأثاث؟",
        acceptedAnswer: {
          "@type": "Answer",
          text: "تستوعب دينا جامبو 6 متر نحو 33 متراً مكعباً، ما يكفي لنقل شقة 3 إلى 4 غرف في رحلة واحدة.",
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(arabicFleetSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(fleetFaqSchema) }}
      />
      <FleetPageContent />
    </>
  );
}
