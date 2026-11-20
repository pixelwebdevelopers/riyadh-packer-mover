"use client";

import React, { useState } from "react";
import { Header } from "@/components/Header";
import { MobileDrawer } from "@/components/MobileDrawer";
import { Hero } from "@/components/Hero";
import { TrustSection } from "@/components/TrustSection";
import { Services } from "@/components/Services";
import { FleetSection } from "@/components/FleetSection";
import { RiyadhDistricts } from "@/components/RiyadhDistricts";
import { PricingCalculator } from "@/components/PricingCalculator";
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
        {/* 1. Hero with Real Photography & Instant CTAs */}
        <Hero />

        {/* 2. Trust, Guarantees & Real Moving Crew */}
        <TrustSection />

        {/* 3. Core Moving & Packing Services (Real Photos) */}
        <Services />

        {/* 4. Moving Fleet & Dyna Truck Specifications (Real Photos) */}
        <FleetSection />

        {/* 5. Riyadh Local District Coverage with Skyline (SEO Signal) */}
        <RiyadhDistricts />

        {/* 6. Interactive Pricing Estimator & WhatsApp Forwarder */}
        <PricingCalculator />

        {/* 7. Systematic 4-Stage Protocol */}
        <ProcessSection />

        {/* 8. Authentic Riyadh Customer Testimonials */}
        <Testimonials />

        {/* 9. Comprehensive FAQ Accordion */}
        <FaqSection />

        {/* 10. Direct Contact & Booking Section */}
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Mobile Sticky Quick Action Bar (Call & WhatsApp) */}
      <MobileBottomBar />
    </div>
  );
}
