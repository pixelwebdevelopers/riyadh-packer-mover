import { Metadata } from "next";
import { SITE_CONFIG, getLanguageAlternates, buildSocialMeta } from "@/config/site";
import { IkeaKitchenContent } from "@/app/ikea-kitchen-assembly-riyadh/IkeaKitchenContent";
import { IKEA_KITCHEN_FAQS_EN } from "@/data/ikeaKitchenData";

export const metadata: Metadata = {
  title: "IKEA Kitchen Assembly & Disassembly Riyadh 2027 | PAX & Marble Cut",
  description:
    "Certified IKEA kitchen & PAX wardrobe carpenters in Riyadh from 180 SAR/m. Laser-leveled METOD/ENHET installation, marble countertop cutting & concrete Fischer anchors.",
  keywords: [
    "IKEA kitchen assembly Riyadh",
    "IKEA furniture assembly Riyadh",
    "kitchen dismantling and reassembly Riyadh",
    "IKEA PAX wardrobe installer Riyadh",
    "IKEA carpenter Riyadh",
    "kitchen countertop cutting Riyadh",
    "فك وتركيب مطابخ ايكيا بالرياض",
  ],
  alternates: getLanguageAlternates("/ikea-kitchen-assembly-riyadh", "en"),
  ...buildSocialMeta({
    title: "IKEA Kitchen Assembly & Disassembly Riyadh 2027 | PAX & Marble Cut",
    description:
      "Same-day IKEA METOD kitchen installation, resizing, marble cutting, and PAX wardrobe assembly in Riyadh.",
    path: "/ikea-kitchen-assembly-riyadh",
    lang: "en",
    image: "/images/ikea-kitchen-assembly-riyadh.webp",
  }),
};

export default function EnglishIkeaKitchenPage() {
  const pageUrl = `${SITE_CONFIG.baseUrl}/en/ikea-kitchen-assembly-riyadh`;

  const schemaGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: "IKEA Kitchen Assembly & Disassembly Riyadh 2027 | PAX & Marble Cut",
        description:
          "Complete 2027 guide and pricing for IKEA kitchen installation, dismantling, marble cutting, and PAX wardrobe carpentry in Riyadh.",
        inLanguage: "en-US",
        speakable: {
          "@type": "SpeakableSpecification",
          cssSelector: ["h1", ".ika-summary", "#faqs h3", "#faqs p"],
        },
        isPartOf: { "@id": `${SITE_CONFIG.baseUrl}/#website` },
      },
      {
        "@type": "Service",
        "@id": `${pageUrl}#service`,
        name: "IKEA & Kitchen Disassembly and Assembly in Riyadh",
        serviceType: "IKEA Kitchen Installation, Resizing & Carpentry",
        provider: { "@id": `${SITE_CONFIG.baseUrl}/#movingcompany` },
        areaServed: {
          "@type": "City",
          name: "Riyadh",
          sameAs: "https://www.wikidata.org/wiki/Q3692",
        },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "2027 IKEA & Kitchen Carpentry Rates",
          itemListElement: [
            { "@type": "Offer", name: "New IKEA Kitchen Assembly (per linear meter)", priceCurrency: "SAR", price: "180" },
            { "@type": "Offer", name: "Full Kitchen Dismantle, Move & Reinstall", priceCurrency: "SAR", price: "550" },
            { "@type": "Offer", name: "IKEA PAX Wardrobe Assembly", priceCurrency: "SAR", price: "180" },
          ],
        },
      },
      {
        "@type": "HowTo",
        name: "How to Dismantle, Move & Resize an IKEA Kitchen in Riyadh",
        step: [
          { "@type": "HowToStep", position: 1, name: "Measure New Kitchen Walls", text: "Compare cabinet widths against new Riyadh apartment or villa wall dimensions." },
          { "@type": "HowToStep", position: 2, name: "Labeled Dismantling & Wrapping", text: "Bag cam-locks and hinges per cabinet and wrap marble slabs with foam guards." },
          { "@type": "HowToStep", position: 3, name: "Upright Closed Dyna Transport", text: "Strap marble countertops and mirror doors vertically inside a padded box Dyna." },
          { "@type": "HowToStep", position: 4, name: "Laser Mounting & Countertop Cut", text: "Anchor METOD rail with Fischer bolts, trim marble to fit, and seal sink cutouts." },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: IKEA_KITCHEN_FAQS_EN.map((f) => ({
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
