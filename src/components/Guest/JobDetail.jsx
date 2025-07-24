import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { jobsData } from "../../assets/assets";
import JobCard from "./JobCard";
import { fetchByUserField } from "../../../model/userModel";

export default function JobDetail() {
  const [jobsData, setJobsData] = useState([]);
  const [loading, setLoading] = useState([]);
  const { id } = useParams();
  const navigate = useNavigate();
  const fetchJobs = async () => {
    setLoading(true);
    const data = await fetchByUserField("id", "OfferJobs_by_Perusahaan", id);
    console.log("Data dari Supabase:", data); // <--- CEK HASILNYA

    setJobsData(data);
    setLoading(false);
    if (!data) {
      return (
        <div className="mt-10 font-semibold text-red-600 text-xl text-center">
          Job not found
        </div>
      );
    }
  };

  return (
    <div className="mx-auto px-4 2xl:px-20 py-12 container">
      <div className="flex lg:flex-row flex-col justify-between items-start lg:items-center gap-4 bg-[#e2e8ff] mb-12 p-8 rounded-xl">
        <div className="flex items-center gap-4">
          {jobsData.length === 0 ? (
            <p className="text-gray-500 italic">
              Belum ada Penghargaan yang ditambahkan.
            </p>
          ) : (
            <></>
          )}
          {/* <img
            src={job.companyId?.image || ""}
            alt={job.companyId?.name || ""}
            className="w-16 h-16 object-contain"
          /> */}
          <div>
            {/* <h1 className="font-bold text-2xl">{job.title}</h1> */}
            {/* <div className="flex flex-wrap gap-4 mt-2 text-gray-700 text-sm">
              <span>{job.companyId?.name}</span>
              <span>{job.location}</span>
              <span>{job.level}</span>
              <span>CTC : 102K</span>
            </div> */}
          </div>
        </div>
        <div className="flex flex-col items-start lg:items-end gap-2">
          <button className="bg-blue-600 px-4 py-2 rounded text-white">
            Apply Now
          </button>
          <span className="text-gray-600 text-sm">Posted 1 day ago</span>
        </div>
      </div>

      {/* Detail Konten */}
      <div className="flex lg:flex-row flex-col gap-8">
        <main className="w-full lg:w-3/4">
          {/* <section className="mb-8">
            <h2 className="mb-3 font-semibold text-xl">Job description</h2>
            <div
              className="text-gray-700 leading-relaxed"
              dangerouslySetInnerHTML={{ __html: job.description }}
            />
          </section> */}

          {/* <section className="mb-8">
            <h2 className="mb-3 font-semibold text-xl">Key Responsibilities</h2>
            <ul className="space-y-1 text-gray-700 list-decimal list-inside">
              {job.responsibilities?.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </section> */}

          {/* <section>
            <h2 className="mb-3 font-semibold text-xl">Skills Required</h2>
            <ul className="space-y-1 text-gray-700 list-disc list-inside">
              {job.skills?.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </section> */}
        </main>

        {/* <aside className="flex flex-col gap-6 w-full lg:w-1/4">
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
                description={
                  j.description.replace(/<[^>]+>/g, "").slice(0, 100) + "..."
                }
                logo={j.companyId.image}
                onClick={() => navigate(`/job/${j._id}`)}
              />
            ))}
        </aside> */}
      </div>
    </div>
  );
}
