import { TfiWrite } from "react-icons/tfi";
import { BsCalendarEvent, BsChevronDown } from "react-icons/bs";
import { BiVideo } from "react-icons/bi";
import { HiOutlinePhotograph } from "react-icons/hi";
import {
  FaRegHeart,
  FaRegComment,
  FaRegShareSquare,
  FaPaperPlane,
} from "react-icons/fa";
import { useState, useEffect } from "react";
import {
  fetchByUserId,
  getCurrentUserId,
  fetchByUserFieldAllKey,
} from "../../model/userModel";
import { Link } from "react-router-dom";

export default function Profile() {
  const [isIntiOpen, setIntiOpen] = useState(true);
  const [isRekomOpen, setRekomOpen] = useState(false);
  const [isTambahanOpen, setTambahanOpen] = useState(false);
  const [showMoreActivities, setShowMoreActivities] = useState(false);
  const [showMoreSkills, setShowMoreSkills] = useState(false);
  const [showMorePeople, setShowMorePeople] = useState(false);
  const [modalIsOpen, setIsOpen] = useState(false);

  const [userProfile, setUserProfile] = useState(null);
  const [UmayKnow, setUmayKnow] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchUserProfile = async () => {
    setLoading(true);
    try {
      const userId = await getCurrentUserId();
      if (!userId) {
        setLoading(false);
        return;
      }
      const data = await fetchByUserId(userId, "Profile_user");
      setUserProfile(data?.[0] || null);
    } catch (err) {
      console.error("Error fetchUserProfile:", err);
    } finally {
      setLoading(false);
    }
  };
  const fetchUserProfilePelamar = async () => {
    setLoading(true);
    try {
      const data = await fetchByUserFieldAllKey(
        "role",
        "Profile_user",
        "Pelamar"
      );
      setUmayKnow(data || null);
    } catch (err) {
      console.error("Error fetchUserProfile:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUserProfile();
    fetchUserProfilePelamar();
  }, []);

  if (loading) {
    return <div className="mt-10 text-gray-600 text-center">Loading...</div>;
  }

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

  return (
    <div className="gap-8 grid grid-cols-1 md:grid-cols-[1fr_2fr_1fr] mx-auto px-4 py-8 max-w-[1440px]">
      {/* LEFT SIDEBAR */}
      <aside className="space-y-6">
        <section className="flex flex-col items-center bg-white shadow p-4 rounded-lg text-center">
          <div className="flex-shrink-0">
            <Link to="/ProfilGuest">
              <img
                src={
                  userProfile?.foto_profil ||
                  "https://placehold.co/100x100?text=No+Img"
                }
                alt="Profile"
                className="shadow-lg border-4 border-white rounded-full w-24 h-24 object-cover"
              />
            </Link>
          </div>

          <div className="flex flex-col items-center mt-4">
            <Link to="/ProfilGuest">
              <h1 className="mb-1 font-semibold text-2xl">
                {userProfile?.nama || "Nama User"}
              </h1>
            </Link>
            <p className="mb-2 font-medium text-gray-600 text-sm">
              {userProfile?.role || "IT Specialist"}
            </p>
            <p className="mb-4 max-w-xs text-gray-600 text-sm">
              {userProfile?.Moto_Profesional || "Moto Profesional belum ada"}
            </p>
          </div>

          <hr className="my-4 border-gray-300 border-t w-full" />

          <div className="w-full text-gray-700 text-sm">
            <p className="mt-1 mb-3 text-gray-600 text-sm text-left">
              {userProfile?.about ||
                "Belum ada informasi tambahan dari user ini."}
            </p>
          </div>
        </section>
      </aside>

      {/* MAIN CONTENT */}
      <main className="space-y-6 md:col-span-1">
        <section className="bg-white shadow p-4 rounded-lg">
          <div className="flex items-center gap-4 mb-4">
            <Link to="/ProfilGuest">
              <img
                src={
                  userProfile?.foto_profil ||
                  "https://placehold.co/40x40?text=No+Img"
                }
                alt="Profile"
                className="rounded-full w-10 h-10 object-cover"
              />
            </Link>
            <input
              type="text"
              placeholder="New publication"
              className="flex-grow bg-gray-100 px-4 py-2 rounded-full focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm"
            />
          </div>

          <div className="flex flex-wrap justify-between font-medium text-gray-700 text-sm">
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
              Article
            </button>
          </div>
        </section>

        {/* Contoh Post */}
        <section className="bg-white shadow p-4 rounded-lg">
          <div className="flex items-start gap-3 mb-3">
            <img
              src={
                userProfile?.foto_profil ||
                "https://placehold.co/40x40?text=No+Img"
              }
              alt="Profile"
              className="rounded-full w-10 h-10 object-cover"
            />
            <div>
              <h2 className="font-semibold text-sm">
                {userProfile?.nama || "Your Name"}
              </h2>
              <p className="text-gray-500 text-xs">
                {userProfile?.role || "IT Specialist"}
              </p>
            </div>
            <div className="ml-auto text-gray-500 text-xl">•••</div>
          </div>
          <p className="mb-3 text-gray-800 text-sm">I like website</p>
          <div className="flex justify-between items-center pt-3 border-gray-200 border-t text-gray-500 text-sm">
            <div className="flex items-center gap-1 text-red-500">
              <FaRegHeart /> <span>1025</span>
            </div>
            <div className="flex items-center gap-3">
              <span>753 comments</span>
              <span>•</span>
              <span>234 shares</span>
            </div>
          </div>
          <div className="flex justify-around mt-3 pt-2 border-gray-100 border-t text-gray-600 text-sm">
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
              className="rounded-full w-10 h-10 object-cover"
            />
            <div>
              <h2 className="font-semibold text-sm">Apple</h2>
              <p className="text-gray-500 text-xs">26.548 followers</p>
              <p className="font-semibold text-[11px] text-blue-600">
                Promoted
              </p>
            </div>
            <div className="ml-auto text-gray-500 text-xl">•••</div>
          </div>

          {/* Text */}
          <p className="mb-3 text-gray-800 text-sm">Wow You did it !</p>

          {/* Gambar utama */}
          <div className="mb-2 rounded-lg overflow-hidden">
            <img
              src="https://imageio.forbes.com/specials-images/imageserve/1173632510/Apple-Unveils-New-Product-Updates-At-Its-Cupertino-Headquarters/960x0.jpg?height=472&width=711&fit=bounds"
              alt="Visual content"
              className="w-full h-auto object-cover"
            />
          </div>

          {/* Interaksi (jumlah & ikon) */}
          <div className="flex justify-between items-center pt-3 border-gray-200 border-t text-gray-500 text-sm">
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
          <div className="flex justify-around mt-3 pt-2 border-gray-100 border-t text-gray-600 text-sm">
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
        {/* PEOPLE U MAY KNOW */}
        <section className="bg-white shadow p-4 rounded-lg">
          <h3 className="mb-3 font-semibold text-lg">People you may know</h3>
          <ul className="space-y-4 max-h-64 overflow-y-auto">
            {UmayKnow.map((person) => (
              <li key={person.id} className="flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <img
                    src={
                      person.foto_profil ||
                      "../../src/assets/accenture_logo.png"
                    }
                    alt={`${person.nama} profile`}
                    className="flex-shrink-0 rounded-full w-10 h-10 object-cover"
                  />
                  <div>
                    <p className="font-semibold text-sm">{person.nama}</p>
                    <p className="text-gray-600 text-xs">
                      {person.Moto_Profesional}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  className="flex items-center gap-1 bg-white hover:bg-gray-100 px-2 py-1 border border-gray-300 rounded-md text-gray-700 text-xs transition"
                >
                  <span className="text-sm material-icons">person_add</span>{" "}
                  Connect
                </button>
              </li>
            ))}
          </ul>
        </section>
      </aside>
    </div>
  );
}
