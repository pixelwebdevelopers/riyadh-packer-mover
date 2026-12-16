import { Metadata } from "next";
import { PricingPageContent } from "@/app/prices/PricingPageContent";
import { getLanguageAlternates, SITE_CONFIG } from "@/config/site";

export const metadata: Metadata = {
  title: "Moving Prices in Riyadh 2027 | Transparent Relocation Cost Guide",
  description:
    "How much does moving cost in Riyadh? Studio from 300 SAR, 2-bedroom 450–650 SAR, 3-bedroom 650–950 SAR, villas 1,500+ SAR. Zero hidden fees, closed Dyna trucks, carpentry included. Call 0530328860.",
  alternates: getLanguageAlternates("/prices", "en"),
  openGraph: {
    title: "Moving Prices in Riyadh | Transparent Relocation Cost Guide",
    description:
      "Comprehensive price breakdown for villa and apartment moving in Riyadh with closed Dyna trucks, master carpenters, and zero hidden costs.",
    url: `${SITE_CONFIG.baseUrl}/prices`,
    type: "website",
  },
};

export default function PricingPage() {
  const pricingSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "How much does moving furniture cost inside Riyadh on average?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Moving prices inside Riyadh typically start from 300 to 450 SAR for a single room or studio, 450 to 650 SAR for a 2-bedroom apartment, 650 to 950 SAR for a 3-bedroom apartment, and 1,500 to 2,800+ SAR for detached villas. Prices include a closed Dyna truck, loading crew, and master carpentry dismantling and reassembly."
        }
      },
      {
        "@type": "Question",
        "name": "Does the quote include carpentry disassembly and reassembly?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, standard pricing packages include professional carpenters to dismantle beds, wardrobes, and closets in your current home and reassemble and level them in your new home."
        }
      },
      {
        "@type": "Question",
        "name": "Are there any hidden costs or unexpected extra fees on moving day?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "No. We believe in 100% transparent pricing. Once the volume of furniture, floor numbers, and requirements are agreed upon via WhatsApp or phone, that fixed quote is final with zero surprise charges."
        }
      },
      {
        "@type": "Question",
        "name": "How much does split AC removal and installation cost in Riyadh?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Split AC removal and re-installation costs 120 to 180 SAR per unit, which includes freon gas containment within the condenser unit and pipe reconnection."
        }
      }
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pricingSchema) }}
      />
      <PricingPageContent />
    </>
  );
}
