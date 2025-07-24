import React, { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import Transition from "../utils/Transition";
import { handleSignOut } from "../../model/userModel";
import UserAvatar from "../images/user-avatar-32.png";
import { fetchByUserId, getCurrentUserId } from "../../model/userModel";
function DropdownProfile({ align }) {
  const [data, setData] = useState([]);

  useEffect(() => {
    const loadData = async () => {
      const userId = await getCurrentUserId(); // ambil user_id yang sedang login
      const result = await fetchByUserId(userId, "Profile_user"); // ambil data dari tabel Penghargaan
      setData(result || []);
    };

    loadData();
  }, []);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const trigger = useRef(null);
  const dropdown = useRef(null);

  // close on click outside
  useEffect(() => {
    const clickHandler = ({ target }) => {
      if (!dropdown.current) return;
      if (
        !dropdownOpen ||
        dropdown.current.contains(target) ||
        trigger.current.contains(target)
      )
        return;
      setDropdownOpen(false);
    };
    document.addEventListener("click", clickHandler);
    return () => document.removeEventListener("click", clickHandler);
  });

  // close if the esc key is pressed
  useEffect(() => {
    const keyHandler = ({ keyCode }) => {
      if (!dropdownOpen || keyCode !== 27) return;
      setDropdownOpen(false);
    };
    document.addEventListener("keydown", keyHandler);
    return () => document.removeEventListener("keydown", keyHandler);
  });

  return (
    <div className="inline-flex relative">
      <button
        ref={trigger}
        className="group inline-flex justify-center items-center"
        aria-haspopup="true"
        onClick={() => setDropdownOpen(!dropdownOpen)}
        aria-expanded={dropdownOpen}
      >
        <img
          className="rounded-full w-8 h-8"
          src={UserAvatar}
          width="32"
          height="32"
          alt="User"
        />
        <div className="flex items-center truncate">
          <span className="ml-2 font-medium text-gray-600 dark:group-hover:text-white dark:text-gray-100 group-hover:text-gray-800 text-sm truncate"></span>
          <svg
            className="fill-current ml-1 w-3 h-3 text-gray-400 dark:text-gray-500 shrink-0"
            viewBox="0 0 12 12"
          >
            <path d="M5.9 11.4L.5 6l1.4-1.4 4 4 4-4L11.3 6z" />
          </svg>
        </div>
      </button>

      <Transition
        className={`origin-top-right z-10 absolute top-full min-w-44 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700/60 py-1.5 rounded-lg shadow-lg overflow-hidden mt-1 ${
          align === "right" ? "right-0" : "left-0"
        }`}
        show={dropdownOpen}
        enter="transition ease-out duration-200 transform"
        enterStart="opacity-0 -translate-y-2"
        enterEnd="opacity-100 translate-y-0"
        leave="transition ease-out duration-200"
        leaveStart="opacity-100"
        leaveEnd="opacity-0"
      >
        <div
          ref={dropdown}
          onFocus={() => setDropdownOpen(true)}
          onBlur={() => setDropdownOpen(false)}
        >
          <div className="mb-1 px-3 pt-0.5 pb-2 border-gray-200 dark:border-gray-700/60 border-b">
            <div className="font-medium text-gray-800 dark:text-gray-100">
              {data.length === 0 ? (
                <p>Belum ada data.</p>
              ) : (
                <>
                  {data.map((item) => (
                    <p key={item.id}> {item.nama} 👋</p>
                  ))}
                </>
              )}
            </div>
          </div>
          <ul>
            <li>
              <Link
                className="flex items-center px-3 py-1 font-medium text-violet-500 hover:text-violet-600 dark:hover:text-violet-400 text-sm"
                to="/DashboardPerusahaan/pengaturan"
                onClick={() => setDropdownOpen(!dropdownOpen)}
              >
                Settings
              </Link>
            </li>
            <li>
              <button
                className="flex items-center px-3 py-1 font-medium text-violet-500 hover:text-violet-600 dark:hover:text-violet-400 text-sm"
                onClick={() => {
                  setDropdownOpen(!dropdownOpen);
                  handleSignOut(); // baru dipanggil saat tombol diklik
                }}
              >
                Sign Out
              </button>
            </li>
          </ul>
        </div>
      </Transition>
    </div>
  );
}

export default DropdownProfile;
