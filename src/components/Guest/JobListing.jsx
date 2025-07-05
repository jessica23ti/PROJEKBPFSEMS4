import React, { useContext } from 'react';
import { AppContext } from '../../context/AppContext';
import cross_icon from '../../assets/cross_icon.svg';
import { JobCategories, JobLocations } from '../../assets/assets';
import JobCard from './JobCard';
import { useNavigate } from 'react-router-dom';

export default function JobListing() {
  const { isSearched, searchFilter, setSearchFilter } = useContext(AppContext);
  const navigate = useNavigate();

  // Dummy data pekerjaan
  const jobs = [
    {
      id: 1,
      title: 'Cloud Engineer',
      company: 'Samsung',
      location: 'Mumbai',
      level: 'Intermediate Level',
      description: 'Membangun dan mengelola solusi cloud.'
    },
    {
      id: 2,
      title: 'Frontend Developer',
      company: 'Shopee',
      location: 'Jakarta',
      level: 'Entry Level',
      description: 'Membangun antarmuka pengguna menggunakan React.'
    },
    {
      id: 3,
      title: 'Data Analyst',
      company: 'Wardah',
      location: 'Bandung',
      level: 'Intermediate Level',
      description: 'Menganalisis data penjualan untuk wawasan bisnis.'
    },
    {
      id: 4,
      title: 'Backend Developer',
      company: 'Tokopedia',
      location: 'Surabaya',
      level: 'Senior Level',
      description: 'Mengembangkan API dan layanan backend.'
    },
    {
      id: 5,
      title: 'UI/UX Designer',
      company: 'Gojek',
      location: 'Yogyakarta',
      level: 'Entry Level',
      description: 'Mendesain antarmuka aplikasi mobile yang menarik.'
    },
    {
      id: 6,
      title: 'Mobile Developer',
      company: 'Traveloka',
      location: 'Bali',
      level: 'Intermediate Level',
      description: 'Mengembangkan aplikasi mobile Android/iOS.'
    },
    {
      id: 7,
      title: 'DevOps Engineer',
      company: 'Bukalapak',
      location: 'Bekasi',
      level: 'Intermediate Level',
      description: 'Menangani deployment dan CI/CD pipeline.'
    },
    {
      id: 8,
      title: 'Full Stack Developer',
      company: 'Blibli',
      location: 'Jakarta',
      level: 'Senior Level',
      description: 'Menangani frontend dan backend aplikasi.'
    },
    {
      id: 9,
      title: 'Data Scientist',
      company: 'Ruangguru',
      location: 'Depok',
      level: 'Intermediate Level',
      description: 'Menganalisis data besar untuk insight bisnis.'
    },
  ];

  const handleCardClick = (id) => {
    navigate(`/job/${id}`);
  };

  return (
    <div className='w-full px-18 2xl:px-20 py-10 mx-auto' style={{
          background: `linear-gradient(to top,
        rgba(190, 172, 249, 0.5) 25%,
        rgba(158, 141, 252, 0.63) 37%,
        rgba(126, 111, 255, 0.75) 49%,
        rgba(110, 119, 243, 0.88) 63%,
        rgba(94, 114, 245, 0.94) 75%,
        rgba(41, 84, 231, 1) 100%)`,
        }}>
      <div className='flex flex-col lg:flex-row gap-8'>
        {/* Sidebar kiri */}
        <aside className='w-full lg:w-1/4 bg-gradient-to-r from-white/40 to-gray-300/20 backdrop-blur-lg rounded-lg border border-white/20 shadow-lg p-6 rounded-lg shadow-md h-fit'>
          <h4 className='font-medium text-lg pb-4 text-white'>Search by Categories</h4>
          <ul className='space-y-4 text-gray-700'>
            {JobCategories.map((category, index) => (
              <li key={index} className='flex gap-3 items-center'>
                <input className='scale-125 border border-gray-300 rounded-sm' type='checkbox' />
                {category}
              </li>
            ))}
          </ul>

          <h4 className='font-medium text-lg py-4 mt-6 text-white'>Search by Location</h4>
          <ul className='space-y-4 text-gray-600'>
            {JobLocations.map((location, index) => (
              <li key={index} className='flex gap-3 items-center'>
                <input className='scale-125 border border-gray-300 rounded-sm' type='checkbox' />
                {location}
              </li>
            ))}
          </ul>
        </aside>

        {/* Konten kanan */}
        <main className='w-full lg:w-3/4'>
          {isSearched && (searchFilter.title || searchFilter.location) && (
            <>
              <h3 className='font-medium text-lg mb-4'>Current Search</h3>
              <div className='mb-6 text-gray-600 flex gap-3 flex-wrap'>
                {searchFilter.title && (
                  <span className='inline-flex items-center gap-2.5 bg-blue-50 border border-blue-200 px-4 py-1.5 rounded'>
                    {searchFilter.title}
                    <img
                      onClick={() =>
                        setSearchFilter((prev) => ({ ...prev, title: '' }))
                      }
                      className='cursor-pointer w-4 h-4'
                      src={cross_icon}
                      alt='Remove title filter'
                    />
                  </span>
                )}
                {searchFilter.location && (
                  <span className='inline-flex items-center gap-2.5 bg-red-50 border border-red-200 px-4 py-1.5 rounded'>
                    {searchFilter.location}
                    <img
                      onClick={() =>
                        setSearchFilter((prev) => ({ ...prev, location: '' }))
                      }
                      className='cursor-pointer w-4 h-4'
                      src={cross_icon}
                      alt='Remove location filter'
                    />
                  </span>
                )}
              </div>
            </>
          )}

          {/* Latest Jobs */}
          <section>
            <h2 className='text-white text-2xl font-semibold mb-2'>Latest jobs</h2>
            <p className='text-white mb-6'>Get your desired job from top companies</p>

            <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'>
              {jobs.map((job) => (
                <JobCard key={job.id} {...job} onClick={() => handleCardClick(job.id)} />
              ))}
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
