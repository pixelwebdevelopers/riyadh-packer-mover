import type { Metadata } from "next";
import { CalculatorContent } from "@/app/moving-cost-calculator-riyadh/CalculatorContent";
import { CALCULATOR_FAQS_EN } from "@/data/calculatorData";
import { SITE_CONFIG, getLanguageAlternates, buildSocialMeta } from "@/config/site";

const title = "Riyadh Moving Cost Calculator 2027 | Instant SAR Price Estimate";
const description =
  "Calculate your exact Riyadh & intercity moving cost in SAR in 15 seconds. Factor in apartment or villa size, packing materials, carpentry, Split AC units, stair access, and mid-week or backhaul discounts.";

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    "moving cost calculator riyadh",
    "riyadh movers price estimator",
    "how much does moving cost in riyadh",
    "house shifting cost riyadh 2027",
    "riyadh to jeddah moving cost calculator",
    "villa moving price estimate riyadh",
  ],
  alternates: getLanguageAlternates("/moving-cost-calculator-riyadh", "en"),
  ...buildSocialMeta({
    title,
    description,
    path: "/moving-cost-calculator-riyadh",
    lang: "en",
    image: "/images/moving-cost-calculator-riyadh.webp",
  }),
};

export default function EnMovingCostCalculatorPage() {
  const pageUrl = `${SITE_CONFIG.baseUrl}/en/moving-cost-calculator-riyadh`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: title,
        description,
        inLanguage: "en-US",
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
        name: "Riyadh Moving Cost Calculator 2027",
        description,
        url: pageUrl,
        applicationCategory: "UtilitiesApplication",
        operatingSystem: "All",
        inLanguage: "en-US",
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "SAR",
        },
        provider: { "@id": `${SITE_CONFIG.baseUrl}/#localbusiness` },
      },
      {
        "@type": "FAQPage",
        mainEntity: CALCULATOR_FAQS_EN.map((faq) => ({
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
