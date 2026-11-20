"use client";

import React, { useState } from "react";
import { Header } from "@/components/Header";
import { MobileDrawer } from "@/components/MobileDrawer";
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
import { Footer } from "@/components/Footer";
import { MobileBottomBar } from "@/components/MobileBottomBar";

export default function HomePage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-surface-page" id="top">
      {/* Site Header */}
      <Header onOpenMobileMenu={() => setMobileMenuOpen(true)} />

      {/* Mobile Off-Canvas Drawer Menu */}
      <MobileDrawer
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
      />

      {/* Main Content Sections */}
      <main className="flex-1">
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
      </main>

      {/* Footer */}
      <Footer />

      {/* Mobile Sticky Quick Action Bar (Call & WhatsApp) */}
      <MobileBottomBar />
    </div>
  );
}
