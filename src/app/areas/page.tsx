import { Metadata } from "next";
import { AreasHubContent } from "./AreasHubContent";
import { getLanguageAlternates } from "@/config/site";

export const metadata: Metadata = {
  title: "أحياء الرياض المشمولة بخدمة نقل العفش | تغطية 24 ساعة",
  description:
    "تعرف على كافة أحياء الرياض التي نغطيها بنقل العفش: الملقا، الياسمين، حطين، النرجس، الصحافة، العليا، الروضة، النخيل. دينا سريعة خلال 20 دقيقة. اتصل 0530328860.",
  alternates: getLanguageAlternates("/areas", "en"),
  openGraph: {
    title: "أحياء ومناطق الرياض المشمولة بخدمة نقل الأثاث 24/7",
    description:
      "تغطية كاملة وشاملة لكافة أحياء شمال وشرق وغرب وجنوب ووسط الرياض بسيارات دينا مقفلة وسريعة مع الفك والتركيب والتغليف.",
    url: "/areas",
    type: "website",
  },
};

export default function AreasHubPage() {
  return <AreasHubContent />;
}
