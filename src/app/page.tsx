import { Metadata } from "next";
import { getLanguageAlternates, SITE_CONFIG } from "@/config/site";
import { HomePageView } from "@/components/HomePage";

export const metadata: Metadata = {
  title: "نقل عفش بالرياض | شركة نقل عفش واثاث 24 ساعة",
  description:
    "نقل عفش بالرياض بسيارات دينا مغطاة وعمالة مدربة ونجارين لفك وتركيب الاثاث والمكيفات. خدمة 24 ساعة في جميع احياء الرياض. اتصل 0530328860.",
  keywords: [
    "نقل عفش بالرياض",
    "شركة نقل عفش بالرياض",
    "نقل عفش",
    "شركة نقل عفش",
    "نقل عفش الرياض",
    "افضل شركة نقل عفش بالرياض",
    "ارخص شركة نقل عفش بالرياض",
  ],
  alternates: getLanguageAlternates("", "ar"),
  openGraph: {
    title: "نقل عفش بالرياض | شركة نقل عفش واثاث 24 ساعة",
    description:
      "نقل عفش بالرياض بسيارات دينا مغطاة وعمالة مدربة ونجارين لفك وتركيب الاثاث والمكيفات. خدمة 24 ساعة في جميع احياء الرياض.",
    url: `${SITE_CONFIG.baseUrl}`,
    siteName: "شركة نقل عفش بالرياض",
    locale: "ar_SA",
    type: "website",
    images: [
      {
        url: "/images/hero-movers.jpg",
        width: 1200,
        height: 630,
        alt: "دينا نقل عفش بالرياض وفريق العمل",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "شركة نقل عفش بالرياض | دينا مقفلة لنقل الأثاث",
    description: "نقل اثاث وفك وتركيب وتغليف احترافي بأرخص الأسعار في كافة أحياء الرياض.",
    images: ["/images/hero-movers.jpg"],
  },
};

export default function ArabicRootHomePage() {
  return <HomePageView />;
}
