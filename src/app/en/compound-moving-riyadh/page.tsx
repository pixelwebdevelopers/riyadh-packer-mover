import { Metadata } from "next";
import { SITE_CONFIG, getLanguageAlternates, buildSocialMeta } from "@/config/site";
import { CompoundMovingContent } from "@/app/compound-moving-riyadh/CompoundMovingContent";
import { COMPOUND_MOVING_FAQS_EN } from "@/data/compoundMovingData";

export const metadata: Metadata = {
  title: "Compound & Expat Relocation in Riyadh 2027 | DQ & North Riyadh Movers",
  description:
    "Trusted compound movers in Riyadh & Diplomatic Quarter. Pre-cleared security gate passes, English-speaking supervisors, elevator/deposit protection & IKEA Pax carpentry.",
  keywords: [
    "compound movers riyadh",
    "expat relocation riyadh",
    "diplomatic quarter movers",
    "kafd movers riyadh",
    "english speaking movers riyadh",
    "embassy movers riyadh",
    "corporate relocation riyadh",
    "packing and unpacking service riyadh",
    "white glove movers riyadh",
    "compound moving permit riyadh",
    "نقل عفش للكمباوندات بالرياض",
  ],
  alternates: getLanguageAlternates("/compound-moving-riyadh", "en"),
  ...buildSocialMeta({
    title: "Compound & Expat Relocation in Riyadh 2027 | DQ & North Riyadh Movers",
    description:
      "Gate-pass ready compound movers in Riyadh with English-speaking supervisors, white-glove packing & IKEA carpentry. Call 0530328860.",
    path: "/compound-moving-riyadh",
    lang: "en",
    image: "/images/compound-moving-riyadh.webp",
  }),
};

export default function EnglishCompoundMovingPage() {
  const pageUrl = `${SITE_CONFIG.baseUrl}/en/compound-moving-riyadh`;

  const schemaGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: "Compound & Expat Relocation in Riyadh 2027 | DQ & North Riyadh Movers",
        description:
          "White-glove compound and expat moving in Riyadh across DQ, KAFD, Al Malqa, Hittin, and Al Hamra with pre-cleared gate permits and bilingual supervisors.",
        inLanguage: "en-US",
        speakable: {
          "@type": "SpeakableSpecification",
          cssSelector: ["h1", ".cm-summary", "#faqs h3", "#faqs p"],
        },
        isPartOf: { "@id": `${SITE_CONFIG.baseUrl}/#website` },
      },
      {
        "@type": "Service",
        "@id": `${pageUrl}#service`,
        name: "Compound & Expat Relocation in Riyadh",
        serviceType: "Gated Compound & Expat Household Relocation",
        provider: { "@id": `${SITE_CONFIG.baseUrl}/#movingcompany` },
        areaServed: {
          "@type": "City",
          name: "Riyadh",
          sameAs: "https://www.wikidata.org/wiki/Q3692",
        },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "2027 Compound Relocation Packages",
          itemListElement: [
            {
              "@type": "Offer",
              name: "Compound Studio / 1-Bedroom Relocation",
              priceCurrency: "SAR",
              price: "450",
            },
            {
              "@type": "Offer",
              name: "2-Bedroom Compound Apartment Moving",
              priceCurrency: "SAR",
              price: "600",
            },
            {
              "@type": "Offer",
              name: "Compound Family Villa Relocation",
              priceCurrency: "SAR",
              price: "1500",
            },
          ],
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: COMPOUND_MOVING_FAQS_EN.map((f) => ({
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
