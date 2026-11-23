import { Metadata } from "next";
import { RoutesHubContent } from "@/app/routes/RoutesHubContent";
import { getLanguageAlternates, SITE_CONFIG } from "@/config/site";

export const metadata: Metadata = {
  title: "نقل عفش من الرياض إلى مدن المملكة | رحلات يومية مباشرة وسريعة",
  description:
    "خدمات شحن ونقل العفش من الرياض إلى جدة، الدمام، القصيم، أبها، والخرج مع التوصيل السريع والضمان الشامل. دينا مقفلة وشاحنات مخصصة للنقل بين المدن. احجز الآن 0530328860.",
  alternates: getLanguageAlternates("/routes", "ar"),
  openGraph: {
    title: "نقل عفش بين المدن من الرياض | دينا نقل سريعة ومضمونة",
    description: "رحلات نقل اثاث منتظمة من الرياض إلى جميع مدن ومحافظات المملكة العربية السعودية.",
    url: `${SITE_CONFIG.baseUrl}/ar/routes`,
    siteName: "شركة نقل عفش بالرياض",
    locale: "ar_SA",
    type: "website",
  },
};

export default function ArabicRoutesPage() {
  return <RoutesHubContent />;
}
