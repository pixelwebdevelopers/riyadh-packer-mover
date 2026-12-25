import { Metadata } from "next";
import { SITE_CONFIG, getLanguageAlternates, buildSocialMeta } from "@/config/site";
import { CompoundMovingContent } from "@/app/compound-moving-riyadh/CompoundMovingContent";
import { COMPOUND_MOVING_FAQS_AR } from "@/data/compoundMovingData";

export const metadata: Metadata = {
  title: "نقل عفش للكمباوندات والأجانب بالرياض 2027 | تصاريح ومشرف ثنائي اللغة",
  description:
    "شركة نقل عفش للكمباوندات والحي الدبلوماسي وكافد بالرياض. تجهيز تصاريح الدخول، حماية المصاعد والتأمين، فك وتركيب ايكيا بإشراف عربي وإنجليزي. اتصل 0530328860.",
  keywords: [
    "نقل عفش للكمباوندات بالرياض",
    "شركة نقل عفش كمباوندات الرياض",
    "نقل عفش الحي الدبلوماسي الرياض",
    "شركة نقل اثاث للكمباوندات بالرياض",
    "نقل عفش حي السفارات بالرياض",
    "نقل عفش للمقيمين والأجانب بالرياض",
    "تصاريح نقل عفش الكمباوندات بالرياض",
    "compound movers riyadh",
    "expat relocation riyadh",
  ],
  alternates: getLanguageAlternates("/compound-moving-riyadh", "ar"),
  ...buildSocialMeta({
    title: "نقل عفش للكمباوندات والأجانب بالرياض 2027 | تصاريح دخول فورية",
    description:
      "نقل أثاث الكمباوندات في شمال الرياض والحي الدبلوماسي وكافد مع تجهيز تصاريح الأمن وحماية المصاعد.",
    path: "/compound-moving-riyadh",
    lang: "ar",
    image: "/images/compound-moving-riyadh.webp",
  }),
};

export default function ArabicCompoundMovingPage() {
  const pageUrl = `${SITE_CONFIG.baseUrl}/compound-moving-riyadh`;

  const schemaGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: "نقل عفش للكمباوندات والأجانب بالرياض 2027 | تصاريح ومشرف ثنائي اللغة",
        description:
          "خدمة نقل عفش متخصصة للكمباوندات والحي الدبلوماسي بالرياض مع تجهيز تصاريح الدخول، حماية المصاعد، ونجاري ايكيا.",
        inLanguage: "ar-SA",
        speakable: {
          "@type": "SpeakableSpecification",
          cssSelector: ["h1", ".cm-summary", "#faqs h3", "#faqs p"],
        },
        isPartOf: { "@id": `${SITE_CONFIG.baseUrl}/#website` },
      },
      {
        "@type": "Service",
        "@id": `${pageUrl}#service`,
        name: "نقل عفش للكمباوندات والأجانب بالرياض",
        serviceType: "نقل وتغليف أثاث المجمعات السكنية والكمباوندات",
        provider: { "@id": `${SITE_CONFIG.baseUrl}/#movingcompany` },
        areaServed: {
          "@type": "City",
          name: "الرياض",
          sameAs: "https://www.wikidata.org/wiki/Q3692",
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: COMPOUND_MOVING_FAQS_AR.map((f) => ({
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
      <CompoundMovingContent />
    </>
  );
}
