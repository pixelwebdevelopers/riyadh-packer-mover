import { Metadata } from "next";
import { RoutesHubContent } from "@/app/routes/RoutesHubContent";
import { getLanguageAlternates, buildSocialMeta } from "@/config/site";

export const metadata: Metadata = {
  title: "Intercity Moving from Riyadh | Jeddah, Dammam & KSA Routes",
  description:
    "Daily intercity furniture moving from Riyadh to Jeddah, Dammam, Khobar, Qassim, Abha & Al Kharj with enclosed Dyna trucks and full carpentry. Call 0530328860.",
  alternates: getLanguageAlternates("/routes", "en"),
  ...buildSocialMeta({
    title: "Intercity Moving from Riyadh | Jeddah, Dammam & KSA Routes",
    description:
      "Express door-to-door furniture transport from Riyadh to major Saudi cities with enclosed Dyna trucks.",
    path: "/routes",
    lang: "en",
    image: "/images/service-intercity.jpg",
  }),
};

export default function RoutesHubPage() {
  const routesFaqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Is my furniture shipped in a dedicated truck or shared?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Every long-distance move uses a dedicated, private closed Dyna truck exclusively for your household with zero mixing.",
        },
      },
      {
        "@type": "Question",
        name: "Do you offer return-trip backhaul discounts back to Riyadh?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, our daily return trips from Jeddah, Dammam, Qassim, and Abha to Riyadh save up to 25%.",
        },
      },
      {
        "@type": "Question",
        name: "How is furniture protected on 400–1,000 km desert highways?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "We apply 5-layer thermal bubble wrap, felt blankets, double-wall cartons, and heavy ratchet straps inside insulated closed Dynas.",
        },
      },
      {
        "@type": "Question",
        name: "Are disassembly and reassembly at the destination city included?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, our carpenters dismantle bedrooms and kitchens before departure and reassemble everything upon arrival.",
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(routesFaqSchema) }}
      />
      <RoutesHubContent />
    </>
  );
}
