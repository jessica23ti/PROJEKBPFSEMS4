import React from "react";
import TestimonialCard from "./TestimonialCard";

export default function TestimonialsSection() {
  const testimonials = [
    {
      imageAlt: "Profile image of Windya A, 24 years old Cloud Engineer",
      name: "Windya A., 24 y.o",
      role: "Cloud Engineer",
      text: `Joblinker completely transformed my job search experience. After graduating, I was overwhelmed by the number of platforms and job listings out there. But Joblinker stood out with its clean interface, smart filters, and personalized recommendations. Within just 10 days, I landed an interview and eventually secured a Cloud Engineer role at a company I truly admire. I appreciated how the platform guided me through every step — from resume tips to follow-up emails. If you're looking for a platform that genuinely helps, Joblinker is the way to go.`,
      imageUrl: "https://randomuser.me/api/portraits/women/44.jpg",
    },
    {
      imageAlt: "Profile image of Kevin M, 28 years old Frontend Developer",
      name: "Kevin M., 28 y.o",
      role: "Frontend Developer",
      text: `What sets Joblinker apart from other job platforms is the user-friendly design and the relevance of job recommendations. As someone who works in tech, I value efficient platforms — and Joblinker delivered. I received notifications tailored to my preferences, which saved me hours of manual search every day. It wasn’t just about applying to jobs; it felt like having a career assistant. I found a position as a Frontend Developer at a fast-growing startup, and the whole process — from applying to onboarding — was seamless. Highly recommended!`,
      imageUrl: "https://randomuser.me/api/portraits/men/32.jpg",
    },
    {
      imageAlt: "Profile image of Siti R, 22 years old UI Designer",
      name: "Siti R., 22 y.o",
      role: "UI Designer",
      text: `As a recent graduate, I was anxious about finding my first full-time job in design. Many platforms felt intimidating or overly complicated, but Joblinker was a breath of fresh air. The platform didn’t just offer listings — it offered guidance. From portfolio tips to advice on how to answer tricky interview questions, Joblinker made me feel prepared and empowered. After applying to just five roles, I landed a UI Designer position at a company whose mission aligns with my values. I still visit Joblinker to read career blogs and keep up with industry trends.`,
      imageUrl: "https://randomuser.me/api/portraits/women/68.jpg",
    },
  ];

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
          Learn their job–hunting tips on Joblinker – if they can do it, so can you!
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
