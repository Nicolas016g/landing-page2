"use client";

import { BackToTop } from "./extras/BackToTop";
import { FloatingChat } from "./extras/FloatingChat";
import { ReadingProgress } from "./extras/ReadingProgress";
import { SalesNotifications } from "./extras/SalesNotifications";
import { Footer } from "./layout/Footer";
import { Navbar } from "./layout/Navbar";
import { AIDemo } from "./sections/AIDemo";
import { Benefits } from "./sections/Benefits";
import { Comparison } from "./sections/Comparison";
import { Dashboard } from "./sections/Dashboard";
import { FAQ } from "./sections/FAQ";
import { FinalCTA } from "./sections/FinalCTA";
import { Hero } from "./sections/Hero";
import { LogoSlider } from "./sections/LogoSlider";
import { Pricing } from "./sections/Pricing";
import { Testimonials } from "./sections/Testimonials";
import { WhyChooseUs } from "./sections/WhyChooseUs";
import { CustomCursor } from "./ui/CustomCursor";
import { LoadingScreen } from "./ui/LoadingScreen";
import { ParticleBackground } from "./ui/ParticleBackground";

export function ClientShell() {
  return (
    <>
      <LoadingScreen />
      <ReadingProgress />
      <CustomCursor />
      <ParticleBackground />

      <Navbar />

      <main>
        <Hero />
        <LogoSlider />
        <Benefits />
        <AIDemo />
        <WhyChooseUs />
        <Dashboard />
        <Comparison />
        <Testimonials />
        <Pricing />
        <FAQ />
        <FinalCTA />
      </main>

      <Footer />

      <FloatingChat />
      <BackToTop />
      <SalesNotifications />
    </>
  );
}
