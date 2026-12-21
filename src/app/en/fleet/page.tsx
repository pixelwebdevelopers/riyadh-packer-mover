import { Metadata } from "next";
import { FleetPageContent } from "@/app/fleet/FleetPageContent";
import { getLanguageAlternates, buildSocialMeta } from "@/config/site";

export const metadata: Metadata = {
  title: "Dyna Moving Trucks in Riyadh | Enclosed Moving Fleet",
  description:
    "Modern enclosed and padded Dyna trucks in Riyadh: 6m Jumbo Dyna, 4.5m medium Dyna, and express Wanait pickups for safe home & office moving. Call 0530328860.",
  keywords: [
    "dyna moving truck riyadh",
    "closed dyna riyadh",
    "wanait moving truck riyadh",
    "furniture moving dyna riyadh",
    "دينا نقل عفش بالرياض",
  ],
  alternates: getLanguageAlternates("/fleet", "en"),
  ...buildSocialMeta({
    title: "Dyna Moving Trucks in Riyadh | Enclosed Moving Fleet",
    description: "Closed box Dyna trucks, 6-meter jumbo transports, and express pickups in Riyadh.",
    path: "/fleet",
    lang: "en",
    image: "/images/fleet-dyna-large.jpg",
  }),
};

export default function FleetPage() {
  const fleetSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "name": "Riyadh Moving Fleet & Dyna Truck Specifications",
    "description": "Modern fleet of fully enclosed, padded moving trucks servicing all Riyadh neighborhoods.",
    "itemListElement": [
      {
        "@type": "Vehicle",
        "position": 1,
        "name": "Jumbo 6-Meter Dyna Truck (دينا جامبو 6 متر)",
        "description": "6.0m x 2.3m x 2.4m closed cargo box (~33.1 m³ volume). Ideal for 4-5 bedroom villas and large corporate office relocations.",
        "vehicleConfiguration": "Enclosed Box Truck with Padded Rails and Hydraulic Lift",
        "payload": "4500 kg"
      },
      {
        "@type": "Vehicle",
        "position": 2,
        "name": "Standard 4.5-Meter Closed Dyna Truck (دينا 4.5 متر مقفلة)",
        "description": "4.5m x 2.1m x 2.2m closed box (~20.8 m³ volume). Ideal for 2-3 bedroom apartments in Riyadh.",
        "vehicleConfiguration": "Enclosed Box Truck with Weather-Proof Seal",
        "payload": "3500 kg"
      },
      {
        "@type": "Vehicle",
        "position": 3,
        "name": "Express Wanait Pickup (ونيت نقل عفش سريع)",
        "description": "High-mobility pickup truck for single rooms, emergency deliveries, and quick residential transfers.",
        "vehicleConfiguration": "Light Commercial Moving Pickup",
        "payload": "1500 kg"
      }
    ]
  };

  const fleetFaqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Can 4.5m and 6m Dyna trucks enter Riyadh neighborhoods during daytime?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, our light-to-medium enclosed Dyna box trucks and 2-ton Wanait pickups operate smoothly across residential Riyadh streets between 8:30 AM and 3:30 PM and after evening peak hours.",
        },
      },
      {
        "@type": "Question",
        name: "Which truck fits narrow streets in Al Olaya, Al Malaz, or Al Suwaidi?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "We deploy compact 4.2m/4.5m closed Dyna trucks or 2-ton enclosed Wanait pickups designed to park right at tight building entrances.",
        },
      },
      {
        "@type": "Question",
        name: "How do your trucks protect furniture from 45°C+ Riyadh summer heat?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Every box truck has thermally insulated roof panels, sealed dust-proof doors, felt wall lining, and ratchet tie-down straps.",
        },
      },
      {
        "@type": "Question",
        name: "How many cubic meters does a 6m Jumbo Dyna hold?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "A 6m Jumbo Closed Dyna holds roughly 33 m³ (3.5–5 tons), fitting a full 3- to 4-bedroom apartment in a single trip.",
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(fleetSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(fleetFaqSchema) }}
      />
      <FleetPageContent />
    </>
  );
}
