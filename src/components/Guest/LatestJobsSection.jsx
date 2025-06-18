import React from "react";
import JobCard from "../../components/Guest/JobCard";
export default function LatestJobsSection() {
  const jobDataSample = {
    company: "Samsung",
    title: "Cloud Engineer",
    location: "Mumbai",
    level: "Intermediate Level",
    description: `Lorem ipsum dolor sit amet, consectetur adipiscin. Cras vitae rutrum erat. Aenean porta ante ut augue tristique, ut imperdiet lectus porttitor. Mauris vel aliquam erat. Vivamus eget urna et ante rhoncus hendrerit eget eget elit.`,
  };
  const jobs = Array(6).fill(jobDataSample);

  return (
    <div>
      <section className="latest-jobs" aria-labelledby="latest-jobs-title">
        <h2 id="latest-jobs-title" className="section-title">
          Latest jobs
        </h2>
        <p className="section-subtitle">
          Get your desired job from top companies
        </p>
        <div className="jobs-grid">
          {jobs.map((job, idx) => (
            <JobCard key={idx} {...job} />
          ))}
        </div>
      </section>
    </div>
  );
}
