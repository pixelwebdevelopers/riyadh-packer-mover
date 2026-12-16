import { Metadata } from "next";
import { AboutPageContent } from "@/app/about/AboutPageContent";
import { getLanguageAlternates, buildSocialMeta } from "@/config/site";

export const metadata: Metadata = {
  title: "About Riyadh Packers Movers | 15+ Years Relocation Excellence",
  description:
    "Learn about Riyadh Packers Movers, the capital's leading moving and logistics provider. Certified carpenters, closed Dyna trucks, 100% damage-free safety guarantee, and 24/7 service. Call 0530328860.",
  keywords: [
    "about riyadh movers packers",
    "best moving company riyadh",
    "reliable movers riyadh",
    "عن شركة نقل عفش بالرياض",
    "افضل شركة نقل اثاث بالرياض",
    "شركة نقل عفش مضمونة ومجربة",
  ],
  alternates: getLanguageAlternates("/about", "en"),
  ...buildSocialMeta({
    title: "About Riyadh Packers Movers | 15+ Years Relocation Excellence",
    description:
      "Certified carpenters, closed Dyna trucks, 100% damage-free safety guarantee, and 24/7 moving across Riyadh.",
    path: "/about",
    lang: "en",
    image: "/images/crew-team.jpg",
  }),
};

export default function AboutPage() {
  return <AboutPageContent />;
}
