import { Metadata } from "next";
import { AboutPageContent } from "@/app/about/AboutPageContent";
import { getLanguageAlternates, buildSocialMeta } from "@/config/site";

export const metadata: Metadata = {
  title: "من نحن | شركة نقل عفش معتمدة بالرياض بخبرة 15 عاماً",
  description:
    "تعرف على شركة نقل عفش بالرياض: أكثر من 15 عاماً خبرة في نقل الأثاث المنزلي والمكتبي، فك وتركيب غرف النوم، تغليف أصلي وضمان سلامة 100%. اتصل 0530328860.",
  alternates: getLanguageAlternates("/about", "ar"),
  ...buildSocialMeta({
    title: "من نحن | شركة نقل عفش معتمدة بالرياض بخبرة 15 عاماً",
    description: "خبرة 15 عاماً وأكثر من 850 عميل راضٍ في نقل الأثاث والفك والتركيب بالرياض.",
    path: "/about",
    lang: "ar",
    image: "/images/crew-team.jpg",
  }),
};

export default function ArabicAboutPage() {
  return <AboutPageContent />;
}
