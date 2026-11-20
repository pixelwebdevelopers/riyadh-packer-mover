import { Hero } from "@/components/Hero";
import { MarqueeBanner } from "@/components/MarqueeBanner";
import { TrustSection } from "@/components/TrustSection";
import { Services } from "@/components/Services";
import { FleetSection } from "@/components/FleetSection";
import { RiyadhDistricts } from "@/components/RiyadhDistricts";
import { ProcessSection } from "@/components/ProcessSection";
import { Testimonials } from "@/components/Testimonials";
import { FaqSection } from "@/components/FaqSection";
import { ContactSection } from "@/components/ContactSection";

export default function HomePage() {
  return (
    <>
      {/* 1. Hero with Mockup Curved Wave Split & Realistic Outdoor Truck Photography */}
      <Hero />

      {/* 2. Live Moving Ticker / Continuous Marquee */}
      <MarqueeBanner />

      {/* 3. Trust, Guarantees & Real Moving Crew */}
      <TrustSection />

      {/* 4. Core Moving & Packing Services (Real Photos) */}
      <Services />

      {/* 5. Moving Fleet & Dyna Truck Specifications */}
      <FleetSection />

      {/* 6. Riyadh Local District Coverage with Skyline */}
      <RiyadhDistricts />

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
