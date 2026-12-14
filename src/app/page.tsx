import { Metadata } from "next";
import { SITE_CONFIG, getLanguageAlternates } from "@/config/site";
import { Hero } from "@/components/Hero";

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
import { MarqueeBanner } from "@/components/MarqueeBanner";
import { TrustSection } from "@/components/TrustSection";
import { Services } from "@/components/Services";
import { HouseShiftingSpotlight } from "@/components/HouseShiftingSpotlight";
import { FleetSection } from "@/components/FleetSection";
import { RiyadhDistricts } from "@/components/RiyadhDistricts";
import { ProcessSection } from "@/components/ProcessSection";
import { Testimonials } from "@/components/Testimonials";
import { FaqSection } from "@/components/FaqSection";
import { ContactSection } from "@/components/ContactSection";
import { HomeStructuredData } from "@/components/StructuredData";
import { getPublishedDistrictNavLinks } from "@/data/districtsData";

export default function HomePage() {
  return (
    <>
      <HomeStructuredData />
      {/* 1. Hero with Mockup Curved Wave Split & Realistic Outdoor Truck Photography */}
      <Hero />

      {/* 2. Live Moving Ticker / Continuous Marquee */}
      <MarqueeBanner />

      {/* 3. Trust, Guarantees & Real Moving Crew */}
      <TrustSection />

      {/* 4. Core Moving & Packing Services (Real Photos) */}
      <Services />

      {/* 4b. House Shifting Riyadh High-Intent Spotlight */}
      <HouseShiftingSpotlight />

      {/* 5. Moving Fleet & Dyna Truck Specifications */}
      <FleetSection />

      {/* 6. Riyadh Local District Coverage with Skyline */}
      <RiyadhDistricts publishedDistricts={getPublishedDistrictNavLinks()} />

      {/* 7. Systematic 4-Stage Moving Protocol */}
      <ProcessSection />

      {/* 8. Authentic Riyadh Customer Testimonials */}
      <Testimonials />

      {/* 9. Comprehensive FAQ Accordion */}
      <FaqSection />

      {/* 10. Direct Contact & Instant WhatsApp Dispatch */}
      <ContactSection />
    </>
  );
}
