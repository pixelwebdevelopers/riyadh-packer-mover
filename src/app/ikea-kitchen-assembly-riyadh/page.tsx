import { Metadata } from "next";
import { SITE_CONFIG, getLanguageAlternates, buildSocialMeta } from "@/config/site";
import { IkeaKitchenContent } from "@/app/ikea-kitchen-assembly-riyadh/IkeaKitchenContent";
import { IKEA_KITCHEN_FAQS_AR } from "@/data/ikeaKitchenData";

export const metadata: Metadata = {
  title: "فك وتركيب مطابخ ايكيا بالرياض 2027 | معلم مطابخ ونجار PAX",
  description:
    "معلم فك وتركيب مطابخ ايكيا بالرياض من 180 ريال/متر. تعديل المقاسات وقص الرخام، تفتيح الحوض والفرن، وتركيب دواليب ايكيا باكس PAX والستائر بالليزر. اتصل 0530328860.",
  keywords: [
    "فك وتركيب مطابخ ايكيا بالرياض",
    "تركيب مطابخ ايكيا الرياض",
    "نجار ايكيا بالرياض",
    "معلم تركيب مطابخ بالرياض",
    "قص رخام مطابخ بالرياض",
    "تركيب دواليب ايكيا باكس PAX",
    "اسعار تركيب مطابخ ايكيا بالرياض",
    "IKEA kitchen assembly Riyadh",
  ],
  alternates: getLanguageAlternates("/ikea-kitchen-assembly-riyadh", "ar"),
  ...buildSocialMeta({
    title: "فك وتركيب مطابخ ايكيا بالرياض 2027 | قص الرخام وتركيب PAX",
    description:
      "فك ونقل وتعديل وتركيب مطابخ ايكيا والألومنيوم والخشب بالرياض بميزان الليزر وخوابير فيشر للخرسانة.",
    path: "/ikea-kitchen-assembly-riyadh",
    lang: "ar",
    image: "/images/ikea-kitchen-assembly-riyadh.webp",
  }),
};

export default function ArabicIkeaKitchenPage() {
  const pageUrl = `${SITE_CONFIG.baseUrl}/ikea-kitchen-assembly-riyadh`;

  const schemaGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: "فك وتركيب مطابخ ايكيا بالرياض 2027 | معلم مطابخ ونجار PAX",
        description:
          "الدليل الشامل لأسعار وخدمات فك وتركيب وتعديل مطابخ ايكيا والألومنيوم ودواليب PAX في الرياض.",
        inLanguage: "ar-SA",
        speakable: {
          "@type": "SpeakableSpecification",
          cssSelector: ["h1", ".ika-summary", "#faqs h3", "#faqs p"],
        },
        isPartOf: { "@id": `${SITE_CONFIG.baseUrl}/#website` },
      },
      {
        "@type": "Service",
        "@id": `${pageUrl}#service`,
        name: "فك وتركيب مطابخ ايكيا بالرياض",
        serviceType: "تجميع وفك ونقل وتعديل مطابخ وأثاث ايكيا",
        provider: { "@id": `${SITE_CONFIG.baseUrl}/#movingcompany` },
        areaServed: {
          "@type": "City",
          name: "الرياض",
          sameAs: "https://www.wikidata.org/wiki/Q3692",
        },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "أسعار تركيب مطابخ وأثاث ايكيا بالرياض 2027",
          itemListElement: [
            { "@type": "Offer", name: "تركيب مطبخ ايكيا جديد (للمتر الطولي)", priceCurrency: "SAR", price: "180" },
            { "@type": "Offer", name: "فك ونقل وتركيب مطبخ كامل بالرياض", priceCurrency: "SAR", price: "550" },
            { "@type": "Offer", name: "فك وتركيب دولاب ايكيا باكس PAX", priceCurrency: "SAR", price: "180" },
          ],
        },
      },
      {
        "@type": "HowTo",
        name: "خطوات فك ونقل وتعديل مطبخ ايكيا بالرياض",
        step: [
          { "@type": "HowToStep", position: 1, name: "قياس جدران المطبخ الجديد", text: "مطابقة أبعاد الدواليب والرخام مع الجدران وتمديدات السباكة." },
          { "@type": "HowToStep", position: 2, name: "الفك المرقم وتغليف الرخام", text: "فك الخزائن وترقيم المسامير والأدراج وتغليف الرخام والمرايا." },
          { "@type": "HowToStep", position: 3, name: "النقل العمودي بدينا مقفلة", text: "تثبيت الرخام والأبواب عمودياً بالأحزمة داخل سيارة دينا مبطنة." },
          { "@type": "HowToStep", position: 4, name: "التركيب بالليزر وقص الرخام", text: "تثبيت سكة METOD بخوابير فيشر للخرسانة وقص الرخام وتفتيح الحوض." },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: IKEA_KITCHEN_FAQS_AR.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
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
      <IkeaKitchenContent />
    </>
  );
}
