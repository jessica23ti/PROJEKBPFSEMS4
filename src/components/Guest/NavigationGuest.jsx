import { MdWork } from "react-icons/md";
import { IoIosNotifications } from "react-icons/io";
import { TbMessage2 } from "react-icons/tb";
import { BiNetworkChart } from "react-icons/bi";
import { FaHome } from "react-icons/fa";
import { FiSearch } from "react-icons/fi";
import React, { useState } from "react";
import { NavLink } from "react-router-dom";

export default function Navigation({ isMobile, onToggleMenu, menuOpen }) {
  const [profileOpen, setProfileOpen] = useState(false);

  return (
    <>
      <header className="bg-white px-6 py-3 shadow-xl shadow-purple-400/40">
        <div className="flex items-center justify-between">
          {/* KIRI: Logo + Search */}
          <div className="flex items-center gap-4">
            <div className="text-3xl font-bold text-purple-700">
              Job<span className="font-light text-purple-700">linker</span>
            </div>
            {!isMobile && (
              <div className="relative">
                <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
                  <FiSearch />
                </span>
                <input
                  type="text"
                  placeholder="Search"
                  className="bg-gray-100 rounded-md pl-10 pr-4 py-1 text-sm border-none focus:outline-none w-64"
                />
              </div>
            )}
          </div>

          {/* TENGAH: Navigasi */}
          {!isMobile && (
            <nav className="absolute left-1/2 -translate-x-1/2 flex items-center gap-8 text-sm text-gray-700">
              <NavLink to="/BerandaGuest" className="flex flex-col items-center">
                <FaHome className="text-lg" />
                <span>Home</span>
              </NavLink>
              <NavLink to="/network" className="flex flex-col items-center">
                <BiNetworkChart className="text-lg" />
                <span>Net</span>
              </NavLink>
              <NavLink to="/jobs" className="flex flex-col items-center">
                <MdWork className="text-lg" />
                <span>Jobs</span>
              </NavLink>
              <NavLink to="/messages" className="flex flex-col items-center">
                <TbMessage2 className="text-lg" />
                <span>Messages</span>
              </NavLink>
              <NavLink
                to="/notifications"
                className="flex flex-col items-center"
              >
                <IoIosNotifications className="text-lg" />
                <span>Notifications</span>
              </NavLink>

              {/* Profile Dropdown */}
              <div className="relative">
                <button
                  onClick={() => setProfileOpen(!profileOpen)}
                  className="flex flex-col items-center focus:outline-none"
                >
                  <img
                    id="profile-avatar"
                    src="https://avatar.iran.liara.run/public/28"
                    className="w-5 h-5 rounded-full"
                  />
                  <span>Profile ▾</span>
                </button>

                {profileOpen && (
                  <div className="absolute right-0 mt-2 w-40 bg-white border rounded-md shadow-lg z-50">
                    <NavLink
                      to="/profile"
                      className="block px-4 py-2 text-gray-700 hover:bg-gray-100"
                      onClick={() => setProfileOpen(false)}
                    >
                      View Profile
                    </NavLink>
                    <NavLink
                      to="/settings"
                      className="block px-4 py-2 text-gray-700 hover:bg-gray-100"
                      onClick={() => setProfileOpen(false)}
                    >
                      Settings
                    </NavLink>
                    <NavLink
                      to="/logout"
                      className="block px-4 py-2 text-gray-700 hover:bg-gray-100"
                      onClick={() => setProfileOpen(false)}
                    >
                      Logout
                    </NavLink>
                  </div>
                )}
              </div>
            </nav>
          )}
        </div>
      </header>
    </>
  );
}
