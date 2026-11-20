import { Metadata } from "next";
import { ServiceDetailTemplate } from "@/components/ServiceDetailTemplate";
import { servicesData } from "@/data/pagesContent";

export const metadata: Metadata = {
  title: "Office & Corporate Relocation Riyadh | Fast Commercial Movers",
  description:
    "Trusted commercial moving company in Riyadh. Office shifting, conference furniture, server racks, IT equipment, archives, and workstation relocation with weekend scheduling. Call 0530328860.",
  keywords: [
    "office relocation riyadh",
    "corporate movers riyadh",
    "commercial moving riyadh",
    "it server moving riyadh",
    "نقل مكاتب بالرياض",
    "نقل شركات بالرياض",
    "شركة نقل اثاث مكاتب",
    "نقل خوادم وسيرفرات الرياض",
  ],
  alternates: {
    canonical: "https://riyadhmoverspackers.com/services/commercial-office-relocation",
  },
};

export default function CommercialOfficeRelocationPage() {
  return (
    <ServiceDetailTemplate
      service={servicesData["commercial-office-relocation"]}
    />
  );
}
