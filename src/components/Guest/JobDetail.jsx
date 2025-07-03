import React from "react";
import JobCard from "./JobCard";

export default function JobDetail() {
  // Dummy data job
  const job = {
    title: "Cloud Engineer",
    company: "Google",
    location: "Hyderabad",
    level: "Intermediate Level",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed maximus eu erat id dignissim. Cras vitae rutrum erat. Aenean porta ante id augue tristique, at imperdiet lectus porttitor. Mauris vel aliquam orci. Vivamus eget urna et ante rhoncus hendrerit eget eget tellus. Quisque sed interdum urna. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos.",
  };

  const responsibilities = [
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    "Sed maximus eu erat id dignissim.",
    "Cras vitae rutrum erat.",
    "Aenean porta ante id augue tristique, at imperdiet lectus porttitor.",
    "Mauris vel aliquam orci. Vivamus eget urna et ante rhoncus hendrerit eget eget tellus.",
  ];

  const skills = [
    "Lorem ipsum dolor sit amet.",
    "Sed maximus eu erat id dignissim.",
    "Cras vitae rutrum erat.",
    "Aenean porta ante id augue tristique.",
    "Mauris vel aliquam orci.",
  ];

  return (
    <div className="container 2xl:px-20 px-4 mx-auto py-12">
      {/* Banner */}
      <div className="bg-[#e2e8ff] rounded-xl p-8 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 mb-12">
        <div className="flex items-center gap-4">
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg"
            alt="Google"
            className="w-16 h-16"
          />
          <div>
            <h1 className="text-2xl font-bold">{job.title}</h1>
            <div className="flex flex-wrap gap-4 text-sm text-gray-700 mt-2">
              <span> {job.company}</span>
              <span> {job.location}</span>
              <span> {job.level}</span>
              <span> CTC : 102K</span>
            </div>
          </div>
        </div>
        <div className="flex flex-col items-start lg:items-end gap-2">
          <button className="bg-blue-600 text-white px-4 py-2 rounded">Apply Now</button>
          <span className="text-sm text-gray-600">Posted 6 months ago</span>
        </div>
      </div>

      {/* Konten utama */}
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Kiri: Detail Pekerjaan */}
        <main className="w-full lg:w-3/4">
          <section className="mb-8">
            <h2 className="text-xl font-semibold mb-3">Job description</h2>
            <p className="text-gray-700 leading-relaxed">{job.description}</p>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-semibold mb-3">Key Responsibilities</h2>
            <ul className="list-decimal list-inside text-gray-700 space-y-1">
              {responsibilities.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">Skills Required</h2>
            <ul className="list-decimal list-inside text-gray-700 space-y-1">
              {skills.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </section>
        </main>

        {/* Kanan: Rekomendasi Job */}
        <aside className="w-full lg:w-1/4 flex flex-col gap-6">
          <JobCard
            title="Cloud Engineer"
            company="Samsung"
            location="Mumbai"
            level="Intermediate Level"
            description="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed maximus eu erat id dignissim."
          />
          <JobCard
            title="Cloud Engineer"
            company="Samsung"
            location="Mumbai"
            level="Intermediate Level"
            description="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed maximus eu erat id dignissim."
          />
        </aside>
      </div>
    </div>
  );
}
