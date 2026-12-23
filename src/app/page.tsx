import React from "react";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import DoubleTicker from "@/components/DoubleTicker";
import OurServices from "@/components/OurServices";
import FeatureOne from "@/components/FeatureOne";
import FeatureTwo from "@/components/FeatureTwo";
import BodyTransform from "@/components/BodyTransform";
import ExpertTrainers from "@/components/ExpertTrainers";
import AllBranches from "@/components/AllBranches";
import Testimonials from "@/components/Testimonials";
import PricingSection from "@/components/PricingSection";
import LatestBlogs from "@/components/LatestBlogs";
import FaqSection from "@/components/FaqSection";
import SignupSection from "@/components/SignupSection";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-black text-[#efefef]">
      <Header />
      <main>
        <HeroSection />
        <DoubleTicker />
        <OurServices />
        <FeatureOne />
        <FeatureTwo />
        <BodyTransform />
        <ExpertTrainers />
        <AllBranches />
        <Testimonials />
        <PricingSection />
        <LatestBlogs />
        <FaqSection />
        <SignupSection />
      </main>
      <Footer />
    </div>
  );
}
