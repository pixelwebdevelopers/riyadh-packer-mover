import { Metadata } from "next";
import { SITE_CONFIG, getLanguageAlternates, buildSocialMeta } from "@/config/site";
import { SameDayContent } from "@/app/same-day-movers-riyadh/SameDayContent";
import { SAME_DAY_FAQS_EN } from "@/data/sameDayData";

export const metadata: Metadata = {
  title: "24/7 Urgent & Same-Day Movers in Riyadh | 30-Min Dispatch",
  description:
    "Need same-day movers in Riyadh right now? 24/7 standby closed Dyna trucks, carpenters & 5-layer packing arriving in 20–35 mins across all Riyadh districts from 300 SAR.",
  keywords: [
    "same day movers riyadh",
    "24 hour movers riyadh",
    "urgent movers in riyadh",
    "emergency furniture moving riyadh",
    "last minute movers riyadh",
    "night movers riyadh",
    "نقل عفش فوري بالرياض",
  ],
  alternates: getLanguageAlternates("/same-day-movers-riyadh", "en"),
  ...buildSocialMeta({
    title: "24/7 Urgent & Same-Day Movers in Riyadh | 30-Min Dispatch",
    description:
      "24/7 emergency & night-shift moving crews in Riyadh with 20–35 minute closed Dyna arrival.",
    path: "/same-day-movers-riyadh",
    lang: "en",
    image: "/images/same-day-movers-riyadh.webp",
  }),
};

export default function EnglishSameDayMoversPage() {
  const pageUrl = `${SITE_CONFIG.baseUrl}/en/same-day-movers-riyadh`;

  const schemaGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: "24/7 Urgent & Same-Day Movers in Riyadh | 30-Min Dispatch",
        description:
          "24/7 standby moving crews and closed Dyna trucks arriving in 20–35 minutes across North, Central, East, West, and South Riyadh.",
        inLanguage: "en-US",
        speakable: {
          "@type": "SpeakableSpecification",
          cssSelector: ["h1", ".sd-summary", "#faqs h3", "#faqs p"],
        },
        isPartOf: { "@id": `${SITE_CONFIG.baseUrl}/#website` },
      },
      {
        "@type": "Service",
        "@id": `${pageUrl}#service`,
        name: "24/7 Urgent & Same-Day Movers in Riyadh",
        serviceType: "Emergency & Same-Day Household Moving",
        provider: { "@id": `${SITE_CONFIG.baseUrl}/#movingcompany` },
        areaServed: {
          "@type": "City",
          name: "Riyadh",
          sameAs: "https://www.wikidata.org/wiki/Q3692",
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: SAME_DAY_FAQS_EN.map((f) => ({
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
