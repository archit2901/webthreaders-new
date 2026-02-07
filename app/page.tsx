"use client";

import HeroSection from "@/components/home/HeroSection";
import ServicesOverview from "@/components/home/ServicesOverview";
import StatsSection from "@/components/home/StatsSection";
import FeaturedWork from "@/components/home/FeaturedWork";
import TechMarquee from "@/components/home/TechMarquee";
import Testimonials from "@/components/home/Testimonials";
import CTABanner from "@/components/home/CTABanner";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ServicesOverview />
      <StatsSection />
      <FeaturedWork />
      <TechMarquee />
      <Testimonials />
      <CTABanner />
    </>
  );
}
