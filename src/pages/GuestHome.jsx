import React from "react";
import HeroSection from "../components/Guest/HeroSection";
import LatestJobsSection from "../components/Guest/LatestJobsSection";
import TestimonialsSection from "../components/Guest/TestimonialsSection";
import JobListing from "../components/Guest/JobListing";
export default function GuestHome() {
  return (
    <>
      <div>
        <main>
          <HeroSection />
          <JobListing />
          <LatestJobsSection />
          <TestimonialsSection />
        </main>
      </div>
    </>
  );
}
