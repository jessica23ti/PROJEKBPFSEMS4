import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  fetchByUserField,
  fetchDataFromSupabases,
} from "../../../model/userModel";
import JobCard from "./JobCard";
import { Link } from "react-router-dom";
export default function JobDetail() {
  const [job, setJob] = useState(null); // data tunggal
  const [loading, setLoading] = useState(true);
  const { id } = useParams();
  const navigate = useNavigate();
  const [jobsData, setJobsData] = useState([]); // Semua job

  const fetchJobs = async () => {
    setLoading(true);
    const data = await fetchByUserField("id", "OfferJobs_by_Perusahaan", id);
    console.log("Data dari field:", data);

    setJob(data); // ambil objek pertama (karena by id hanya 1)

    setLoading(false);
  };
  // Ambil semua job
  const fetchAllJobs = async () => {
    const data = await fetchDataFromSupabases(
      "OfferJobs_by_Perusahaan",
      `id, Nama_Posisi, Lokasi, Level_Posisi, Job_description, Key_Responsibilities, Skills_Required`
    );

    console.log("Data dari Supabase ALL:", data);

    if (!data || data.length === 0) {
      setJobsData([]);
      return;
    }

    const formattedJobs = data.map((job) => ({
      id: job.id,
      title: job.Nama_Posisi,
      location: job.Lokasi,
      level: job.Level_Posisi,
      description: job.Job_description
        ? job.Job_description.replace(/<[^>]+>/g, "").slice(0, 100) + "..."
        : "No description",
      category: job.Nama_Posisi,
      logo: "../../../src/assets/company_icon.svg",
      company: "Perusahaan",
    }));

    setJobsData(formattedJobs);
    console.log("Formatted jobs:", formattedJobs); // Bukan jobsData
  };

  // useEffect untuk detail job
  useEffect(() => {
    let isSubscribed = true;

    const loadJobData = async () => {
      if (isSubscribed) await fetchJobs();
    };

    loadJobData();

    return () => {
      isSubscribed = false; // unsubscribe
    };
  }, [id]);

  // useEffect untuk semua job (hanya sekali load)
  useEffect(() => {
    let isSubscribed = true;

    const loadAllJobs = async () => {
      if (isSubscribed) await fetchAllJobs();
    };

    loadAllJobs();

    return () => {
      isSubscribed = false; // unsubscribe
    };
  }, []);
  if (loading) {
    return <div className="mt-10 text-gray-600 text-center">Loading...</div>;
  }

  if (!job) {
    return (
      <div className="mt-10 font-semibold text-red-600 text-xl text-center">
        Job not found
      </div>
    );
  }

  return (
    <div className="mx-auto px-4 2xl:px-20 py-12 container">
      <div className="flex lg:flex-row flex-col justify-between items-start lg:items-center gap-4 bg-[#e2e8ff] mb-12 p-8 rounded-xl">
        <div className="flex items-center gap-4">
          <img
            src="../../../src/assets/company_icon.svg"
            alt={job.companyId?.name || ""}
            className="w-16 h-16 object-contain"
          />
          <div>
            <h1 className="font-bold text-2xl">{job.Nama_Posisi}</h1>
            <div className="flex flex-wrap gap-4 mt-2 text-gray-700 text-sm">
              <span>{job.Lokasi}</span>
              <span>Tahun: {job.created_at}</span>
            </div>
          </div>
        </div>
        <Link to={`/ApplyJobs/${job.id}`}>
          <div className="flex flex-col items-start lg:items-end gap-2">
            <button className="bg-blue-600 px-4 py-2 rounded text-white">
              Apply Now
            </button>
            <span className="text-gray-600 text-sm">Posted recently</span>
          </div>
        </Link>
      </div>

      {/* Detail Konten */}
      <div className="flex lg:flex-row flex-col gap-8">
        <main className="w-full lg:w-3/4">
          <section className="mb-8">
            <h2 className="mb-3 font-semibold text-xl">Job Description</h2>
            <p className="text-gray-700 leading-relaxed">
              {job.Job_description || "Tidak ada deskripsi."}
            </p>
          </section>
          <section className="mb-8">
            <h2 className="mb-3 font-semibold text-xl">Key Responsibilities</h2>
            <p className="text-gray-700 leading-relaxed">
              {job.Key_Responsibilities || "Tidak ada deskripsi."}
            </p>
          </section>
          <section className="mb-8">
            <h2 className="mb-3 font-semibold text-xl">Skills Required</h2>
            <p className="text-gray-700 leading-relaxed">
              {job.Skills_Required || "Tidak ada deskripsi."}
            </p>
          </section>
        </main>
      </div>

      {/* Aside - Job Lain */}
      <aside className="flex flex-row gap-6 w-full lg:w-1/4">
        {jobsData
          .filter((j) => j.id !== job.id) // Filter job saat ini
          .slice(0, 2) // Ambil 2 job lainnya
          .map((j) => (
            <>
              {" "}
              <JobCard
                key={j.id}
                id={j.id}
                company={j.company}
                title={j.title}
                location={j.location}
                level={j.level}
                description={
                  j.description?.replace(/<[^>]+>/g, "").slice(0, 100) + "..."
                }
                logo={j.logo}
                onClick={() => navigate(`/job/${j.id}`)}
              />{" "}
            </>
          ))}
      </aside>
    </div>
  );
}
