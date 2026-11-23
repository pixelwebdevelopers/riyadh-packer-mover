import { Metadata } from "next";
import HomePage from "../page";
import { getLanguageAlternates, SITE_CONFIG } from "@/config/site";

export const metadata: Metadata = {
  title: "شركة نقل عفش بالرياض | دينا نقل اثاث وفك وتركيب وتغليف احترافي 24/7",
  description:
    "أفضل شركة نقل عفش واثاث بالرياض. خدمات نقل منازل وفلل ومكاتب مع نجارين فك وتركيب وتغليف فقاعي وكراتين، وسيارات دينا مقفلة بجميع أحياء الرياض. اتصل 0530328860.",
  alternates: getLanguageAlternates("", "ar"),
  openGraph: {
    title: "شركة نقل عفش بالرياض | دينا نقل اثاث وفك وتركيب وتغليف",
    description:
      "خدمة نقل اثاث معتمدة على مدار 24 ساعة في الرياض. فك وتركيب غرف نوم ومطابخ ومكيفات وتغليف بأفضل الأسعار.",
    url: `${SITE_CONFIG.baseUrl}/ar`,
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

export default HomePage;
