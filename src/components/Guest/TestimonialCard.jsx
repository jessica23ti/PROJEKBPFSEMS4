import React from "react";

export default function TestimonialCard({ text, name, role, imageAlt }) {
  return (
    <div className="bg-white shadow-md rounded-xl p-6 text-center flex flex-col items-center">
      <div className="w-24 h-24 rounded-full overflow-hidden mb-4">
        <img
          src="https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/c1e4f866-b3e8-4057-8c5c-994c480ba242.png"
          alt={imageAlt}
          loading="lazy"
          className="w-full h-full object-cover"
        />
      </div>
      <p className="text-sm text-gray-600 mb-4">{text}</p>
      <footer className="text-sm">
        <strong className="block text-gray-800 font-semibold">{name}</strong>
        <span className="text-gray-500">{role}</span>
      </footer>
    </div>
  );
}
