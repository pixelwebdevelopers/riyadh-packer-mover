import { Metadata } from "next";
import { SITE_CONFIG, getLanguageAlternates, buildSocialMeta } from "@/config/site";
import { HouseShiftingContent } from "@/app/house-shifting-riyadh/HouseShiftingContent";
import { HOUSE_SHIFTING_FAQS_AR } from "@/data/houseShiftingData";

export const metadata: Metadata = {
  title: "نقل عفش منازل بالرياض 2027 | شقق وفلل بدينا مقفلة ونجارين",
  description:
    "خدمة نقل عفش منازل بالرياض للشقق والفلل والكمباوندات من 300 ريال مع دينا مقفلة، نجارين فك وتركيب، وتغليف 5 طبقات وضمان سلامة. اتصل الآن 0530328860.",
  keywords: [
    "نقل عفش منازل بالرياض",
    "نقل اثاث منازل بالرياض",
    "شركة نقل منازل بالرياض",
    "اسعار نقل عفش المنازل بالرياض",
    "نقل عفش شقق بالرياض",
    "نقل عفش فلل بالرياض",
    "house shifting riyadh",
  ],
  alternates: getLanguageAlternates("/house-shifting-riyadh", "ar"),
  ...buildSocialMeta({
    title: "نقل عفش منازل بالرياض 2027 | شقق وفلل بدينا مقفلة",
    description:
      "نقل أثاث المنازل والشقق والفلل بالرياض بأسعار تبدأ من 300 ريال مع فك وتركيب وتغليف احترافي.",
    path: "/house-shifting-riyadh",
    lang: "ar",
    image: "/images/service-residential.jpg",
  }),
};

export default function ArabicHouseShiftingPage() {
  const pageUrl = `${SITE_CONFIG.baseUrl}/ar/house-shifting-riyadh`;

  const schemaGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: "نقل عفش منازل بالرياض 2027 | شقق وفلل بدينا مقفلة ونجارين",
        description:
          "الدليل الشامل لخدمات نقل عفش المنازل بالرياض مع جدول أسعار 2027، التغليف، الفك والتركيب، والدينات المقفلة.",
        inLanguage: "ar-SA",
        speakable: {
          "@type": "SpeakableSpecification",
          cssSelector: ["h1", ".hs-summary", "#faqs h3", "#faqs p"],
        },
        isPartOf: { "@id": `${SITE_CONFIG.baseUrl}/#website` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "الرئيسية",
            item: `${SITE_CONFIG.baseUrl}/ar`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "نقل عفش منازل بالرياض",
            item: pageUrl,
          },
        ],
      },
      {
        "@type": "Service",
        "@id": `${pageUrl}#service`,
        name: "نقل عفش منازل بالرياض",
        serviceType: "نقل أثاث الشقق والفلل والمنازل",
        provider: { "@id": `${SITE_CONFIG.baseUrl}/#movingcompany` },
        areaServed: {
          "@type": "City",
          name: "الرياض",
          sameAs: "https://www.wikidata.org/wiki/Q3692",
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: HOUSE_SHIFTING_FAQS_AR.map((f) => ({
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
      <HouseShiftingContent />
    </>
  );
}
