import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { jobsData } from "../../assets/assets";
import JobCard from "./JobCard";

export default function JobDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  // GANTI PARSEINT dengan perbandingan string
  const job = jobsData.find((job) => job._id === id);

  if (!job) {
    return (
      <div className="text-center text-red-600 mt-10 text-xl font-semibold">
        Job not found
      </div>
    );
  }

  return (
    <div className="container 2xl:px-20 px-4 mx-auto py-12">
      <div className="bg-[#e2e8ff] rounded-xl p-8 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 mb-12">
        <div className="flex items-center gap-4">
          <img
            src={job.companyId?.image || ""}
            alt={job.companyId?.name || ""}
            className="w-16 h-16 object-contain"
          />
          <div>
            <h1 className="text-2xl font-bold">{job.title}</h1>
            <div className="flex flex-wrap gap-4 text-sm text-gray-700 mt-2">
              <span>{job.companyId?.name}</span>
              <span>{job.location}</span>
              <span>{job.level}</span>
              <span>CTC : 102K</span>
            </div>
          </div>
        </div>
        <div className="flex flex-col items-start lg:items-end gap-2">
          <button className="bg-blue-600 text-white px-4 py-2 rounded">
            Apply Now
          </button>
          <span className="text-sm text-gray-600">Posted 1 day ago</span>
        </div>
      </div>

      {/* Detail Konten */}
      <div className="flex flex-col lg:flex-row gap-8">
        <main className="w-full lg:w-3/4">
          <section className="mb-8">
            <h2 className="text-xl font-semibold mb-3">Job description</h2>
            <div
              className="text-gray-700 leading-relaxed"
              dangerouslySetInnerHTML={{ __html: job.description }}
            />
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-semibold mb-3">Key Responsibilities</h2>
            <ul className="list-decimal list-inside text-gray-700 space-y-1">
              {job.responsibilities?.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">Skills Required</h2>
            <ul className="list-disc list-inside text-gray-700 space-y-1">
              {job.skills?.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </section>
        </main>

        <aside className="w-full lg:w-1/4 flex flex-col gap-6">
          {jobsData
            .filter((j) => j._id !== job._id)
            .slice(0, 2)
            .map((j) => (
              <JobCard
                key={j._id}
                id={j._id}
                company={j.companyId.name}
                title={j.title}
                location={j.location}
                level={j.level}
                description={j.description.replace(/<[^>]+>/g, '').slice(0, 100) + '...'}
                logo={j.companyId.image}
                onClick={() => navigate(`/job/${j._id}`)}
              />
            ))}
        </aside>
      </div>
    </div>
  );
}
