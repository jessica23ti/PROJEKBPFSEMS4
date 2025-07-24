import React, { useContext, useState, useEffect } from "react";
import { AppContext } from "../../context/AppContext";
import { JobCategories, JobLocations } from "../../assets/assets";
import cross_icon from "../../assets/cross_icon.svg";
import JobCard from "./JobCard";
import { useNavigate } from "react-router-dom";
import { fetchDataFromSupabases } from "../../../model/userModel";

export default function JobListing() {
  const { isSearched, searchFilter, setSearchFilter } = useContext(AppContext);
  const navigate = useNavigate();

  const [currentPage, setCurrentPage] = useState(1);
  const jobsPerPage = 6;

  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedLocations, setSelectedLocations] = useState([]);
  const [jobsData, setJobsData] = useState([]);
  const [loading, setLoading] = useState(true);

  // Ambil data dari Supabase
  const fetchJobs = async () => {
    setLoading(true);
    const data = await fetchDataFromSupabases(
      "OfferJobs_by_Perusahaan",
      `id, Nama_Posisi, Lokasi, Level_Posisi, Job_description, Key_Responsibilities, Skills_Required`
    );
    console.log("Data dari Supabase:", data); // <--- CEK HASILNYA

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

    console.log("Formatted jobs:", formattedJobs); // <--- CEK HASILNYA

    setJobsData(formattedJobs);
    setLoading(false);
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  // Filter data di front-end
  const filteredJobs = jobsData.filter((job) => {
    const titleMatch = job.title
      ?.toLowerCase()
      .includes(searchFilter.title.toLowerCase());
    const locationMatch = job.location
      ?.toLowerCase()
      .includes(searchFilter.location.toLowerCase());
    const categoryMatch =
      selectedCategories.length === 0 ||
      selectedCategories.includes(job.category);
    const locationCheckboxMatch =
      selectedLocations.length === 0 ||
      selectedLocations.includes(job.location);

    return (
      (!searchFilter.title || titleMatch) &&
      (!searchFilter.location || locationMatch) &&
      categoryMatch &&
      locationCheckboxMatch
    );
  });

  // Pagination
  const totalPages = Math.ceil(filteredJobs.length / jobsPerPage);
  const indexOfLastJob = currentPage * jobsPerPage;
  const indexOfFirstJob = indexOfLastJob - jobsPerPage;
  const currentJobs = filteredJobs.slice(indexOfFirstJob, indexOfLastJob);

  const handlePageChange = (pageNumber) => {
    if (pageNumber >= 1 && pageNumber <= totalPages) {
      setCurrentPage(pageNumber);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleCategoryChange = (category) => {
    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category]
    );
    setCurrentPage(1);
  };

  const handleLocationChange = (location) => {
    setSelectedLocations((prev) =>
      prev.includes(location)
        ? prev.filter((l) => l !== location)
        : [...prev, location]
    );
    setCurrentPage(1);
  };

  const handleCardClick = (id) => {
    navigate(`/job/${id}`);
  };

  return (
    <div
      className="mx-auto px-18 2xl:px-20 py-10 w-full"
      style={{
        background: `linear-gradient(to top,
          rgba(190, 172, 249, 0.5) 25%,
          rgba(158, 141, 252, 0.63) 37%,
          rgba(126, 111, 255, 0.75) 49%,
          rgba(110, 119, 243, 0.88) 63%,
          rgba(94, 114, 245, 0.94) 75%,
          rgba(41, 84, 231, 1) 100%)`,
      }}
    >
      <div className="flex lg:flex-row flex-col gap-8">
        {/* Sidebar */}
        <aside className="bg-gradient-to-r from-white/40 to-gray-300/20 shadow-lg backdrop-blur-lg p-6 border border-white/20 rounded-lg w-full lg:w-1/4 h-fit">
          <h4 className="pb-4 font-medium text-white text-lg">
            Search by Categories
          </h4>
          <ul className="space-y-4 text-white">
            {JobCategories.map((category, index) => (
              <li key={index} className="flex items-center gap-3">
                <input
                  className="border border-gray-300 rounded-sm scale-125"
                  type="checkbox"
                  checked={selectedCategories.includes(category)}
                  onChange={() => handleCategoryChange(category)}
                />
                {category}
              </li>
            ))}
          </ul>

          <h4 className="mt-6 py-4 font-medium text-white text-lg">
            Search by Location
          </h4>
          <ul className="space-y-4 text-white">
            {JobLocations.map((location, index) => (
              <li key={index} className="flex items-center gap-3">
                <input
                  className="border border-gray-300 rounded-sm scale-125"
                  type="checkbox"
                  checked={selectedLocations.includes(location)}
                  onChange={() => handleLocationChange(location)}
                />
                {location}
              </li>
            ))}
          </ul>
        </aside>

        {/* Main Content */}
        <main className="w-full lg:w-3/4">
          {isSearched && (searchFilter.title || searchFilter.location) && (
            <>
              <h3 className="mb-4 font-medium text-white text-lg">
                Current Search
              </h3>
              <div className="flex flex-wrap gap-3 mb-6 text-white">
                {searchFilter.title && (
                  <span className="inline-flex items-center gap-2.5 bg-blue-50 px-4 py-1.5 border border-blue-200 rounded">
                    {searchFilter.title}
                    <img
                      onClick={() =>
                        setSearchFilter((prev) => ({ ...prev, title: "" }))
                      }
                      className="w-4 h-4 cursor-pointer"
                      src={cross_icon}
                      alt="Remove title filter"
                    />
                  </span>
                )}
                {searchFilter.location && (
                  <span className="inline-flex items-center gap-2.5 bg-red-50 px-4 py-1.5 border border-red-200 rounded">
                    {searchFilter.location}
                    <img
                      onClick={() =>
                        setSearchFilter((prev) => ({ ...prev, location: "" }))
                      }
                      className="w-4 h-4 cursor-pointer"
                      src={cross_icon}
                      alt="Remove location filter"
                    />
                  </span>
                )}
              </div>
            </>
          )}

          <section>
            <h2 className="mb-2 font-semibold text-white text-2xl">
              Latest jobs
            </h2>
            <p className="mb-6 text-white">
              Get your desired job from top companies
            </p>

            {loading ? (
              <p className="text-white">Loading jobs...</p>
            ) : currentJobs.length === 0 ? (
              <p className="text-white">No jobs found.</p>
            ) : (
              <div className="items-stretch gap-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
                {currentJobs.map((job) => (
                  <JobCard
                    key={job.id}
                    {...job}
                    onClick={() => handleCardClick(job.id)}
                  />
                ))}
              </div>
            )}

            {totalPages > 1 && !loading && (
              <div className="flex justify-center space-x-2 mt-10">
                <button
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                  className={`w-10 h-10 flex items-center justify-center rounded-full border transition duration-300 ${
                    currentPage === 1
                      ? "bg-gray-300 text-gray-600 cursor-not-allowed"
                      : "bg-white hover:bg-blue-100 text-blue-600 border-blue-500"
                  }`}
                >
                  &#8592;
                </button>

                {[...Array(totalPages)].map((_, i) => (
                  <button
                    key={i}
                    onClick={() => handlePageChange(i + 1)}
                    className={`w-10 h-10 rounded-full font-semibold transition duration-300 ${
                      currentPage === i + 1
                        ? "bg-blue-600 text-white"
                        : "bg-white text-blue-600 hover:bg-blue-100 border border-blue-500"
                    }`}
                  >
                    {i + 1}
                  </button>
                ))}

                <button
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className={`w-10 h-10 flex items-center justify-center rounded-full border transition duration-300 ${
                    currentPage === totalPages
                      ? "bg-gray-300 text-gray-600 cursor-not-allowed"
                      : "bg-white hover:bg-blue-100 text-blue-600 border-blue-500"
                  }`}
                >
                  &#8594;
                </button>
              </div>
            )}
          </section>
        </main>
      </div>
    </div>
  );
}
