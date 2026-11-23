import { Metadata } from "next";
import { ServicesPageContent } from "./ServicesPageContent";
import { getLanguageAlternates } from "@/config/site";

export const metadata: Metadata = {
  title: "Professional Moving & Packing Services in Riyadh | Full Catalog",
  description:
    "Explore our full range of moving and packing services in Riyadh: residential villa shifting, furniture carpentry assembly, 3-layer bubble packaging, office relocation, AC servicing, and intercity transport across Saudi Arabia. Call 0530328860.",
  keywords: [
    "services movers and packers riyadh",
    "furniture moving services riyadh",
    "house shifting riyadh services",
    "خدمات نقل عفش بالرياض",
    "شركة نقل اثاث بالرياض خدمات",
    "خدمات فك وتركيب وتغليف عفش",
  ],
  alternates: getLanguageAlternates("/services", "en"),
};

export default function ServicesPage() {
  return <ServicesPageContent />;
}
