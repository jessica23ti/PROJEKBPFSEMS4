import React from "react";

export default function HeroSection() {
  const recruiters = [
    {
      name: "Microsoft",
      logo: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/a884e971-f153-4742-a83d-96f748f8fff8.png",
    },
    {
      name: "Samsung",
      logo: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/df4580fd-1df0-4a4b-83b1-4e0241b5d174.png",
    },
    {
      name: "Ruang Guru",
      logo: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/8ffd1cb4-bb59-415a-99d0-308e81153d7b.png",
    },
    {
      name: "Shopee",
      logo: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/61942f30-85a3-462d-a097-bf825faaf665.png",
    },
    {
      name: "Amazon",
      logo: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/3b697bd4-aa33-46d0-aade-194983d5f08e.png",
    },
    {
      name: "Wardah",
      logo: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/b4a4fd6d-afab-4211-bb93-5e55a34fe07d.png",
    },
    {
      name: "MNC Group",
      logo: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/9717e5d9-4bf3-4e18-8600-54e042fc09b5.png",
    },
  ];

  return (
    <div className="w-full h-64 bg-white/10 backdrop-blur-3xl border border-gray-300 rounded-lg">
    <section
      className="hero-container w-full h-64 rounded-lg shadow-lg"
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
      <div>
        <div className="hero-content">
          <h1>Over 10,000+ jobs to apply</h1>
          <p>
            Your Next Big Career Move Starts Right Here - Eksplore the Best Job
            Opportunities and Take the First Step Toward Your Future!
          </p>
          <form
            className="search-form"
            role="search"
            aria-label="Job Search Form"
          >
            <input
              type="search"
              placeholder="Search by Job Title, Skill, or Company"
              aria-label="Search job title, skill, or company"
              className="search-input"
            />
            <input
              type="search"
              placeholder="Location"
              aria-label="Search location"
              className="search-input location-input"
            />
            <button type="submit" className="btn-search">
              Search
            </button>
          </form>
        </div>
        <div className="trusted-by">
          <p>Trusted By</p>
          <div className="trusted-logos" aria-label="Trusted companies logos">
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
    </div>
  );
}
