import { Metadata } from "next";
import { ProcessPageContent } from "@/app/process/ProcessPageContent";
import { getLanguageAlternates, SITE_CONFIG } from "@/config/site";

export const metadata: Metadata = {
  title: "Our 4-Step Moving Process in Riyadh | How Relocation Works",
  description:
    "Discover how our stress-free 4-step relocation protocol works: booking & survey, precision dismantling & multi-layer packing, enclosed Dyna transit, and complete reassembly in Riyadh. Call 0530328860.",
  keywords: [
    "moving process riyadh",
    "how to move in riyadh",
    "furniture relocation steps",
    "طريقة نقل العفش بالرياض",
    "خطوات نقل الاثاث",
    "كيف يتم نقل العفش",
  ],
  alternates: getLanguageAlternates("/process", "en"),
  openGraph: {
    title: "Systematic 4-Step Relocation Protocol in Riyadh",
    description: "Learn how we safely dismantle, pack with 3 layers, transport in closed Dynas, and reassemble your home.",
    url: `${SITE_CONFIG.baseUrl}/process`,
    type: "website",
  },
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
