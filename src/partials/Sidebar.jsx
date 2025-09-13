import { CgProfile } from "react-icons/cg";
import React, { useState, useEffect } from "react";
import { NavLink, useLocation } from "react-router-dom";
import {
  MdDashboard,
  MdInbox,
  MdCalendarToday,
  MdSettings,
  MdChevronLeft,
  MdChevronRight,
  MdClose,
} from "react-icons/md";

export default function Sidebar({ sidebarOpen, setSidebarOpen }) {
  const location = useLocation();
  const [sidebarExpanded, setSidebarExpanded] = useState(false);

  // Simpan state expanded ke localStorage
  useEffect(() => {
    const stored = localStorage.getItem("sidebar-expanded");
    if (stored !== null) {
      setSidebarExpanded(stored === "true");
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("sidebar-expanded", sidebarExpanded);
  }, [sidebarExpanded]);

  const menuClass = ({ isActive }) =>
    `flex items-center sp-3 rounded-lg transition-colors ${
      isActive
        ? "bg-violet-100 text-violet-600 font-medium"
        : "text-gray-600 hover:bg-gray-100"
    }`;

  return (
    <>
      {/* Backdrop untuk mobile */}
      {sidebarOpen && (
        <div
          className="lg:hidden z-40 fixed inset-0 bg-black/30"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div
        className={`fixed lg:static z-50 left-0 top-0 h-screen ${
          sidebarExpanded ? "w-64" : "w-20"
        } bg-white shadow-lg transition-all duration-200 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div className="flex flex-col p-4 h-full">
          {/* Header */}
          <div className="flex justify-between items-center mb-8">
            <button
              className="lg:hidden text-gray-500 hover:text-gray-700"
              onClick={() => setSidebarOpen(false)}
            >
              <MdClose size={24} />
            </button>
            <NavLink to="/DashboardPerusahaan" className="block">
              <div className="flex justify-center items-center bg-violet-500 rounded w-8 font-bold text-white">
                JOB
              </div>
            </NavLink>
          </div>

          {/* Menu Items */}
          <nav className="flex-1 overflow-y-auto">
            <ul className="space-y-1">
              <li>
                <NavLink to="/DashboardPerusahaan" className={menuClass}>
                  <MdDashboard size={20} />
                  <span className={`ml-3 ${!sidebarExpanded && "lg:hidden"}`}>
                    Dashboard Anda
                  </span>
                </NavLink>
              </li>

              <li>
                <NavLink
                  to="/DashboardPerusahaan/table-pelamar"
                  className={menuClass}
                >
                  <MdInbox size={20} />
                  <span className={`ml-3 ${!sidebarExpanded && "lg:hidden"}`}>
                    Table Pelamar
                  </span>
                </NavLink>
              </li>

              <li>
                {/* Elemen <li> untuk item daftar menu */}
                <NavLink
                  to="/DashboardPerusahaan/table-perusahaan" // Path tujuan saat menu diklik
                  className={menuClass} // Menggunakan fungsi menuClass untuk styling dinamis
                >
                  {/* Icon Calendar dari react-icons */}
                  <MdCalendarToday size={20} />

                  {/* Teks label menu */}
                  <span
                    className={`ml-3 ${!sidebarExpanded && "lg:hidden"}`} // Styling untuk teks:
                    // - ml-3: margin left 12px (3 * 4px)
                    // - lg:hidden: sembunyikan di breakpoint large (lg) ketika sidebar collapsed
                    // - Tampilkan teks jika sidebar expanded atau di mode mobile
                  >
                    Table Perusahaan
                  </span>
                </NavLink>
              </li>

              <li>
                <NavLink
                  to="/DashboardPerusahaan/profile"
                  className={menuClass}
                >
                  <CgProfile size={20} />
                  <span className={`ml-3 ${!sidebarExpanded && "lg:hidden"}`}>
                    Profile
                  </span>
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/DashboardPerusahaan/pengaturan"
                  className={menuClass}
                >
                  <MdSettings size={20} />
                  <span className={`ml-3 ${!sidebarExpanded && "lg:hidden"}`}>
                    Pengaturan
                  </span>
                </NavLink>
              </li>
            </ul>
          </nav>

          {/* Expand/Collapse Button */}
          <div className="flex justify-end pt-3 pb-6">
            <button
              className="hover:bg-gray-100 p-2 rounded-lg"
              onClick={() => setSidebarExpanded(!sidebarExpanded)}
            >
              {sidebarExpanded ? (
                <MdChevronLeft size={20} />
              ) : (
                <MdChevronRight size={20} />
              )}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
