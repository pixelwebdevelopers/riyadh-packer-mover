import { Metadata } from "next";
import { SITE_CONFIG, getLanguageAlternates } from "@/config/site";
import { HomePageView } from "@/components/HomePage";

export const metadata: Metadata = {
  title: "Movers and Packers in Riyadh | #1 Moving Company (24/7)",
  description:
    "Trusted movers and packers in Riyadh for villa moving, apartment & office relocation. Master carpenters, closed Dyna trucks & 24/7 service. Call 0530328860.",
  keywords: [
    "movers and packers in riyadh",
    "movers in riyadh",
    "moving company in riyadh",
    "house shifting riyadh",
    "furniture moving riyadh",
    "villa moving riyadh",
    "apartment moving riyadh",
    "نقل عفش بالرياض",
  ],
  alternates: getLanguageAlternates("", "en"),
  openGraph: {
    title: "Riyadh Movers & Packers | 24/7 Moving & Packing in Riyadh",
    description:
      "24/7 furniture moving, safe packing, master carpenters & enclosed Dyna trucks across all Riyadh districts. Call +966 53 032 8860.",
    url: SITE_CONFIG.baseUrl,
    siteName: "Riyadh Movers & Packers",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/images/hero-movers.jpg",
        width: 1200,
        height: 630,
        alt: "Riyadh Packers Movers Moving Team & Truck",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Riyadh Movers & Packers | 24/7 Movers in Riyadh",
    description:
      "Stress-free moving with professional packers, carpenters and closed Dyna trucks in Riyadh.",
    images: ["/images/hero-movers.jpg"],
  },
};

export default function EnglishHomePage() {
  return <HomePageView />;
}
