import React from "react";
import { Hero } from "@/components/Hero";
import { MarqueeBanner } from "@/components/MarqueeBanner";
import { TrustSection } from "@/components/TrustSection";
import { Services } from "@/components/Services";
import { HouseShiftingSpotlight } from "@/components/HouseShiftingSpotlight";
import { PackingVideosSection } from "@/components/PackingVideosSection";
import { ArabicHomepageSeoBlock } from "@/components/ArabicHomepageSeoBlock";
import { FleetSection } from "@/components/FleetSection";
import { RiyadhDistricts } from "@/components/RiyadhDistricts";
import { ProcessSection } from "@/components/ProcessSection";
import { Testimonials } from "@/components/Testimonials";
import { FaqSection } from "@/components/FaqSection";
import { ContactSection } from "@/components/ContactSection";
import { HomeStructuredData } from "@/components/StructuredData";
import { getPublishedDistrictNavLinks } from "@/data/districtsData";

export const HomePageView: React.FC = () => {
  return (
    <>
      <HomeStructuredData />
      <Hero />
      <MarqueeBanner />
      <TrustSection />
      <Services />
      <HouseShiftingSpotlight />
      <PackingVideosSection />
      <ArabicHomepageSeoBlock />
      <FleetSection />
      <RiyadhDistricts publishedDistricts={getPublishedDistrictNavLinks()} />
      <ProcessSection />
      <Testimonials />
      <FaqSection />
      <ContactSection />
    </>
  );
};
