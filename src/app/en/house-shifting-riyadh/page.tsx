import { Metadata } from "next";
import { SITE_CONFIG, getLanguageAlternates, buildSocialMeta } from "@/config/site";
import { HouseShiftingContent } from "@/app/house-shifting-riyadh/HouseShiftingContent";
import { HOUSE_SHIFTING_FAQS_EN } from "@/data/houseShiftingData";

export const metadata: Metadata = {
  title: "House Shifting in Riyadh 2027 | Trusted Home & Villa Movers",
  description:
    "Need safe house shifting in Riyadh? 24/7 home, apartment & villa shifting from 300 SAR with master carpenters, 5-layer packing & closed Dyna trucks. Call 0530328860.",
  keywords: [
    "house shifting riyadh",
    "house shifting in riyadh",
    "house shifting services in riyadh",
    "home shifting riyadh",
    "villa shifting riyadh",
    "apartment shifting riyadh",
    "house movers and packers riyadh",
    "house shifting cost riyadh",
    "نقل عفش منازل بالرياض",
    "شركة نقل منازل بالرياض",
  ],
  alternates: getLanguageAlternates("/house-shifting-riyadh", "en"),
  ...buildSocialMeta({
    title: "House Shifting in Riyadh 2027 | Trusted Home & Villa Movers",
    description:
      "Complete 24/7 house shifting in Riyadh from 300 SAR. Master carpenters, 5-layer bubble packing, enclosed Dyna trucks & AC transfer.",
    path: "/house-shifting-riyadh",
    lang: "en",
    image: "/images/service-residential.jpg",
  }),
};

export default function HouseShiftingRiyadhPage() {
  const pageUrl = `${SITE_CONFIG.baseUrl}/house-shifting-riyadh`;

  const schemaGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: "House Shifting in Riyadh 2027 | Trusted Home & Villa Movers",
        description:
          "Complete guide and 24/7 booking for house shifting in Riyadh with transparent 2027 SAR rates, carpentry, packing, and closed Dyna trucks.",
        inLanguage: "en-US",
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
            name: "Home",
            item: SITE_CONFIG.baseUrl,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "House Shifting Riyadh",
            item: pageUrl,
          },
        ],
      },
      {
        "@type": "Service",
        "@id": `${pageUrl}#service`,
        name: "House Shifting in Riyadh",
        serviceType: "Residential House Shifting & Home Relocation",
        provider: { "@id": `${SITE_CONFIG.baseUrl}/#movingcompany` },
        areaServed: {
          "@type": "City",
          name: "Riyadh",
          sameAs: "https://www.wikidata.org/wiki/Q3692",
        },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "2027 House Shifting Packages in Riyadh",
          itemListElement: [
            {
              "@type": "Offer",
              name: "Studio / 1-Bedroom House Shifting",
              priceCurrency: "SAR",
              price: "300",
            },
            {
              "@type": "Offer",
              name: "2-Bedroom Apartment Shifting",
              priceCurrency: "SAR",
              price: "450",
            },
            {
              "@type": "Offer",
              name: "3-Bedroom Apartment Shifting",
              priceCurrency: "SAR",
              price: "650",
            },
            {
              "@type": "Offer",
              name: "Full Family Villa Shifting",
              priceCurrency: "SAR",
              price: "1500",
            },
          ],
        },
      },
      {
        "@type": "HowTo",
        name: "How House Shifting in Riyadh Works",
        description: "6-step professional house shifting workflow across Riyadh.",
        step: [
          {
            "@type": "HowToStep",
            position: 1,
            name: "Free WhatsApp or On-Site Survey",
            text: "Share room photos or a quick video on 0530328860 to lock in a fixed SAR quote within 10 minutes.",
          },
          {
            "@type": "HowToStep",
            position: 2,
            name: "5-Layer Protective Packing",
            text: "Wrap sofas, mattresses, TVs, and fragile kitchenware in bubble wrap, stretch film, and double-wall cartons.",
          },
          {
            "@type": "HowToStep",
            position: 3,
            name: "Master Carpentry & AC Disconnect",
            text: "Dismantle IKEA and European beds and wardrobes with labeled hardware bags while locking split AC Freon.",
          },
          {
            "@type": "HowToStep",
            position: 4,
            name: "Padded Enclosed Dyna Loading",
            text: "Strap furniture inside felt-lined enclosed Dyna box trucks with elevator and corner guards.",
          },
          {
            "@type": "HowToStep",
            position: 5,
            name: "Timed Riyadh Route Transit",
            text: "Navigate Riyadh ring roads outside truck-ban hours and coordinate compound gate passes.",
          },
          {
            "@type": "HowToStep",
            position: 6,
            name: "Full Reassembly & Room Setup",
            text: "Re-level furniture, reinstall curtains and AC units, and place cartons in designated rooms.",
          },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: HOUSE_SHIFTING_FAQS_EN.map((f) => ({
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
