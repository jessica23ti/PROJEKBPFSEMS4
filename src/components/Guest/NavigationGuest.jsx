import { MdWork } from "react-icons/md";
import { IoIosNotifications } from "react-icons/io";
import { TbMessage2 } from "react-icons/tb";
import { BiNetworkChart } from "react-icons/bi";
import { FaHome } from "react-icons/fa";
import { FiSearch } from "react-icons/fi";
import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { handleSignOut } from "../../../model/userModel";
export default function Navigation({ isMobile, onToggleMenu, menuOpen }) {
  const [profileOpen, setProfileOpen] = useState(false);

  return (
    <>
      <header className="bg-white shadow-purple-400/40 shadow-xl px-6 py-3">
        <div className="flex justify-between items-center">
          {/* KIRI: Logo + Search */}
          <div className="flex items-center gap-4">
            <div className="font-bold text-purple-700 text-3xl">
              Job<span className="font-light text-purple-700">linker</span>
            </div>
            {!isMobile && (
              <div className="relative">
                <span className="top-1/2 left-3 absolute text-gray-400 -translate-y-1/2 transform">
                  <FiSearch />
                </span>
                <input
                  type="text"
                  placeholder="Search"
                  className="bg-gray-100 py-1 pr-4 pl-10 border-none rounded-md focus:outline-none w-64 text-sm"
                />
              </div>
            )}
          </div>

          {/* TENGAH: Navigasi */}
          {!isMobile && (
            <nav className="left-1/2 absolute flex items-center gap-8 text-gray-700 text-sm -translate-x-1/2">
              <NavLink
                to="/BerandaGuest"
                className="flex flex-col items-center"
              >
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
                    className="rounded-full w-5 h-5"
                  />
                  <span>Profile ▾</span>
                </button>

                {profileOpen && (
                  <div className="right-0 z-50 absolute bg-white shadow-lg mt-2 border rounded-md w-40">
                    <NavLink
                      to="/pengaturanGuest"
                      className="block hover:bg-gray-100 px-4 py-2 w-full text-gray-700"
                      onClick={() => setProfileOpen(false)}
                    >
                      Settings
                    </NavLink>
                    <button
                      className="block hover:bg-gray-100 px-4 py-2 text-gray-700"
                      onClick={() => handleSignOut()}
                    >
                      Logout
                    </button>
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
