"use client";

import React, { useState } from "react";
import { Header } from "@/components/Header";
import { MobileDrawer } from "@/components/MobileDrawer";
import { Hero } from "@/components/Hero";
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
        {/* 1. Hero with stats & quick phone/whatsapp actions */}
        <Hero />

        {/* 2. Core Moving & Packing Services */}
        <Services />

        {/* 3. Moving Fleet & Dyna Truck Specifications */}
        <FleetSection />

        {/* 4. Riyadh Local District Coverage (SEO Powerhouse) */}
        <RiyadhDistricts />

        {/* 5. Interactive Pricing Estimator & WhatsApp Forwarder */}
        <PricingCalculator />

        {/* 6. Systematic 4-Stage Protocol */}
        <ProcessSection />

        {/* 7. Authentic Riyadh Customer Testimonials */}
        <Testimonials />

        {/* 8. Comprehensive FAQ Accordion */}
        <FaqSection />

        {/* 9. Direct Contact & Booking Section */}
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Mobile Sticky Quick Action Bar (Call & WhatsApp) */}
      <MobileBottomBar />
    </div>
  );
}
