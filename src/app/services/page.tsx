import { Metadata } from "next";
import { ServicesPageContent } from "@/app/services/ServicesPageContent";
import { getLanguageAlternates, buildSocialMeta } from "@/config/site";

export const metadata: Metadata = {
  title: "خدمات نقل العفش بالرياض | فك وتركيب وتغليف ومكيفات",
  description:
    "خدمات نقل العفش بالرياض: نقل شقق وفلل، فك وتركيب غرف ايكيا ومطابخ، تغليف كرتوني وفقاعي، صيانة مكيفات سبليت، ونقل بين المدن. اتصل 0530328860.",
  alternates: getLanguageAlternates("/services", "ar"),
  ...buildSocialMeta({
    title: "خدمات نقل العفش بالرياض | فك وتركيب وتغليف ومكيفات",
    description: "حلول شاملة لنقل الأثاث المنزلي والمكتبي بالرياض مع الفك والتركيب والضمان.",
    path: "/services",
    lang: "ar",
    image: "/images/service-residential.jpg",
  }),
};

export default function ArabicServicesPage() {
  return <ServicesPageContent />;
}
