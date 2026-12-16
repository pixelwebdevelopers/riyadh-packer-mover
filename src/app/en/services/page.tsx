import { Metadata } from "next";
import { ServicesPageContent } from "@/app/services/ServicesPageContent";
import { getLanguageAlternates, buildSocialMeta } from "@/config/site";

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
  ...buildSocialMeta({
    title: "Moving & Packing Services in Riyadh | Full Catalog",
    description:
      "Villa & apartment shifting, IKEA carpentry, 5-layer bubble packaging, office relocation, split AC service, and intercity transport.",
    path: "/services",
    lang: "en",
    image: "/images/service-residential.jpg",
  }),
};

export default function ServicesPage() {
  return <ServicesPageContent />;
}
