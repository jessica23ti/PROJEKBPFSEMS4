import React from "react";

export default function TestimonialCard({ text, name, role, imageAlt }) {
  return (
    <div>
      <section
        className="testimonial-card"
        tabIndex="0"
        aria-label={`Testimonial from ${name}`}
      >
        <div className="testimonial-image">
          <img
            src="https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/c1e4f866-b3e8-4057-8c5c-994c480ba242.png"
            alt={imageAlt}
            loading="lazy"
          />
        </div>
        <p className="testimonial-text">{text}</p>
        <footer className="testimonial-footer">
          <strong>{name}</strong>
          <span className="testimonial-role">{role}</span>
        </footer>
      </section>
    </div>
  );
}
