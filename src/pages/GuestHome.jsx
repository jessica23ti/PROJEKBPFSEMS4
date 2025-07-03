import React from "react";
import HeroSection from "../components/Guest/HeroSection";
import TestimonialsSection from "../components/Guest/TestimonialsSection";
import JobListing from "../components/Guest/JobListing";
import Footer from "../components/Guest/Footer";

export default function GuestHome() {
  return (
    <>
      <div>
        <main>
          <HeroSection />
          <JobListing />
          <TestimonialsSection />
          <Footer />
        </main>
      </div>
    </>
  );
}
