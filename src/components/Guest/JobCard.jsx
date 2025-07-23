import React from "react";

export default function JobCard({
  id,
  company,
  title,
  location,
  level,
  description,
  logo,
  onClick,
}) {
  return (
    <div onClick={onClick} className="cursor-pointer h-full">
      <article
        className="h-full min-h-[280px] flex flex-col justify-between py-5 px-5 bg-gradient-to-r from-white/40 to-gray-300/20 backdrop-blur-lg rounded-lg border border-white/20 shadow-lg transform transition-transform duration-300 ease-in-out hover:-translate-y-2 hover:shadow-2xl"
        role="article"
        tabIndex="0"
        aria-label={`Job opening: ${title} at ${company}`}
      >
        {/* Konten Utama */}
        <div>
          {/* Logo dan Info Perusahaan */}
          <div className="flex items-center gap-4 mb-2">
            {logo ? (
              <img
                src={logo}
                alt={company}
                className="w-10 h-10 rounded object-contain"
              />
            ) : (
              <span className="material-icons text-gray-600">business</span>
            )}
            <div>
              <h3 className="text-lg font-semibold">{title}</h3>
              <p className="text-sm text-gray-700">{company}</p>
            </div>
          </div>

          {/* Lokasi dan Level */}
          <div className="flex items-center gap-3 py-2">
            <div className="bg-blue-600/50 text-white px-3 py-0.5 rounded-md text-sm">
              {location}
            </div>
            <div className="bg-amber-300/60 text-white px-3 py-0.5 rounded-md text-sm">
              {level}
            </div>
          </div>

          {/* Deskripsi */}
          <p className="text-xs text-gray-700 py-1.5">{description}</p>
        </div>

        {/* Tombol Aksi */}
        <div className="job-card__actions mt-4 flex gap-2">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onClick();
            }}
            className="text-xs bg-blue-600 text-white border border-blue-600 px-3 py-1 rounded hover:bg-blue-50/40 hover:text-blue-600 transition"
          >
            Apply Now
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onClick();
            }}
            className="text-xs bg-blue-100/70 text-gray-700 border border-blue-600/50 px-3 py-1 rounded hover:bg-blue-50/40 transition"
          >
            Learn More
          </button>
        </div>
      </article>
    </div>
  );
}
