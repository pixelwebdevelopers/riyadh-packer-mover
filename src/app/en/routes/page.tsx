import { Metadata } from "next";
import { RoutesHubContent } from "@/app/routes/RoutesHubContent";
import { getLanguageAlternates } from "@/config/site";

export const metadata: Metadata = {
  title: "نقل عفش بين المدن من الرياض | دينا نقل سريعة ومقفلة",
  description:
    "رحلات يومية لنقل العفش من الرياض إلى كافة مدن المملكة: جدة، الدمام، القصيم، أبها، والخرج. دينا مقفلة وسريعة مع الفك والتركيب والتغليف. اتصل 0530328860.",
  alternates: getLanguageAlternates("/routes", "en"),
  openGraph: {
    title: "نقل عفش من الرياض إلى كافة مدن المملكة العربية السعودية",
    description:
      "خدمات نقل أثاث بين المدن بشاحنات دينا مجهزة لخطوط السفر الطويلة، تغليف مخصص ومزدوج، وفنيون لفك الأثاث بالرياض وتركيبه في وجهتك.",
    url: "/routes",
    type: "website",
  },
};

export default function RoutesHubPage() {
  return <RoutesHubContent />;
}
