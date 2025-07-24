import { TfiWrite } from "react-icons/tfi";
import { BsCalendarEvent } from "react-icons/bs";
import { BiVideo } from "react-icons/bi";
import { HiOutlinePhotograph } from "react-icons/hi";
import {
  FaRegHeart,
  FaRegComment,
  FaRegShareSquare,
  FaPaperPlane,
} from "react-icons/fa";
import React, { useState, useEffect, useRef } from "react";
import Modal from "react-modal";

// Icons (gabung berdasarkan library)
import {
  BsArrowDown,
  BsArrowDownShort,
  BsFillBarChartFill,
  BsChevronUp,
  BsChevronDown,
} from "react-icons/bs";
import { BiSearchAlt } from "react-icons/bi";
import { AiOutlineUsergroupAdd, AiFillEye } from "react-icons/ai";
export default function Profile() {
  const [isIntiOpen, setIntiOpen] = useState(true);
  const [isRekomOpen, setRekomOpen] = useState(false);
  const [isTambahanOpen, setTambahanOpen] = useState(false);

  const [showMoreActivities, setShowMoreActivities] = useState(false);
  const [showMoreSkills, setShowMoreSkills] = useState(false);
  const [showMorePeople, setShowMorePeople] = useState(false);
  const [modalIsOpen, setIsOpen] = useState(false);

  // untuk data sample ini nanti akan jes ganti dengan data dari table
  // Sample data for the right sidebar lists
  const otherMembers = [
    {
      id: 1,
      name: "Marie Clark",
      info: "User Information",
      img: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/4edf9cc2-c661-4984-9161-c10d6d4372f4.png",
    },
    {
      id: 2,
      name: "Tom Karen",
      info: "User Information",
      img: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/6b884b34-349f-46af-bcd3-e27bbefc049b.png",
    },
    {
      id: 3,
      name: "Marie Clark",
      info: "User Information",
      img: "https://placehold.co/40x40?text=MC&bg=bbb&fg=fff",
    },
    {
      id: 4,
      name: "Tom Karen",
      info: "User Information",
      img: "https://placehold.co/40x40?text=TK&bg=666&fg=fff",
    },
  ];

  const peopleYouMayKnow = [
    {
      id: 1,
      name: "Karl Mill",
      info: "User Information",
      img: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/6d7928c3-7031-4cc0-87e2-ec65eaad5efe.png",
    },
    {
      id: 2,
      name: "Tom Karen",
      info: "User Information",
      img: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/2f0f7892-b590-417c-aafa-36d137338205.png",
    },
    {
      id: 3,
      name: "Mila Teren",
      info: "User Information",
      img: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/f884b2f5-5799-4f61-85a2-2a41fab7e0ce.png",
    },
  ];

  const courses = [
    {
      id: 1,
      title: "Lorem ipsum dolor sit amet",
      views: "72,450 viewers",
      img: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/02e22e5f-d524-4e5d-8377-5cfb240376ab.png",
    },
    {
      id: 2,
      title: "Lorem ipsum dolor sit amet",
      views: "4,658 viewers",
      img: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/071ec918-6313-4ad9-993c-1ff5264f72ca.png",
    },
    {
      id: 3,
      title: "Lorem ipsum dolor sit amet",
      views: "31,296 viewers",
      img: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/12ba96d0-437e-4f62-924b-eb969f2d7682.png",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-[1fr_2fr_1fr] gap-8 px-4 py-8 max-w-[1440px] mx-auto">
      <aside className="space-y-6">
        {/* Other members also viewed */}
        <section className="bg-white shadow p-4 rounded-lg flex flex-col items-center text-center">
          {/* Profile Image */}
          <div className="flex-shrink-0">
            <img
              src="https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/9e63b33f-5d83-4f37-859a-604fe0eb6d2c.png"
              alt="Profile picture of Username"
              className="shadow-lg border-4 border-white rounded-full w-24 h-24 object-cover"
            />
          </div>

          {/* Profile Info */}
          <div className="flex flex-col items-center mt-4">
            <h1 className="mb-1 font-semibold text-2xl">Username</h1>
            <p className="mb-2 font-medium text-gray-600 text-sm">
              IT Specialist
            </p>
            <p className="mb-4 max-w-xs text-gray-600 text-sm">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed
              dapibus eros eu vehicula interdum.
            </p>
          </div>

          {/* Garis pemisah */}
          <hr className="w-full border-t border-gray-300 my-4" />

          {/* Tambahan info */}
          <div className="w-full text-sm text-gray-700">
            <div className="flex justify-between font-medium text-gray-500">
              <span>Contacts</span>
              <span className="text-purple-600 cursor-pointer hover:underline">
                fifty
              </span>
            </div>
            <p className="text-left text-gray-600 text-sm mt-1 mb-3">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            </p>
            <div className="flex justify-between font-medium text-gray-500">
              <span>Profile views</span>
              <span className="text-purple-600 cursor-pointer hover:underline">
                3
              </span>
            </div>
          </div>
        </section>
        {/* Panel Latest */}
        <section className="bg-white shadow p-4 rounded-lg">
          <h3 className="text-sm font-semibold text-gray-800 mb-2">Latest</h3>
          <ul className="space-y-2 text-sm text-gray-700">
            {[...Array(5)].map((_, i) => (
              <li key={i} className="flex items-center gap-2">
                <span className="text-lg material-icons">groups</span>
                <span>Lorem ipsum dolor sit</span>
              </li>
            ))}
          </ul>

          <h4 className="text-sm font-semibold text-gray-800 mt-4 mb-2">
            Groups
          </h4>
          <ul className="space-y-2 text-sm text-gray-700">
            {[...Array(3)].map((_, i) => (
              <li key={i} className="flex items-center gap-2">
                <span className="text-lg material-icons">groups</span>
                <span>Lorem ipsum dolor sit</span>
              </li>
            ))}
          </ul>

          <div className="text-center mt-2">
            <button className="text-sm text-gray-500 hover:underline flex items-center justify-center gap-1">
              show more <BsChevronDown />
            </button>
          </div>

          <div className="mt-4 border-t pt-2 text-sm space-y-2">
            <div className="flex justify-between items-center text-purple-600 font-medium cursor-pointer hover:underline">
              <span>Events</span>
              <span className="text-lg material-icons">add</span>
            </div>
            <div className="text-blue-600 cursor-pointer hover:underline">
              Tracked hashtags
            </div>
          </div>

          <button className="w-full mt-4 py-1.5 bg-gray-100 rounded-md text-sm text-gray-700 hover:bg-gray-200">
            Search for new
          </button>
        </section>
      </aside>
      {/* END */}

      {/* MAIN LEFT + CENTER COLUMN */}
      <main className="space-y-6 md:col-span-1">
        <section className="bg-white shadow p-4 rounded-lg">
          {/* Input + Avatar */}
          <div className="flex items-center gap-4 mb-4">
            {/* Profile Image */}
            <img
              src="https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/9e63b33f-5d83-4f37-859a-604fe0eb6d2c.png"
              alt="Profile"
              className="w-10 h-10 rounded-full object-cover"
            />
            {/* Input Box */}
            <input
              type="text"
              placeholder="New publication"
              className="flex-grow px-4 py-2 rounded-full bg-gray-100 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          {/* Action Buttons */}
          <div className="flex justify-between flex-wrap text-sm text-gray-700 font-medium">
            <button className="flex items-center gap-1 text-yellow-600 hover:underline">
              <HiOutlinePhotograph className="w-5 h-5" />
              Photo
            </button>
            <button className="flex items-center gap-1 text-green-600 hover:underline">
              <BiVideo className="w-5 h-5" />
              Video
            </button>
            <button className="flex items-center gap-1 text-orange-500 hover:underline">
              <BsCalendarEvent className="w-5 h-5" />
              Event
            </button>
            <button className="flex items-center gap-1 text-red-500 hover:underline">
              <TfiWrite className="w-5 h-5" />
              To write an article
            </button>
          </div>
        </section>

        <section className="bg-white shadow p-4 rounded-lg">
          {/* Header */}
          <div className="flex items-start gap-3 mb-3">
            <img
              src="https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/9e63b33f-5d83-4f37-859a-604fe0eb6d2c.png"
              alt="Profile"
              className="w-10 h-10 rounded-full object-cover"
            />
            <div>
              <h2 className="text-sm font-semibold">Your Name</h2>
              <p className="text-xs text-gray-500">IT Specialist</p>
            </div>
            <div className="ml-auto text-gray-500 text-xl">•••</div>
          </div>

          {/* Text */}
          <p className="text-sm text-gray-800 mb-3">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed luctus,
            augue eget scelerisque efficitur.
          </p>

          {/* Interaksi (jumlah & ikon) */}
          <div className="flex items-center justify-between border-t border-gray-200 pt-3 text-sm text-gray-500">
            <div className="flex items-center gap-1 text-red-500">
              <FaRegHeart /> <span>1025</span>
            </div>
            <div className="flex items-center gap-3">
              <span>753 comments</span>
              <span>•</span>
              <span>234 shares</span>
            </div>
          </div>

          {/* Tombol Aksi */}
          <div className="flex justify-around mt-3 text-gray-600 text-sm border-t border-gray-100 pt-2">
            <button className="flex items-center gap-1 hover:text-black">
              <FaRegHeart /> Like
            </button>
            <button className="flex items-center gap-1 hover:text-black">
              <FaRegComment /> Comment
            </button>
            <button className="flex items-center gap-1 hover:text-black">
              <FaRegShareSquare /> Share
            </button>
            <button className="flex items-center gap-1 hover:text-black">
              <FaPaperPlane /> Send
            </button>
          </div>
        </section>

        <section className="bg-white shadow p-4 rounded-lg">
          {/* Header */}
          <div className="flex items-start gap-3 mb-3">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg"
              alt="Profile"
              className="w-10 h-10 rounded-full object-cover"
            />
            <div>
              <h2 className="text-sm font-semibold">Apple</h2>
              <p className="text-xs text-gray-500">26.548 followers</p>
              <p className="text-[11px] text-blue-600 font-semibold">
                Promoted
              </p>
            </div>
            <div className="ml-auto text-gray-500 text-xl">•••</div>
          </div>

          {/* Text */}
          <p className="text-sm text-gray-800 mb-3">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed luctus,
            augue eget scelerisque efficitur.
          </p>

          {/* Gambar utama */}
          <div className="rounded-lg overflow-hidden mb-2">
            <img
              src="https://imageio.forbes.com/specials-images/imageserve/1173632510/Apple-Unveils-New-Product-Updates-At-Its-Cupertino-Headquarters/960x0.jpg?height=472&width=711&fit=bounds"
              alt="Visual content"
              className="w-full h-auto object-cover"
            />
          </div>

          {/* Interaksi (jumlah & ikon) */}
          <div className="flex items-center justify-between border-t border-gray-200 pt-3 text-sm text-gray-500">
            <div className="flex items-center gap-1 text-red-500">
              <FaRegHeart /> <span>1025</span>
            </div>
            <div className="flex items-center gap-3">
              <span>753 comments</span>
              <span>•</span>
              <span>234 shares</span>
            </div>
          </div>

          {/* Tombol Aksi */}
          <div className="flex justify-around mt-3 text-gray-600 text-sm border-t border-gray-100 pt-2">
            <button className="flex items-center gap-1 hover:text-black">
              <FaRegHeart /> Like
            </button>
            <button className="flex items-center gap-1 hover:text-black">
              <FaRegComment /> Comment
            </button>
            <button className="flex items-center gap-1 hover:text-black">
              <FaRegShareSquare /> Share
            </button>
            <button className="flex items-center gap-1 hover:text-black">
              <FaPaperPlane /> Send
            </button>
          </div>
        </section>
      </main>

      {/* RIGHT SIDEBAR */}
      <aside className="space-y-6">
        {/* People you may know */}
        <section className="bg-white shadow p-4 rounded-lg">
          <h3 className="mb-3 font-semibold text-lg">People you may know</h3>
          <ul className="space-y-4 max-h-64 overflow-y-auto">
            {peopleYouMayKnow.map((person) => (
              <li key={person.id} className="flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <img
                    src={person.img}
                    alt={`${person.name} profile picture`}
                    className="flex-shrink-0 rounded-full w-10 h-10 object-cover"
                    onError={(e) => {
                      e.target.src =
                        "https://placehold.co/40x40?text=No+Img&bg=cccccc&fg=666666";
                    }}
                  />
                  <div>
                    <p className="font-semibold text-sm">{person.name}</p>
                    <p className="text-gray-600 text-xs">{person.info}</p>
                  </div>
                </div>
                <button
                  type="button"
                  className="flex items-center gap-1 bg-white hover:bg-gray-100 px-2 py-1 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 text-gray-700 text-xs transition"
                  aria-label={`Set up a contact with ${person.name}`}
                >
                  <span className="text-sm material-icons">person_add</span> To
                  set up a contact
                </button>
              </li>
            ))}
          </ul>
          <button
            type="button"
            className="flex items-center space-x-1 mt-3 rounded focus:outline-none focus:ring-2 focus:ring-purple-500 font-medium text-purple-600 hover:underline"
          >
            <span>Expand</span>
            <span className="text-base material-icons">expand_more</span>
          </button>
        </section>
      </aside>
    </div>
  );
}
