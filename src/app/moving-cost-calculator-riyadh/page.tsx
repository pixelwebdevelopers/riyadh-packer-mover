import type { Metadata } from "next";
import { CalculatorContent } from "./CalculatorContent";
import { CALCULATOR_FAQS_AR } from "@/data/calculatorData";
import { SITE_CONFIG, getLanguageAlternates, buildSocialMeta } from "@/config/site";

const title = "حاسبة تكلفة نقل العفش بالرياض 2027 | احسب السعر الفوري أونلاين";
const description =
  "احسب تكلفة نقل العفش داخل الرياض وبين مدن المملكة فورياً بالريال السعودي. تشمل حجم الشقة أو الفيلا، التغليف الكامل، الفك والتركيب، المكيفات، والطوابق بدون مصعد مع عرض واتساب فوري.";

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    "حاسبة تكلفة نقل العفش بالرياض",
    "كم يكلف نقل العفش بالرياض",
    "حاسبة اسعار نقل الاثاث",
    "سعر نقل عفش شقة بالرياض",
    "تكلفة نقل اثاث من الرياض الى جدة",
    "ارخص شركة نقل عفش بالرياض 2027",
  ],
  alternates: getLanguageAlternates("/moving-cost-calculator-riyadh", "ar"),
  ...buildSocialMeta({
    title,
    description,
    path: "/moving-cost-calculator-riyadh",
    lang: "ar",
    image: "/images/moving-cost-calculator-riyadh.webp",
  }),
};

export default function MovingCostCalculatorPage() {
  const pageUrl = `${SITE_CONFIG.baseUrl}/moving-cost-calculator-riyadh`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: title,
        description,
        inLanguage: "ar-SA",
        isPartOf: { "@id": `${SITE_CONFIG.baseUrl}/#website` },
        about: { "@id": `${SITE_CONFIG.baseUrl}/#localbusiness` },
        speakable: {
          "@type": "SpeakableSpecification",
          cssSelector: ["h1", "h2", "main p"],
        },
      },
      {
        "@type": "WebApplication",
        "@id": `${pageUrl}#calculator`,
        name: "حاسبة تكلفة نقل العفش بالرياض 2027",
        description,
        url: pageUrl,
        applicationCategory: "UtilitiesApplication",
        operatingSystem: "All",
        inLanguage: "ar-SA",
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "SAR",
        },
        provider: { "@id": `${SITE_CONFIG.baseUrl}/#localbusiness` },
      },
      {
        "@type": "FAQPage",
        mainEntity: CALCULATOR_FAQS_AR.map((faq) => ({
          "@type": "Question",
          name: faq.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.a,
          },
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <CalculatorContent />
    </>
  );
}
