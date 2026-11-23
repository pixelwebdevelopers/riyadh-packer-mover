import { Metadata } from "next";
import { FleetPageContent } from "@/app/fleet/FleetPageContent";
import { getLanguageAlternates, SITE_CONFIG } from "@/config/site";

export const metadata: Metadata = {
  title: "أسطول سيارات دينا نقل عفش بالرياض | دينا مقفلة ووانيت حديث ومجهز",
  description:
    "تعرف على أسطول سيارات دينا نقل عفش بالرياض. دينا صندوق مقفل لحماية الأثاث من الغبار والأمطار، دينا 6 أمتار للقصور والفلل، ووانيت للمشاوير السريعة. احجز دينا الآن 0530328860.",
  alternates: getLanguageAlternates("/fleet", "ar"),
  openGraph: {
    title: "أسطول دينا نقل عفش بالرياض | سيارات نقل أثاث مجهزة",
    description: "دينا نقل عفش مقفلة ونظيفة ومجهزة بأحدث وسائل التثبيت والحماية داخل الرياض وخارجها.",
    url: `${SITE_CONFIG.baseUrl}/ar/fleet`,
    siteName: "شركة نقل عفش بالرياض",
    locale: "ar_SA",
    type: "website",
  },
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

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(arabicFleetSchema) }}
      />
      <FleetPageContent />
    </>
  );
}
