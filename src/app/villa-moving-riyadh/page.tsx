import { Metadata } from "next";
import { SITE_CONFIG, getLanguageAlternates, buildSocialMeta } from "@/config/site";
import { VillaMovingContent } from "@/app/villa-moving-riyadh/VillaMovingContent";
import { VILLA_MOVING_FAQS_AR } from "@/data/villaMovingData";

export const metadata: Metadata = {
  title: "نقل عفش فلل بالرياض 2027 | دينا جامبو ونجارين مطابخ وتغليف",
  description:
    "شركة نقل عفش فلل وقصور بالرياض من 1,500 ريال. حماية الدرج الرخامي، تغليف المجالس والنجف، فك وتركيب غرف النوم والمطابخ، ونقل مكيفات السبليت. اتصل 0530328860.",
  keywords: [
    "نقل عفش فلل بالرياض",
    "نقل عفش قصور بالرياض",
    "شركة نقل عفش فلل بالرياض",
    "اسعار نقل عفش الفلل بالرياض",
    "نقل اثاث فلل بالرياض",
    "نقل عفش فلل شمال الرياض",
    "دينا نقل عفش فلل شمال الرياض",
    "شركة نقل عفش فلل بالرياض مع الفك والتركيب",
    "نقل عفش فيلا مع التغليف والضمان",
    "دينا جامبو لنقل الفلل بالرياض",
    "villa moving riyadh",
  ],
  alternates: getLanguageAlternates("/villa-moving-riyadh", "ar"),
  ...buildSocialMeta({
    title: "نقل عفش فلل بالرياض 2027 | دينا جامبو ونجارين مطابخ",
    description:
      "نقل أثاث الفلل والقصور بالرياض في نفس اليوم من 1,500 ريال مع حماية الرخام والمجالس وتغليف 5 طبقات.",
    path: "/villa-moving-riyadh",
    lang: "ar",
    image: "/images/villa-moving-riyadh.webp",
  }),
};

export default function ArabicVillaMovingPage() {
  const pageUrl = `${SITE_CONFIG.baseUrl}/villa-moving-riyadh`;

  const schemaGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: "نقل عفش فلل بالرياض 2027 | دينا جامبو ونجارين مطابخ وتغليف",
        description:
          "الدليل الشامل لخدمات نقل عفش الفلل والقصور بالرياض لعام 2027 مع الأسعار، حماية الرخام والنجف، وأسطول الجامبو.",
        inLanguage: "ar-SA",
        speakable: {
          "@type": "SpeakableSpecification",
          cssSelector: ["h1", ".vm-summary", "#faqs h3", "#faqs p"],
        },
        isPartOf: { "@id": `${SITE_CONFIG.baseUrl}/#website` },
      },
      {
        "@type": "Service",
        "@id": `${pageUrl}#service`,
        name: "نقل عفش فلل وقصور بالرياض",
        serviceType: "نقل وتغليف أثاث الفلل والقصور والكمباوندات",
        provider: { "@id": `${SITE_CONFIG.baseUrl}/#movingcompany` },
        areaServed: {
          "@type": "City",
          name: "الرياض",
          sameAs: "https://www.wikidata.org/wiki/Q3692",
        },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "باقات نقل عفش الفلل بالرياض 2027",
          itemListElement: [
            {
              "@type": "Offer",
              name: "نقل فيلا دوبلكس / تاون هاوس (3-4 غرف)",
              priceCurrency: "SAR",
              price: "1500",
            },
            {
              "@type": "Offer",
              name: "نقل فيلا متوسطة (5 غرف + مجلسين)",
              priceCurrency: "SAR",
              price: "1950",
            },
            {
              "@type": "Offer",
              name: "نقل فيلا كبيرة (6-7 غرف + ملحق)",
              priceCurrency: "SAR",
              price: "2600",
            },
          ],
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: VILLA_MOVING_FAQS_AR.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: f.a,
          },
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaGraph) }}
      />
      <VillaMovingContent />
    </>
  );
}
