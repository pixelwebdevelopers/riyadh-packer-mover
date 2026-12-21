import { Metadata } from "next";
import { AreasHubContent } from "@/app/areas/AreasHubContent";
import { getLanguageAlternates, buildSocialMeta } from "@/config/site";
import { getPublishedDistrictSummaries } from "@/data/districtsData";

export const metadata: Metadata = {
  title: "أحياء الرياض لنقل العفش | تغطية شاملة 24 ساعة",
  description:
    "نقل عفش في كافة أحياء الرياض: الملقا، الياسمين، حطين، النرجس، الصحافة، العليا، الروضة، والنخيل. وصول خلال 30 دقيقة بأسعار تبدأ من 300 ريال. اتصل 0530328860.",
  alternates: getLanguageAlternates("/areas", "ar"),
  ...buildSocialMeta({
    title: "أحياء الرياض لنقل العفش | تغطية شاملة 24 ساعة",
    description: "تغطية كاملة لجميع أحياء شمال، شرق، غرب وجنوب الرياض مع خدمة نقل سريعة ومضمونة.",
    path: "/areas",
    lang: "ar",
    image: "/images/riyadh-skyline.jpg",
  }),
};

export default function ArabicAreasPage() {
  return <AreasHubContent districtsList={getPublishedDistrictSummaries()} />;
}
