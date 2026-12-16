import { Metadata } from "next";
import { ServiceDetailTemplate } from "@/components/ServiceDetailTemplate";
import { servicesData } from "@/data/pagesContent";
import { getLanguageAlternates, buildSocialMeta } from "@/config/site";

export const metadata: Metadata = {
  title: "Split AC Removal & Installation Riyadh | Certified HVAC Technicians",
  description:
    "Professional split AC dismantling, copper piping extension, freon gas lock, cleaning, and reinstallation in Riyadh. Fast 1-day turnaround with certified HVAC technicians. Call 0530328860.",
  keywords: [
    "split ac installation riyadh",
    "ac removal and fitting riyadh",
    "hvac technician riyadh",
    "freon gas refill riyadh",
    "فك وتركيب مكيفات سبليت بالرياض",
    "فني مكيفات سبليت بالرياض",
    "تعبئة فريون مكيفات بالرياض",
    "صيانة مكيفات سبليت",
  ],
  alternates: getLanguageAlternates("/services/ac-installation-removal", "en"),
  ...buildSocialMeta({
    title: "Split AC Removal & Installation Riyadh | Certified HVAC Technicians",
    description: "Professional split AC dismantling, copper piping extension, freon gas lock, cleaning, and reinstallation in Riyadh. Fast 1-day turnaround with certified HVAC technicians. Call 0530328860.",
    path: "/services/ac-installation-removal",
    lang: "en",
    image: "/images/service-ac.jpg",
  }),
};

export default function AcInstallationRemovalPage() {
  return <ServiceDetailTemplate service={servicesData["ac-installation-removal"]} />;
}
