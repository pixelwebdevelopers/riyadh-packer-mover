import { Metadata } from "next";
import { ServiceDetailTemplate } from "@/components/ServiceDetailTemplate";
import { servicesData } from "@/data/pagesContent";
import { getLanguageAlternates, buildSocialMeta } from "@/config/site";

export const metadata: Metadata = {
  title: "Villa & Apartment Moving in Riyadh | Safe Household Relocation",
  description:
    "Top-rated residential moving services in Riyadh. Villa, penthouse, and apartment relocation with skilled carpenters, bubble wrap packing, closed Dyna trucks, and zero damage guarantee. Call 0530328860.",
  keywords: [
    "villa moving riyadh",
    "apartment moving riyadh",
    "house shifting riyadh",
    "home relocation riyadh",
    "نقل عفش فلل بالرياض",
    "نقل اثاث شقق بالرياض",
    "شركة نقل منازل بالرياض",
    "دينا نقل اثاث بالرياض",
  ],
  alternates: getLanguageAlternates("/services/residential-moving", "en"),
  ...buildSocialMeta({
    title: "Villa & Apartment Moving in Riyadh | Safe Relocation",
    description:
      "Villa, penthouse, and apartment relocation with skilled carpenters, bubble wrap packing, closed Dyna trucks, and zero damage guarantee.",
    path: "/services/residential-moving",
    lang: "en",
    image: "/images/service-residential.jpg",
  }),
};

export default function ResidentialMovingPage() {
  return <ServiceDetailTemplate service={servicesData["residential-moving"]} />;
}
