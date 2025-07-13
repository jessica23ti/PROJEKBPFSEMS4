import React, { useState } from "react";

function Banner() {
  const [bannerOpen, setBannerOpen] = useState(true);
  const query = new URLSearchParams(location.search);
  const template = query.get("template");
  const liteLink =
    template === "laravel"
      ? "https://github.com/cruip/laravel-tailwindcss-admin-dashboard-template"
      : "https://github.com/cruip/tailwind-dashboard-template";

  return (
    <>
      {bannerOpen && (
        <div className="right-0 md:right-12 bottom-0 md:bottom-8 z-50 fixed w-full md:w-auto">
          <button
            className="ml-3 pl-2 border-gray-700/60 border-l text-gray-500 hover:text-gray-400"
            onClick={() => setBannerOpen(false)}
          >
            <span className="sr-only">Close</span>
            <svg className="fill-current w-4 h-4 shrink-0" viewBox="0 0 16 16">
              <path d="M12.72 3.293a1 1 0 00-1.415 0L8.012 6.586 4.72 3.293a1 1 0 00-1.414 1.414L6.598 8l-3.293 3.293a1 1 0 101.414 1.414l3.293-3.293 3.293 3.293a1 1 0 001.414-1.414L9.426 8l3.293-3.293a1 1 0 000-1.414z" />
            </svg>
          </button>
        </div>
      )}
    </>
  );
}

export default Banner;
