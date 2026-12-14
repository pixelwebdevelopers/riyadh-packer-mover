import { Metadata } from "next";
import { ServiceDetailTemplate } from "@/components/ServiceDetailTemplate";
import { servicesData } from "@/data/pagesContent";
import { getLanguageAlternates, buildSocialMeta } from "@/config/site";

export const metadata: Metadata = {
  title: "Intercity Moving from Riyadh to All KSA Cities | Regular Express Trips",
  description:
    "Long-distance furniture moving from Riyadh to Jeddah, Dammam, Khobar, Mecca, Medina, Qassim, Abha, and all Saudi provinces. Fully covered long-haul trucks, GPS tracking, and guaranteed delivery schedule. Call 0530328860.",
  keywords: [
    "intercity moving riyadh",
    "moving riyadh to jeddah",
    "moving riyadh to dammam",
    "long distance movers saudi arabia",
    "نقل عفش من الرياض الى جدة",
    "نقل اثاث من الرياض الى الدمام",
    "نقل عفش بين مدن المملكة",
    "دينا نقل عفش خارج الرياض",
  ],
  alternates: getLanguageAlternates("/services/intercity-moving", "en"),
  ...buildSocialMeta({
    title: "Intercity Moving from Riyadh to All KSA Cities | Regular Express Trips",
    description: "Long-distance furniture moving from Riyadh to Jeddah, Dammam, Khobar, Mecca, Medina, Qassim, Abha, and all Saudi provinces. Fully covered long-haul trucks, GPS tracking, and guaranteed delivery schedule. Call 0530328860.",
    path: "/services/intercity-moving",
    lang: "en",
    image: "/images/service-intercity.jpg",
  }),
};

export default function IntercityMovingPage() {
  return <ServiceDetailTemplate service={servicesData["intercity-moving"]} />;
}
