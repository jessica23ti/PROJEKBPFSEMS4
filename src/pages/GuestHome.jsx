import React from "react";
import HeroSection from "../components/Guest/HeroSection";
import LatestJobsSection from "../components/Guest/LatestJobsSection";
import TestimonialsSection from "../components/Guest/TestimonialsSection";
export default function GuestHome() {
  return (
    <>
      <div>
        <main>
          <HeroSection />
          <LatestJobsSection />
          <TestimonialsSection />
        </main>
      </div>
    </>
  );
}
