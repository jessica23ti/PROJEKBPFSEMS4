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
        className="py-5 px-5 bg-gradient-to-r from-white/30 to-gray-300/20 backdrop-blur-lg rounded-lg border border-white/20 shadow-lg"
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
        <div className="flex items-center gap-3">
          <div className="bg-blue-600/50 text-xl text-white px-3 py-0.5 rounded-md text-sm">
            {location}
          </div>
          <div className="job-level" aria-label="Experience level">
            {level}
          </div>
        </div>

        <p className="job-description">{description}</p>

        <div className="job-card__actions">
          <button onClick={onClick} className="btn-apply">
            Apply Now
          </button>
          <button onClick={onClick} className="btn-learn-more">
            Learn More
          </button>
        </div>
      </article>
    </div>
  );
}
