import { Metadata } from "next";
import { ServiceDetailTemplate } from "@/components/ServiceDetailTemplate";
import { servicesData } from "@/data/pagesContent";

export const metadata: Metadata = {
  title: "Furniture Packing Services in Riyadh | Bubble Wrap, Boxes & Crating",
  description:
    "Premium multi-layer furniture and fragile item packing in Riyadh. Heavy-duty corrugated boxes, 3-layer bubble wrap, foam corner guards, and shrink wrap sealing against dust and scratches. Call 0530328860.",
  keywords: [
    "furniture packing riyadh",
    "packing materials riyadh",
    "bubble wrap moving riyadh",
    "carton boxes moving riyadh",
    "تغليف اثاث بالرياض",
    "كراتين نقل عفش بالرياض",
    "تغليف كرتوني وفقاعي",
    "تغليف زجاج وتحف بالرياض",
  ],
  alternates: {
    canonical: "https://riyadhmoverspackers.com/services/packing-services",
  },
};

export default function PackingServicesPage() {
  return <ServiceDetailTemplate service={servicesData["packing-services"]} />;
}
