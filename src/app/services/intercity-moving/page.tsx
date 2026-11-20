import { Metadata } from "next";
import { ServiceDetailTemplate } from "@/components/ServiceDetailTemplate";
import { servicesData } from "@/data/pagesContent";

export const metadata: Metadata = {
  title: "Intercity Moving from Riyadh to Jeddah & Dammam | KSA Relocation",
  description:
    "Long-distance furniture moving from Riyadh to Jeddah, Dammam, Khobar, Makkah, Madinah, Qassim, and Tabuk. Heavy-duty enclosed trucks, real-time tracking, and express door-to-door delivery. Call 0530328860.",
  keywords: [
    "moving from riyadh to jeddah",
    "moving riyadh to dammam",
    "intercity movers saudi arabia",
    "long distance relocation ksa",
    "نقل عفش من الرياض الى جدة",
    "نقل اثاث من الرياض الى الدمام",
    "شركة نقل عفش بين المدن",
    "شحن اثاث داخل السعودية",
  ],
  alternates: {
    canonical: "https://riyadhmoverspackers.com/services/intercity-moving",
  },
};

export default function IntercityMovingPage() {
  return <ServiceDetailTemplate service={servicesData["intercity-moving"]} />;
}
