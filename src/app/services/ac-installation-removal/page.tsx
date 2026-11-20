import { Metadata } from "next";
import { ServiceDetailTemplate } from "@/components/ServiceDetailTemplate";
import { servicesData } from "@/data/pagesContent";

export const metadata: Metadata = {
  title: "Split AC Disconnection & Installation Riyadh | HVAC Technicians",
  description:
    "Expert split and window AC uninstallation, relocation, and installation services in Riyadh. Copper pipe extensions, Freon gas top-up, deep coil washing, and cooling testing. Call 0530328860.",
  keywords: [
    "split ac installation riyadh",
    "ac uninstallation riyadh",
    "hvac technician riyadh",
    "freon gas topup riyadh",
    "فك وتركيب مكيفات سبليت بالرياض",
    "فني تكييف بالرياض",
    "تعبئة فريون مكيف سبليت",
    "نقل مكيفات بالرياض",
  ],
  alternates: {
    canonical: "https://riyadhmoverspackers.com/services/ac-installation-removal",
  },
};

export default function AcInstallationRemovalPage() {
  return (
    <ServiceDetailTemplate
      service={servicesData["ac-installation-removal"]}
    />
  );
}
