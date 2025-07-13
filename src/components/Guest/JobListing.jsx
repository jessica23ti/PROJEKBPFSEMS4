import React, { useContext, useState } from 'react';
import { AppContext } from '../../context/AppContext';
import { JobCategories, JobLocations, jobsData } from '../../assets/assets';
import cross_icon from '../../assets/cross_icon.svg';
import JobCard from './JobCard';
import { useNavigate } from 'react-router-dom';

export default function JobListing() {
  const { isSearched, searchFilter, setSearchFilter } = useContext(AppContext);
  const navigate = useNavigate();
  const [currentPage, setCurrentPage] = useState(1);
  const jobsPerPage = 6;

  // State baru untuk ceklis categories dan locations
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedLocations, setSelectedLocations] = useState([]);

  // Handle checkbox logic
  const handleCategoryChange = (category) => {
    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category]
    );
    setCurrentPage(1); // reset ke halaman 1 setelah filter
  };

  const handleLocationChange = (location) => {
    setSelectedLocations((prev) =>
      prev.includes(location)
        ? prev.filter((l) => l !== location)
        : [...prev, location]
    );
    setCurrentPage(1); // reset ke halaman 1 setelah filter
  };

  // Filter semua job berdasarkan search input dan checkbox
  const filteredJobs = jobsData
    .filter((job) => {
      const titleMatch = job.title.toLowerCase().includes(searchFilter.title.toLowerCase());
      const locationMatch = job.location.toLowerCase().includes(searchFilter.location.toLowerCase());

      const categoryMatch =
        selectedCategories.length === 0 || selectedCategories.includes(job.category);

      const locationCheckboxMatch =
        selectedLocations.length === 0 || selectedLocations.includes(job.location);

      return (
        (!searchFilter.title || titleMatch) &&
        (!searchFilter.location || locationMatch) &&
        categoryMatch &&
        locationCheckboxMatch
      );
    })
    .map((job) => ({
      id: job._id,
      title: job.title,
      company: job.companyId.name,
      location: job.location,
      level: job.level,
      description: job.description.replace(/<[^>]+>/g, '').slice(0, 100) + '...',
      logo: job.companyId.image,
    }));

  const totalPages = Math.ceil(filteredJobs.length / jobsPerPage);
  const indexOfLastJob = currentPage * jobsPerPage;
  const indexOfFirstJob = indexOfLastJob - jobsPerPage;
  const currentJobs = filteredJobs.slice(indexOfFirstJob, indexOfLastJob);

  const handlePageChange = (pageNumber) => {
    if (pageNumber >= 1 && pageNumber <= totalPages) {
      setCurrentPage(pageNumber);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleCardClick = (id) => {
    navigate(`/job/${id}`);
  };

  return (
    <div
      className="w-full px-18 2xl:px-20 py-10 mx-auto"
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
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar */}
        <aside className="w-full lg:w-1/4 bg-gradient-to-r from-white/40 to-gray-300/20 backdrop-blur-lg border border-white/20 shadow-lg p-6 h-fit rounded-lg">
          <h4 className="font-medium text-lg pb-4 text-white">Search by Categories</h4>
          <ul className="space-y-4 text-white">
            {JobCategories.map((category, index) => (
              <li key={index} className="flex gap-3 items-center">
                <input
                  className="scale-125 border border-gray-300 rounded-sm"
                  type="checkbox"
                  checked={selectedCategories.includes(category)}
                  onChange={() => handleCategoryChange(category)}
                />
                {category}
              </li>
            ))}
          </ul>

          <h4 className="font-medium text-lg py-4 mt-6 text-white">Search by Location</h4>
          <ul className="space-y-4 text-white">
            {JobLocations.map((location, index) => (
              <li key={index} className="flex gap-3 items-center">
                <input
                  className="scale-125 border border-gray-300 rounded-sm"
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
              <h3 className="font-medium text-lg mb-4 text-white">Current Search</h3>
              <div className="mb-6 text-white flex gap-3 flex-wrap">
                {searchFilter.title && (
                  <span className="inline-flex items-center gap-2.5 bg-blue-50 border border-blue-200 px-4 py-1.5 rounded">
                    {searchFilter.title}
                    <img
                      onClick={() => setSearchFilter((prev) => ({ ...prev, title: '' }))}
                      className="cursor-pointer w-4 h-4"
                      src={cross_icon}
                      alt="Remove title filter"
                    />
                  </span>
                )}
                {searchFilter.location && (
                  <span className="inline-flex items-center gap-2.5 bg-red-50 border border-red-200 px-4 py-1.5 rounded">
                    {searchFilter.location}
                    <img
                      onClick={() => setSearchFilter((prev) => ({ ...prev, location: '' }))}
                      className="cursor-pointer w-4 h-4"
                      src={cross_icon}
                      alt="Remove location filter"
                    />
                  </span>
                )}
              </div>
            </>
          )}

          <section>
            <h2 className="text-white text-2xl font-semibold mb-2">Latest jobs</h2>
            <p className="text-white mb-6">Get your desired job from top companies</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {currentJobs.map((job) => (
                <JobCard key={job.id} {...job} onClick={() => handleCardClick(job.id)} />
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex justify-center mt-10 space-x-2">
                <button
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                  className={`w-10 h-10 flex items-center justify-center rounded-full border transition duration-300 ${
                    currentPage === 1
                      ? 'bg-gray-300 text-gray-600 cursor-not-allowed'
                      : 'bg-white hover:bg-blue-100 text-blue-600 border-blue-500'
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
                        ? 'bg-blue-600 text-white'
                        : 'bg-white text-blue-600 hover:bg-blue-100 border border-blue-500'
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
                      ? 'bg-gray-300 text-gray-600 cursor-not-allowed'
                      : 'bg-white hover:bg-blue-100 text-blue-600 border-blue-500'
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
