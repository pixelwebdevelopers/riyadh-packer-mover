import { Metadata } from "next";
import { ServicesPageContent } from "@/app/services/ServicesPageContent";
import { getLanguageAlternates, SITE_CONFIG } from "@/config/site";

export const metadata: Metadata = {
  title: "خدمات نقل العفش والاثاث بالرياض | فك، تركيب، تغليف، صيانة مكيفات",
  description:
    "دليل خدمات نقل العفش المتكاملة بالرياض: نقل شقق وفلل، فك وتركيب غرف نوم ومطابخ وايكيا، تغليف كرتوني وحراري، فك وتركيب مكيفات سبليت، ونقل بين المدن. اتصل 0530328860.",
  alternates: getLanguageAlternates("/services", "ar"),
  openGraph: {
    title: "خدمات نقل العفش والاثاث بالرياض | شركة نقل معتمدة",
    description: "حلول شاملة لنقل الأثاث المنزلي والمكتبي بالرياض مع الفك والتركيب والضمان.",
    url: `${SITE_CONFIG.baseUrl}/ar/services`,
    siteName: "شركة نقل عفش بالرياض",
    locale: "ar_SA",
    type: "website",
  },
};

export default function ArabicServicesPage() {
  return <ServicesPageContent />;
}
