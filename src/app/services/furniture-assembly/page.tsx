import { Metadata } from "next";
import { ServiceDetailTemplate } from "@/components/ServiceDetailTemplate";
import { servicesData } from "@/data/pagesContent";
import { getLanguageAlternates } from "@/config/site";

export const metadata: Metadata = {
  title: "Furniture Dismantling & Assembly Riyadh | Master Carpenters & Handymen",
  description:
    "Professional carpenters in Riyadh for IKEA, Italian, and custom furniture dismantling and assembly. Wardrobes, modular kitchens, beds, curtain mounting, and TV wall brackets. Call 0530328860.",
  keywords: [
    "furniture assembly riyadh",
    "ikea furniture assembly riyadh",
    "carpenter riyadh",
    "kitchen installation riyadh",
    "نجار فك وتركيب اثاث بالرياض",
    "تركيب غرف نوم ايكيا",
    "فك وتركيب مطابخ بالرياض",
    "نجار بالرياض شاطر",
  ],
  alternates: getLanguageAlternates("/services/furniture-assembly", "en"),
};

export default function FurnitureAssemblyPage() {
  return <ServiceDetailTemplate service={servicesData["furniture-assembly"]} />;
}
