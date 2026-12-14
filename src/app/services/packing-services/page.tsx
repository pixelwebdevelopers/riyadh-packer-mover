import { Metadata } from "next";
import { ServiceDetailTemplate } from "@/components/ServiceDetailTemplate";
import { servicesData } from "@/data/pagesContent";
import { getLanguageAlternates, buildSocialMeta } from "@/config/site";

export const metadata: Metadata = {
  title: "Packing & Packaging Services Riyadh | Heavy-Duty Moving Boxes",
  description:
    "Premium packing services for home & office relocation in Riyadh. Multi-layer bubble wrap, export-grade moving cartons, stretch film, corrugated rolls, and foam protection. Zero scratches guaranteed. Call 0530328860.",
  keywords: [
    "packing services riyadh",
    "moving boxes riyadh",
    "bubble wrap riyadh",
    "furniture wrapping riyadh",
    "تغليف اثاث بالرياض",
    "كراتين نقل عفش بالرياض",
    "تغليف فقاعي بالرياض",
    "اسعار تغليف العفش",
  ],
  alternates: getLanguageAlternates("/services/packing-services", "en"),
  ...buildSocialMeta({
    title: "Packing & Packaging Services Riyadh | Heavy-Duty Moving Boxes",
    description: "Premium packing services for home & office relocation in Riyadh. Multi-layer bubble wrap, export-grade moving cartons, stretch film, corrugated rolls, and foam protection. Zero scratches guaranteed. Call 0530328860.",
    path: "/services/packing-services",
    lang: "en",
    image: "/images/service-packing.jpg",
  }),
};

export default function PackingServicesPage() {
  return <ServiceDetailTemplate service={servicesData["packing-services"]} />;
}
