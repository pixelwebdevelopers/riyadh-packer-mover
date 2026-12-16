import { Metadata } from "next";
import { FleetPageContent } from "@/app/fleet/FleetPageContent";
import { getLanguageAlternates, SITE_CONFIG } from "@/config/site";

export const metadata: Metadata = {
  title: "Dyna Moving Trucks in Riyadh | Enclosed & Padded Moving Fleet",
  description:
    "Explore our modern fleet of closed and padded Dyna trucks in Riyadh. Jumbo 6m Dyna, medium 4.5m trucks, and express Wanait pickups for safe villa, apartment, and office moving. 25-30 min arrival. Call 0530328860.",
  keywords: [
    "dyna moving truck riyadh",
    "closed dyna riyadh",
    "wanait moving truck riyadh",
    "furniture moving dyna riyadh",
    "دينا نقل عفش بالرياض",
    "دينا مقفلة نقل اثاث",
    "ونيت نقل عفش بالرياض",
    "ارقام دينا نقل عفش",
    "اسطول سيارات نقل اثاث الرياض",
  ],
  alternates: getLanguageAlternates("/fleet", "en"),
  openGraph: {
    title: "Moving Fleet & Dyna Truck Specifications in Riyadh",
    description: "Closed box Dyna trucks, 6-meter jumbo transports, and express pickups with hydraulic lifts.",
    url: `${SITE_CONFIG.baseUrl}/fleet`,
    type: "website",
  },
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

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(fleetSchema) }}
      />
      <FleetPageContent />
    </>
  );
}
