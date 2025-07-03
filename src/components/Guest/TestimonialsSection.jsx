import React from "react";
import TestimonialCard from "./TestimonialCard";

export default function TestimonialsSection() {
  const testimonialSample = {
    imageAlt: "Profile image of Windya A, 24 years old Cloud Engineer",
    name: "Windya A., 24 y.o",
    role: "Cloud Engineer",
    text: `Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed maximus eu erat id dignissim. Cras vitae rutrum erat. Aenean porta ante id augue tristique, at imperdiet lectus porttitor. Mauris vel aliquam orci. Vivamus eget urna et ante rhoncus hendrerit eget tellus. Quisque sed interdum urna. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos.`,
  };

  const testimonials = Array(3).fill(testimonialSample);

  return (
    <section className="py-16 bg-gray-50" aria-labelledby="testimonials-title">
      <div className="max-w-7xl mx-auto px-4">
        <h2
          id="testimonials-title"
          className="text-2xl md:text-3xl font-bold text-center mb-2"
        >
          4 million talents have found jobs through Joblinker
        </h2>
        <p className="text-gray-600 text-center mb-10 text-base md:text-lg">
          Learn their job–hunting tips on Joblinker – if they can do it, so can
          you!
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((item, idx) => (
            <TestimonialCard key={idx} {...item} />
          ))}
        </div>
      </div>
    </section>
  );
}
