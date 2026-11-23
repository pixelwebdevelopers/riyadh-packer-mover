import { Metadata } from "next";
import { ServiceDetailTemplate } from "@/components/ServiceDetailTemplate";
import { servicesData } from "@/data/pagesContent";
import { getLanguageAlternates } from "@/config/site";

export const metadata: Metadata = {
  title: "Corporate Office Relocation Riyadh | IT Equipment & Commercial Moving",
  description:
    "Seamless office and business relocation services in Riyadh. Weekend & after-hours moving, IT server rack transport, ergonomic workstation disassembly, archive shredding, and modular cubicle reinstallation. Call 0530328860.",
  keywords: [
    "office relocation riyadh",
    "commercial movers riyadh",
    "corporate moving company riyadh",
    "it equipment moving riyadh",
    "نقل مكاتب بالرياض",
    "نقل شركات ومؤسسات بالرياض",
    "نقل سيرفرات ومعدات مكتبية",
  ],
  alternates: getLanguageAlternates("/services/commercial-office-relocation", "en"),
};

export default function CommercialOfficeRelocationPage() {
  return <ServiceDetailTemplate service={servicesData["commercial-office-relocation"]} />;
}
