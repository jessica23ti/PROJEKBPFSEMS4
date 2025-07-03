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
        className="job-card"
        role="article"
        tabIndex="0"
        aria-label={`Job opening: ${title} at ${company}`}
      >
        <div className="job-card__header">
          <span className="material-icons company-icon" aria-hidden="true">
            business
          </span>
          <h3 className="job-title">{title}</h3>
        </div>
        <div className="job-company">{company}</div>
        <div className="job-location">{location}</div>
        <div className="job-level" aria-label="Experience level">
          {level}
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
