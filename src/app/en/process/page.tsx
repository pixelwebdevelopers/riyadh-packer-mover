import { Metadata } from "next";
import { ProcessPageContent } from "@/app/process/ProcessPageContent";
import { getLanguageAlternates, buildSocialMeta } from "@/config/site";

export const metadata: Metadata = {
  title: "4-Step Moving Process in Riyadh | How Relocation Works",
  description:
    "Our 4-step Riyadh moving protocol: free survey, precision dismantling & 5-layer packing, enclosed Dyna transit, and full reassembly. Call 0530328860.",
  keywords: [
    "moving process riyadh",
    "how to move in riyadh",
    "furniture relocation steps",
    "طريقة نقل العفش بالرياض",
  ],
  alternates: getLanguageAlternates("/process", "en"),
  ...buildSocialMeta({
    title: "4-Step Moving Process in Riyadh | How Relocation Works",
    description: "Learn how we dismantle, pack with 5 layers, transport in closed Dynas, and reassemble your home.",
    path: "/process",
    lang: "en",
    image: "/images/crew-team.jpg",
  }),
};

export default function ProcessPage() {
  const howToSchema = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    "name": "How to Move Furniture and Household in Riyadh (4-Step Protocol)",
    "description": "The standardized protocol for stress-free residential and office relocation in Riyadh with master carpenters, protective multi-layer packaging, and closed Dyna transit.",
    "totalTime": "PT5H",
    "supply": [
      { "@type": "HowToSupply", "name": "Multi-layer shockproof bubble wrap" },
      { "@type": "HowToSupply", "name": "Heavy-duty 3-ply moving boxes" },
      { "@type": "HowToSupply", "name": "Industrial 60-micron stretch film" },
      { "@type": "HowToSupply", "name": "Padded protective transit blankets" }
    ],
    "tool": [
      { "@type": "HowToTool", "name": "Cordless precision drills & carpentry tools" },
      { "@type": "HowToTool", "name": "Hydraulic furniture dollies and hand trucks" },
      { "@type": "HowToTool", "name": "Ratcheted tie-down cargo straps" }
    ],
    "step": [
      {
        "@type": "HowToStep",
        "position": 1,
        "name": "Survey & Transparent Fixed Price",
        "text": "Share pictures or item list over WhatsApp (+966 53 032 8860) to receive an immediate fixed quote with zero hidden charges."
      },
      {
        "@type": "HowToStep",
        "position": 2,
        "name": "Precision Carpentry Dismantling & 3-Layer Packing",
        "text": "Master carpenters disassemble bedroom wardrobes, beds, and modular kitchens. Fragile surfaces are wrapped in shock-absorbing bubble wrap, corrugated sheets, and dustproof stretch wrap."
      },
      {
        "@type": "HowToStep",
        "position": 3,
        "name": "Enclosed Dyna Transit & Secure Tie-Down",
        "text": "Items are carefully arranged in closed, padded Dyna trucks, secured against road vibrations, and safely transported across Riyadh."
      },
      {
        "@type": "HowToStep",
        "position": 4,
        "name": "Reassembly, Leveling & Final Placement",
        "text": "All items are reconstructed in their designated new rooms, doors and hinges aligned, curtains and TVs mounted, and packing debris removed."
      }
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }}
      />
      <ProcessPageContent />
    </>
  );
}
