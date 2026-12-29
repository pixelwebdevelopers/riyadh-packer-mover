import { Metadata } from "next";
import { SITE_CONFIG, getLanguageAlternates, buildSocialMeta } from "@/config/site";
import { SameDayContent } from "@/app/same-day-movers-riyadh/SameDayContent";
import { SAME_DAY_FAQS_AR } from "@/data/sameDayData";

export const metadata: Metadata = {
  title: "نقل عفش فوري بالرياض 24 ساعة | نقل نفس اليوم خلال 30 دقيقة",
  description:
    "دينا نقل عفش فوري ونفس اليوم بالرياض 24 ساعة (وصول 20–35 دقيقة). نقل نهاري وليلي، إنقاذ الحجوزات الطارئة، نجارين وتغليف 5 طبقات من 300 ريال. اتصل 0530328860.",
  keywords: [
    "نقل عفش فوري بالرياض",
    "نقل عفش نفس اليوم بالرياض",
    "شركة نقل عفش 24 ساعة بالرياض",
    "دينا نقل عفش فوري بالرياض",
    "نقل عفش طارئ بالرياض",
    "نقل عفش ليلي بالرياض",
    "same day movers riyadh",
    "24 hour movers riyadh",
  ],
  alternates: getLanguageAlternates("/same-day-movers-riyadh", "ar"),
  ...buildSocialMeta({
    title: "نقل عفش فوري بالرياض 24 ساعة | نقل نفس اليوم خلال 30 دقيقة",
    description:
      "طواقم طوارئ ودينا مقفلة جاهزة للتحرك خلال 20–35 دقيقة في جميع أحياء الرياض ليلاً ونهاراً.",
    path: "/same-day-movers-riyadh",
    lang: "ar",
    image: "/images/same-day-movers-riyadh.webp",
  }),
};

export default function ArabicSameDayMoversPage() {
  const pageUrl = `${SITE_CONFIG.baseUrl}/same-day-movers-riyadh`;

  const schemaGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: "نقل عفش فوري بالرياض 24 ساعة | نقل نفس اليوم خلال 30 دقيقة",
        description:
          "خدمة نقل عفش فوري وطوارئ على مدار 24 ساعة في الرياض بوصول خلال 20–35 دقيقة ليلاً ونهاراً.",
        inLanguage: "ar-SA",
        speakable: {
          "@type": "SpeakableSpecification",
          cssSelector: ["h1", ".sd-summary", "#faqs h3", "#faqs p"],
        },
        isPartOf: { "@id": `${SITE_CONFIG.baseUrl}/#website` },
      },
      {
        "@type": "Service",
        "@id": `${pageUrl}#service`,
        name: "نقل عفش فوري ونفس اليوم بالرياض 24 ساعة",
        serviceType: "نقل عفش طارئ وسريع على مدار الساعة",
        provider: { "@id": `${SITE_CONFIG.baseUrl}/#movingcompany` },
        areaServed: {
          "@type": "City",
          name: "الرياض",
          sameAs: "https://www.wikidata.org/wiki/Q3692",
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: SAME_DAY_FAQS_AR.map((f) => ({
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
      <SameDayContent />
    </>
  );
}
