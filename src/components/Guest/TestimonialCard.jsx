import React from "react";

export default function TestimonialCard({ text, name, role, imageAlt, imageUrl }) {
  return (
    <div className="bg-white shadow-md rounded-xl p-6 text-center flex flex-col items-center transform transition-transform duration-300 ease-in-out hover:-translate-y-2 hover:shadow-xl">
      <div className="w-24 h-24 rounded-full overflow-hidden mb-4">
        <img
          src={imageUrl}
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
