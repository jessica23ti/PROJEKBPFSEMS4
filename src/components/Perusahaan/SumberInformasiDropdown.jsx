import React, { useState, useRef, useEffect } from "react";

const menuItems = [
  {
    id: 1,
    label: "Kirim profil melalui pesan",
    icon: (
      <svg
        className="mr-3 w-5 h-5 text-gray-600"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M14 5l7 7m0 0l-7 7m7-7H3"
        />
      </svg>
    ),
  },
  {
    id: 2,
    label: "Simpan sebagai PDF",
    icon: (
      <svg
        className="mr-3 w-5 h-5 text-gray-600"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 20h9M12 4H5a2 2 0 00-2 2v12a2 2 0 002 2h7"
        />
        <path strokeLinecap="round" strokeLinejoin="round" d="M16 2v6h6" />
      </svg>
    ),
  },
  {
    id: 4,
    label: "Aktivitas",
    icon: (
      <svg
        className="mr-3 w-5 h-5 text-gray-600"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3" />
        <circle
          cx="12"
          cy="12"
          r="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    id: 5,
    label: "Tentang profil ini",
    icon: (
      <svg
        className="mr-3 w-5 h-5 text-gray-600"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="10" />
        <line x1="12" y1="16" x2="12" y2="12" />
        <line x1="12" y1="8" x2="12" y2="8" />
      </svg>
    ),
  },
];

export default function SumberInformasiDropdown() {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);
  const buttonRef = useRef(null);

  const toggleDropdown = () => setOpen((prev) => !prev);
  const closeDropdown = () => setOpen(false);

  // Close dropdown on outside click
  useEffect(() => {
    function handleClickOutside(event) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target) &&
        buttonRef.current &&
        !buttonRef.current.contains(event.target)
      ) {
        closeDropdown();
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Close on ESC key for accessibility
  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === "Escape") {
        closeDropdown();
      }
    }
    if (open) {
      document.addEventListener("keydown", handleKeyDown);
    } else {
      document.removeEventListener("keydown", handleKeyDown);
    }
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [open]);

  return (
    <div className="inline-block relative font-sans text-left">
      <button
        type="button"
        ref={buttonRef}
        onClick={toggleDropdown}
        aria-haspopup="true"
        aria-expanded={open}
        aria-controls="sumber-informasi-menu"
        className="inline-flex justify-center items-center px-4 py-2 focus:outline-none font-medium text-gray-700 text-sm transition"
      >
        Sumber Informasi
        <svg
          className={`ml-2 h-4 w-4 text-gray-100 transition-transform duration-200 ${
            open ? "transform rotate-180" : ""
          }`}
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </button>

      {open && (
        <div
          ref={dropdownRef}
          id="sumber-informasi-menu"
          role="menu"
          aria-orientation="vertical"
          aria-labelledby="sumber-informasi-button"
          className="right-0 z-20 absolute bg-white ring-opacity-5 shadow-lg mt-2 border border-gray-200 rounded-md focus:outline-none w-64"
        >
          <div className="py-1">
            {menuItems.map(({ id, label, icon }) => (
              <button
                key={id}
                type="button"
                role="menuitem"
                onClick={() => alert(`Clicked: ${label}`)}
                className="group flex items-center hover:bg-gray-100 px-4 py-2 w-full text-gray-700 text-sm text-left transition"
              >
                {icon}
                {label}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
