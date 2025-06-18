import React from "react";
import TestimonialCard from "./TestimonialCard";

export default function TestimonialsSection() {
  const testimonialSample = {
    imageAlt: "Profile image of Windya A, 24 years old Cloud Engineer",
    name: "Windya A., 24 y.o",
    role: "Cloud Engineer",
    text: `Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed massa urna et est id dignissim. Cras vitae rutrum erat. Aenean porta ante ut augue tristique, ut imperdiet lectus porttitor.`,
  };
  const testimonials = Array(3).fill(testimonialSample);

  return (
    <div>
      <section className="testimonials" aria-labelledby="testimonials-title">
        <h2 id="testimonials-title" className="section-title centered">
          4 million talents have found jobs through Joblinker
        </h2>
        <p className="section-subtitle centered">
          Learn their job–hunting tips on Joblinker – if they can do it, so can
          you!
        </p>
        <div className="testimonials-grid">
          {testimonials.map((item, idx) => (
            <TestimonialCard key={idx} {...item} />
          ))}
        </div>
      </section>
    </div>
  );
}
