import { Metadata } from "next";
import { SITE_CONFIG, getLanguageAlternates, buildSocialMeta } from "@/config/site";
import { VillaMovingContent } from "@/app/villa-moving-riyadh/VillaMovingContent";
import { VILLA_MOVING_FAQS_EN } from "@/data/villaMovingData";

export const metadata: Metadata = {
  title: "Villa Moving in Riyadh 2027 | Luxury Villa & Compound Movers",
  description:
    "Turnkey villa moving in Riyadh from 1,500 SAR. Marble stair protection, Majlis & chandelier packing, IKEA/kitchen carpentry, Split AC transfer & 6m Jumbo Dynas.",
  keywords: [
    "villa moving riyadh",
    "villa movers in riyadh",
    "villa relocation riyadh",
    "luxury villa movers riyadh",
    "compound villa moving north riyadh",
    "villa moving cost riyadh",
    "duplex movers riyadh",
    "نقل عفش فلل بالرياض",
  ],
  alternates: getLanguageAlternates("/villa-moving-riyadh", "en"),
  ...buildSocialMeta({
    title: "Villa Moving in Riyadh 2027 | Luxury Villa & Compound Movers",
    description:
      "Same-day villa relocation in Riyadh from 1,500 SAR with 6m Jumbo closed Dynas, master carpenters, 5-layer packing & AC transfer.",
    path: "/villa-moving-riyadh",
    lang: "en",
    image: "/images/villa-moving-riyadh.webp",
  }),
};

export default function EnglishVillaMovingPage() {
  const pageUrl = `${SITE_CONFIG.baseUrl}/en/villa-moving-riyadh`;

  const schemaGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: "Villa Moving in Riyadh 2027 | Luxury Villa & Compound Movers",
        description:
          "Comprehensive 2027 Riyadh villa moving guide with fleet matrix, room-by-room packing specs, Al Yasmin to Hittin case study, and FAQs.",
        inLanguage: "en-US",
        speakable: {
          "@type": "SpeakableSpecification",
          cssSelector: ["h1", ".vm-summary", "#faqs h3", "#faqs p"],
        },
        isPartOf: { "@id": `${SITE_CONFIG.baseUrl}/#website` },
      },
      {
        "@type": "Service",
        "@id": `${pageUrl}#service`,
        name: "Villa Moving in Riyadh",
        serviceType: "Luxury Villa, Duplex & Gated Compound Relocation",
        provider: { "@id": `${SITE_CONFIG.baseUrl}/#movingcompany` },
        areaServed: {
          "@type": "City",
          name: "Riyadh",
          sameAs: "https://www.wikidata.org/wiki/Q3692",
        },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "2027 Riyadh Villa Moving Packages",
          itemListElement: [
            {
              "@type": "Offer",
              name: "Townhouse / Duplex Villa Moving (3-4 Bedrooms)",
              priceCurrency: "SAR",
              price: "1500",
            },
            {
              "@type": "Offer",
              name: "Standard Family Villa Moving (5 Bedrooms)",
              priceCurrency: "SAR",
              price: "1950",
            },
            {
              "@type": "Offer",
              name: "Large Corner Villa Moving (6-7 Bedrooms)",
              priceCurrency: "SAR",
              price: "2600",
            },
          ],
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: VILLA_MOVING_FAQS_EN.map((f) => ({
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
