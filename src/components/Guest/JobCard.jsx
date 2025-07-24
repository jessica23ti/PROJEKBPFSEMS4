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
    <div onClick={onClick} className="h-full cursor-pointer">
      <article
        className="flex flex-col justify-between bg-gradient-to-r from-white/40 to-gray-300/20 shadow-lg hover:shadow-2xl backdrop-blur-lg px-5 py-5 border border-white/20 rounded-lg h-full min-h-[280px] transition-transform hover:-translate-y-2 duration-300 ease-in-out transform"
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
                className="rounded w-10 h-10 object-contain"
              />
            ) : (
              <span className="text-gray-600 material-icons">business</span>
            )}
            <div>
              <h3 className="font-semibold text-lg">{title}</h3>
              <p className="text-gray-700 text-sm">{company}</p>
            </div>
          </div>

          {/* Lokasi dan Level */}
          <div className="flex items-center gap-3 py-2">
            <div className="bg-blue-600/50 px-3 py-0.5 rounded-md text-white text-sm">
              {location}
            </div>
            <div className="bg-amber-300/60 px-3 py-0.5 rounded-md text-white text-sm">
              {level}
            </div>
          </div>

          {/* Deskripsi */}
          <p className="py-1.5 text-gray-700 text-xs">{description}</p>
        </div>

        {/* Tombol Aksi */}
        <div className="flex gap-2 mt-4 job-card__actions">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onClick();
            }}
            className="bg-blue-600 hover:bg-blue-50/40 px-3 py-1 border border-blue-600 rounded text-white hover:text-blue-600 text-xs transition"
          >
            Apply Now
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onClick();
            }}
            className="bg-blue-100/70 hover:bg-blue-50/40 px-3 py-1 border border-blue-600/50 rounded text-gray-700 text-xs transition"
          >
            Learn More
          </button>
        </div>
      </article>
    </div>
  );
}
