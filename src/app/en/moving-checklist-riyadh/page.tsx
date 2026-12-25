import { Metadata } from "next";
import { SITE_CONFIG, getLanguageAlternates, buildSocialMeta } from "@/config/site";
import { MovingChecklistContent } from "@/app/moving-checklist-riyadh/MovingChecklistContent";
import { MOVING_CHECKLIST_FAQS_EN } from "@/data/movingChecklistData";

export const metadata: Metadata = {
  title: "Riyadh Truck Ban Hours 2027 | Moving Checklist & Permit Guide",
  description:
    "Updated 2027 Riyadh truck-ban hours, complete 4-phase household moving checklist, and gated compound security permit guide to avoid delays and damage.",
  keywords: [
    "Riyadh truck ban hours 2027",
    "moving checklist Riyadh",
    "Riyadh moving permit guide",
    "compound moving permit Riyadh",
    "how to prepare for moving in Riyadh",
    "اوقات منع الشاحنات في الرياض",
    "نصائح نقل العفش بالرياض",
  ],
  alternates: getLanguageAlternates("/moving-checklist-riyadh", "en"),
  ...buildSocialMeta({
    title: "Riyadh Truck Ban Hours 2027 | Moving Checklist & Permit Guide",
    description:
      "2027 Riyadh truck restriction schedule, 14-day moving checklist, and compound gate-pass requirements.",
    path: "/moving-checklist-riyadh",
    lang: "en",
    image: "/images/moving-checklist-riyadh.webp",
  }),
};

export default function EnglishMovingChecklistPage() {
  const pageUrl = `${SITE_CONFIG.baseUrl}/en/moving-checklist-riyadh`;

  const schemaGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: "Riyadh Truck Ban Hours 2027 | Moving Checklist & Permit Guide",
        description:
          "Complete 2027 guide to Riyadh truck-ban hours, compound moving permits, and a 4-phase moving checklist.",
        inLanguage: "en-US",
        speakable: {
          "@type": "SpeakableSpecification",
          cssSelector: ["h1", ".mc-summary", "#faqs h3", "#faqs p"],
        },
        isPartOf: { "@id": `${SITE_CONFIG.baseUrl}/#website` },
      },
      {
        "@type": "HowTo",
        name: "How to Prepare for Moving House in Riyadh (4-Phase Checklist)",
        description: "Step-by-step preparation guide covering Riyadh truck-ban hours and compound permits.",
        step: [
          { "@type": "HowToStep", position: 1, name: "7–14 Days Before Moving", text: "Confirm lease handover and send a WhatsApp walkthrough video for a fixed SAR quote." },
          { "@type": "HowToStep", position: 2, name: "2–3 Days Before Moving", text: "Submit driver IDs & Dyna plates for compound gate passes and reserve the service lift." },
          { "@type": "HowToStep", position: 3, name: "24 Hours Before Moving", text: "Defrost refrigerators 12–24 hours early and pack passports/valuables in a personal bag." },
          { "@type": "HowToStep", position: 4, name: "On Moving Day", text: "Verify felt runners on marble stairs and test re-mounted Split ACs and bedrooms." },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: MOVING_CHECKLIST_FAQS_EN.map((f) => ({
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
      <MovingChecklistContent />
    </>
  );
}
