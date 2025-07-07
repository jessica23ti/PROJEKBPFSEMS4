import React from "react";

export default function JobCard({
  id,
  company,
  title,
  location,
  level,
  description,
  onClick, // Terima fungsi onClick dari parent
}) {
  return (
    <div>
      <article
        className="py-5 px-5 bg-gradient-to-r from-white/40 to-gray-300/20 backdrop-blur-lg rounded-lg border border-white/20 shadow-lg my-1"
        role="article"
        tabIndex="0"
        aria-label={`Job opening: ${title} at ${company}`}
      >
        <div className="job-card__header">
          <span className="material-icons company-icon" aria-hidden="true">
            business
          </span>
        </div>
        <h3 className="job-title">{title}</h3>
        {/* <div className="job-company">{company}</div> */}
        <div className="flex items-center gap-3 py-2">
          <div className="bg-blue-600/50 text-xl text-white px-3 py-0.5 rounded-md text-sm">
            {location}
          </div>
          <div className="bg-amber-300/60 text-xl text-white px-3 py-0.5 rounded-md text-sm" aria-label="Experience level">
            {level}
          </div>
        </div>

        <p className="text-xs text-gray-700 py-1.5">{description}</p>

        <div className="job-card__actions">
          <button onClick={onClick} className="text-xs bg-blue-600 text-white border border-blue-600 px-1.5 h-8 rounded-md hover:bg-blue-50/40 hover:text-blue-600 transition">
            Apply Now
          </button>
          <button onClick={onClick} className="text-xs bg-blue-100/70 text-gray-700 border border-blue-600/50 px-1.5 h-8 rounded-md hover:bg-blue-50/40  transition">
            Learn More
          </button>
        </div>
      </article>
    </div>
  );
}
