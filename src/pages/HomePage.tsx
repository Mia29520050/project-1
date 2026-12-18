import React from "react";
import { HeroSection } from "../components/home/HeroSection";
import { LogoMarquee } from "../components/home/LogoMarquee";
import { AgentsSection } from "../components/home/AgentsSection";
import { RecordingMockup } from "../components/home/RecordingMockup";
import { FeaturesTrioSection } from "../components/home/FeaturesTrioSection";
import { SecurityBannerSection } from "../components/home/SecurityBannerSection";
import { UseCasesSection } from "../components/home/UseCasesSection";
import { ChecklistSection } from "../components/home/ChecklistSection";
import { BlogSection } from "../components/home/BlogSection";
import { EnterpriseShowcaseSection } from "../components/home/EnterpriseShowcaseSection";
import { TestimonialCarousel } from "../components/home/TestimonialCarousel";
import { BottomCtaSection } from "../components/home/BottomCtaSection";

export const HomePage: React.FC = () => {
  return (
    <main>
      <HeroSection />
      <LogoMarquee />
      <AgentsSection />
      <RecordingMockup />
      <FeaturesTrioSection />
      <SecurityBannerSection />
      <UseCasesSection />
      <ChecklistSection />
      <BlogSection />
      <EnterpriseShowcaseSection />
      <TestimonialCarousel />
      <BottomCtaSection />
    </main>
  );
};
