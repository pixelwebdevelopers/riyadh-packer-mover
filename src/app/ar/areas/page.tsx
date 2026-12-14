import { Metadata } from "next";
import { AreasHubContent } from "@/app/areas/AreasHubContent";
import { getLanguageAlternates, SITE_CONFIG } from "@/config/site";
import { getPublishedDistrictSummaries } from "@/data/districtsData";

export const metadata: Metadata = {
  title: "أحياء الرياض لنقل العفش | تغطية شاملة لشمال وشرق وغرب وجنوب الرياض",
  description:
    "خدمات نقل العفش في كافة أحياء الرياض: الملقا، الياسمين، حطين، النرجس، الصحافة، العليا، الروضة، النخيل وغيرها. وصول خلال 30 دقيقة وأسعار تبدأ من 300 ريال. اتصل 0530328860.",
  alternates: getLanguageAlternates("/areas", "ar"),
  openGraph: {
    title: "أحياء الرياض لنقل العفش | دينا وفريق نقل بالقرب منك",
    description: "تغطية كاملة لجميع أحياء شمال، شرق، غرب وجنوب الرياض مع خدمة نقل سريعة ومضمونة.",
    url: `${SITE_CONFIG.baseUrl}/ar/areas`,
    siteName: "شركة نقل عفش بالرياض",
    locale: "ar_SA",
    type: "website",
  },
};

export default function ArabicAreasPage() {
  return <AreasHubContent districtsList={getPublishedDistrictSummaries()} />;
}
