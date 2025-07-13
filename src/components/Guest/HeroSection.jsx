import React, { useContext, useRef } from "react";
import { AppContext } from "../../context/AppContext";

// Import logo dari folder assets
import microsoftLogo from "../../assets/microsoft.png";
import samsungLogo from "../../assets/samsung.png";
import ruangGuruLogo from "../../assets/ruangguru.png";
import shopeeLogo from "../../assets/shopee.png";
import amazonLogo from "../../assets/amazon_logo.png";
import wardahLogo from "../../assets/wardah.png";
import mncLogo from "../../assets/mnc.png";

export default function HeroSection() {
  const recruiters = [
    { name: "Microsoft", logo: microsoftLogo },
    { name: "Samsung", logo: samsungLogo },
    { name: "Ruang Guru", logo: ruangGuruLogo },
    { name: "Shopee", logo: shopeeLogo },
    { name: "Amazon", logo: amazonLogo },
    { name: "Wardah", logo: wardahLogo },
    { name: "MNC Group", logo: mncLogo },
  ];

  const { setSearchFilter, setIsSearched } = useContext(AppContext);
  const titleRef = useRef(null);
  const locationRef = useRef(null);

  const onSearch = (e) => {
    e.preventDefault();
    setSearchFilter({
      title: titleRef.current.value,
      location: locationRef.current.value,
    });
    setIsSearched(true);
  };

  return (
    <div className="py-9 px-20 bg-transparent">
      <section
        className="w-full rounded-lg shadow-lg overflow-hidden backdrop-blur-3xl border border-gray-100 bg-white/10"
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
        <div className="px-6 py-10 bg-gradient-to-r from-white/30 to-gray-300/20 backdrop-blur-lg rounded-lg border border-white/20 shadow-lg">
          <div className="hero-content text-center max-w-4xl mx-auto">
            <h1 className="text-3xl font-bold text-white mb-2">
              Over 10,000+ jobs to apply
            </h1>
            <p className="text-white">
              Your Next Big Career Move Starts Right Here – Eksplore the Best
              Job Opportunities and Take the First Step Toward Your Future!
            </p>
            <form className="search-form" onSubmit={onSearch}>
              <input
                type="search"
                placeholder="Search by Job Title, Skill, or Company"
                className="search-input"
                ref={titleRef}
              />
              <input
                type="search"
                placeholder="Location"
                className="search-input location-input"
                ref={locationRef}
              />
              <button
                type="submit"
                className="bg-blue-600 text-white border border-blue-600 px-4 py-2 rounded-md hover:bg-white hover:text-blue-600 transition"
              >
                Search
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Bagian Trusted By dengan logo berjalan */}
      <div className="bg-white/20 backdrop-blur-lg rounded-lg border border-white/20 shadow-lg px-5 py-6 mt-5">
        <div className="flex items-center gap-4 overflow-hidden">
          {/* Tulisan Trusted By */}
          <span className="text-gray-600 font-semibold text-lg whitespace-nowrap min-w-fit">
            Trusted By
          </span>

          {/* Logo perusahaan berjalan di sebelah kanan */}
          <div className="relative overflow-hidden w-full">
            <div className="scroll-content flex gap-10">
              {recruiters.concat(recruiters).map(({ name, logo }, idx) => (
                <img
                  key={`${name}-${idx}`}
                  src={logo}
                  alt={`${name} logo`}
                  style={{
                    maxHeight: "25px",
                    maxWidth: "100px",
                    width: "auto",
                    height: "auto",
                  }}
                  loading="lazy"
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* style jsx (bisa pindah ke CSS module) */}
      <style jsx>{`
        .hero-section {
          padding: 60px 20px;
          background: linear-gradient(to bottom, #6e7df3, #d1c4fd);
          color: black;
          text-align: center;
        }

        .hero-content h1 {
          font-size: 36px;
          font-weight: 700;
          margin-bottom: 15px;
        }

        .hero-content p {
          color: #e0d4fc;
          font-size: 16px;
          margin-bottom: 30px;
          max-width: 700px;
          margin-left: auto;
          margin-right: auto;
        }

        .search-form {
          display: flex;
          flex-direction: column;
          gap: 10px;
          align-items: center;
        }

        @media (min-width: 768px) {
          .search-form {
            flex-direction: row;
            justify-content: center;
          }
        }

        .search-input {
          padding: 10px 15px;
          border-radius: 8px;
          border: none;
          width: 260px;
          font-size: 14px;
        }

        .btn-search {
          background-color: #007bff;
          color: black;
          border: none;
          padding: 10px 20px;
          font-size: 14px;
          border-radius: 8px;
          cursor: pointer;
        }

        .btn-search:hover {
          background-color: #0056b3;
        }

        .trusted-by {
          margin-top: 40px;
          text-align: center;
          padding: 40px 0;
          background: #fff;
        }

        .trusted-by p {
          font-size: 16px;
          color: #333;
          margin-bottom: 15px;
          position: relative;
          display: inline-block;
        }

        .trusted-by p::before,
        .trusted-by p::after {
          content: "";
          position: absolute;
          top: 50%;
          width: 100px;
          height: 1px;
          background-color: #ccc;
        }

        .trusted-by p::before {
          right: 100%;
          margin-right: 15px;
        }

        .trusted-by p::after {
          left: 100%;
          margin-left: 15px;
        }

        .trusted-logos-container {
          overflow: hidden;
          width: 100%;
        }

        .trusted-logos {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 30px;
          padding: 10px 0;
        }

        .trusted-logo {
          height: 60px;
          width: auto;
          object-fit: contain;
          transition: transform 0.3s ease;
        }

        .trusted-logo:hover {
          transform: scale(1.1);
        }

        .scroll-content {
          animation: scroll-left 25s linear infinite;
        }

        @keyframes scroll-left {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-50%);
          }
        }
      `}</style>
    </div>
  );
}
