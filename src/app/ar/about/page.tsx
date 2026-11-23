import { Metadata } from "next";
import { AboutPageContent } from "@/app/about/AboutPageContent";
import { getLanguageAlternates, SITE_CONFIG } from "@/config/site";

export const metadata: Metadata = {
  title: "من نحن | شركة نقل عفش معتمدة بالرياض بخبرة 15 عاماً",
  description:
    "تعرف على فريق وشركة نقل عفش بالرياض. أكثر من 15 عاماً من الخبرة في خدمات نقل الأثاث المنزلي والمكتبي، فك وتركيب غرف النوم، تغليف عالي الجودة وضمان سلامة المنقولات بنسبة 100%.",
  alternates: getLanguageAlternates("/about", "ar"),
  openGraph: {
    title: "من نحن | شركة نقل عفش معتمدة في الرياض",
    description: "خبرة 15 عاماً وأكثر من 850 عميل راضٍ في نقل الأثاث والفك والتركيب بالرياض.",
    url: `${SITE_CONFIG.baseUrl}/ar/about`,
    siteName: "شركة نقل عفش بالرياض",
    locale: "ar_SA",
    type: "website",
  },
};

export default function ArabicAboutPage() {
  return <AboutPageContent />;
}
