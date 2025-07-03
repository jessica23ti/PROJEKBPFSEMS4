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

  const onSearch = () => {
    setSearchFilter({
      title: titleRef.current.value,
      location: locationRef.current.value,
    });
    setIsSearched(true);
    
  };

  return (
    <div>
      <section className="hero-section">
        <div className="hero-content">
          <h1>Over 10,000+ jobs to apply</h1>
          <p>
            Your Next Big Career Move Starts Right Here – Eksplore the Best Job
            Opportunities and Take the First Step Toward Your Future!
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
            <button type="submit" className="btn-search">
              Search
            </button>
          </form>
        </div>

        <div className="trusted-by">
          <p>Trusted By</p>
          <div className="trusted-logos-container">
            <div className="trusted-logos">
              {recruiters.map(({ name, logo }) => (
                <img
                  key={name}
                  src={logo}
                  alt={`${name} logo`}
                  className="trusted-logo"
                  loading="lazy"
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* style jsx (atau kamu bisa pindahkan ke CSS module / file CSS terpisah) */}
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
      `}</style>
    </div>
  );
}
