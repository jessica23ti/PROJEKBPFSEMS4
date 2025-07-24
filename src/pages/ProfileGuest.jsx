import { useState, useEffect, useRef } from "react";

// Icons (gabung berdasarkan library)
import { BsChevronUp, BsChevronDown } from "react-icons/bs";
import {
  // FormStrukturOrganisasi,
  FormLegalitas,
} from "../components/Perusahaan/FormInti/FormLegalitas";

import {
  FormPatnerClient,
  FormPenghargaan,
  FormSertifikasi,
  FormLayanan,
} from "../components/Perusahaan/FormInti/FormSorotanPerusahaan";

import Aktivitas from "../components/Perusahaan/Aktivitas";

import GeneralInformation from "../components/Perusahaan/UI_Profile_Perusahaan/GeneralInformation";
import Tentang from "../components/Perusahaan/UI_Profile_Perusahaan/Tentang";
import LayananUI from "../components/Perusahaan/UI_Profile_Perusahaan/LayananUI";
import PenghargaanUI from "../components/Perusahaan/UI_Profile_Perusahaan/PenghargaanUI";
import SertifikasiUI from "../components/Perusahaan/UI_Profile_Perusahaan/SertifikasiUI";
import PatnerUI from "../components/Perusahaan/UI_Profile_Perusahaan/PatnerUI";
import LegalUI from "../components/Perusahaan/UI_Profile_Perusahaan/LegalUI";

import Modal from "react-modal";
import SumberInformasiDropdown from "../components/Perusahaan/SumberInformasiDropdown";
import {
  fetchByUserId,
  getCurrentUserId,
  uploadImageToSupabase,
  subscribeToTable,
} from "../../model/userModel";
import { supabase } from "../../supabaseClient";
import EditProfile from "../components/Perusahaan/EditProfile";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
// Icons (gabung berdasarkan library)
import { BsFillBarChartFill } from "react-icons/bs";
import { BiSearchAlt } from "react-icons/bi";
import { AiOutlineUsergroupAdd, AiFillEye } from "react-icons/ai";
import { FormTentang } from "../components/Perusahaan/FormInti/FormTentang";
import {
  FormKursus,
  FormOrganisasi,
  FormPendidikan,
  FormProjek,
  FormWorkExperience,
} from "../components/Guest/Form/FormWorkExperience";
export default function Profile() {
  const [isIntiOpen, setIntiOpen] = useState(true);
  const [isRekomOpen, setRekomOpen] = useState(false);
  const [isTambahanOpen, setTambahanOpen] = useState(false);
  const [preview, setPreview] = useState(null);
  const fileInputRef = useRef(null);
  const [activeForm, setActiveForm] = useState(null); // null, 'tentang', 'pendidikan', dll
  const [modal2IsOpen, setIs2Open] = useState(false);
  const navigate = useNavigate();
  const [isSorotanOpen, setSorotanOpen] = useState(false);
  const [isInfoLainOpen, setInfoLainOpen] = useState(false);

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
  function LoadingOverlay() {
    return (
      <div className="z-10 absolute inset-0 flex justify-center items-center bg-white/70 backdrop-blur-sm">
        <div className="border-4 border-indigo-600 border-t-transparent rounded-full w-12 h-12 animate-spin" />
      </div>
    );
  }
  const handleImageClick = () => {
    fileInputRef.current.click(); // klik file input tersembunyi
  };
  const handleImageChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const userId = await getCurrentUserId(); // Pastikan kamu punya ini
    const imageUrl = await uploadImageToSupabase(file, userId);

    if (imageUrl) {
      // Simpan URL ke DB
      const { error } = await supabase
        .from("Profile_user")
        .update({ foto_profil: imageUrl })
        .eq("user_id", userId);

      if (error) {
        console.error("Gagal update profile:", error.message);
      } else {
        setPreview(imageUrl); // Update preview
        alert("Foto profil berhasil diperbarui!");
      }
    }
  };
  function useFetchByUserId() {
    const [data, setData] = useState({
      dataProfileUser: null,
      DataPendidikan: null,
      work_experiences: null,
      Projek: null,
      Kursus: null,
      Organisasi: null,
      Sertifikasi: null,
      Penghargaan: null,
    });

    const [loading, setLoading] = useState(true);

    useEffect(() => {
      let profileSub,
        DataPendidikanSub,
        work_experiencesSub,
        PenghargaanSub,
        SertifikasiSub,
        ProjekSub,
        OrganisasiSub,
        KursusSub;
      let isMounted = true;

      const fetchData = async () => {
        setLoading(true);
        try {
          const userId = await getCurrentUserId();
          if (!userId) throw new Error("User ID tidak ditemukan.");

          const [
            profileRes,
            deskPendidikanRes,
            work_experiencesRes,
            PenghargaanRes,
            SertifikasiRes,
            ProjekRes,
            OrganisasiRes,
            KursusRes,
          ] = await Promise.all([
            fetchByUserId(userId, "Profile_user"),
            fetchByUserId(userId, "educations"),
            fetchByUserId(userId, "work_experiences"),
            fetchByUserId(userId, "Projek"),
            fetchByUserId(userId, "Kursus"),
            fetchByUserId(userId, "Organisasi"),
            fetchByUserId(userId, "Sertifikasi_Perusahaan"),
            fetchByUserId(userId, "Penghargaan"),
          ]);

          if (isMounted) {
            setData({
              dataProfileUser: profileRes?.[0] || null,
              DataPendidikan: deskPendidikanRes || [],
              Kursus: KursusRes || [],
              Penghargaan: PenghargaanRes || [],
              Sertifikasi: SertifikasiRes || [],
              Projek: ProjekRes || [],
              work_experiences: work_experiencesRes || [],
              Organisasi: OrganisasiRes || [],
            });
          }
        } catch (err) {
          console.error("Gagal fetch data:", err.message);
        } finally {
          if (isMounted) setLoading(false);
        }
      };

      const setupRealtime = async () => {
        const userId = await getCurrentUserId();
        if (!userId) return;

        // Setiap tabel harus disubscribe hanya sekali
        profileSub = subscribeToTable("Profile_user", userId, fetchData);
        DataPendidikanSub = subscribeToTable("educations", userId, fetchData);
        work_experiencesSub = subscribeToTable(
          "work_experiences",
          userId,
          fetchData
        );
        PenghargaanSub = subscribeToTable("Penghargaan", userId, fetchData);
        SertifikasiSub = subscribeToTable(
          "Sertifikasi_Perusahaan",
          userId,
          fetchData
        );
        ProjekSub = subscribeToTable("Projek", userId, fetchData);
        OrganisasiSub = subscribeToTable("Organisasi", userId, fetchData);
        KursusSub = subscribeToTable("Kursus", userId, fetchData);
      };

      fetchData();
      setupRealtime();

      return () => {
        isMounted = false;
        if (profileSub) supabase.removeChannel(profileSub);
        if (DataPendidikanSub) supabase.removeChannel(DataPendidikanSub);
        if (work_experiencesSub) supabase.removeChannel(work_experiencesSub);
        if (PenghargaanSub) supabase.removeChannel(PenghargaanSub);
        if (SertifikasiSub) supabase.removeChannel(SertifikasiSub);
        if (ProjekSub) supabase.removeChannel(ProjekSub);
        if (OrganisasiSub) supabase.removeChannel(OrganisasiSub);
        if (KursusSub) supabase.removeChannel(KursusSub);
      };
    }, []);

    return { ...data, loading };
  }
  const {
    dataProfileUser,
    DataPendidikan,
    work_experiences,
    Projek,
    Kursus,
    Organisasi,
    Sertifikasi,
    Penghargaan,
    loading,
  } = useFetchByUserId();
  if (loading) return <LoadingOverlay />;
  return (
    <div className="gap-8 grid grid-cols-1 md:grid-cols-3 bg-transparent mx-auto px-4 py-8 max-w-[1440px] min-h-screen font-sans text-gray-900">
      {/* MAIN LEFT + CENTER COLUMN */}
      <main className="space-y-6 md:col-span-2">
        {/* Profile Header */}
        <section className="flex md:flex-row flex-col gap-6 bg-white shadow p-6 rounded-lg">
          {/* Profile Image */}
          <div className="flex-shrink-0">
            <img
              src={
                preview ||
                dataProfileUser?.foto_profil ||
                "https://via.placeholder.com/150?text=Profile"
              }
              alt="Foto Profile Belum Anda isi"
              onClick={handleImageClick}
              className="hover:opacity-80 shadow-lg border-4 border-white rounded-full w-32 h-32 object-cover transition duration-200 cursor-pointer"
            />
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              ref={fileInputRef}
              style={{ display: "none" }}
            />
          </div>
          {/* Profile Info */}
          <div className="flex flex-col flex-grow justify-center md:text-left text-center">
            <h1 className="mb-1 font-semibold text-2xl">
              {dataProfileUser?.Nama_Perusahaan ||
                "Nama perusahaan belum anda Isi "}
            </h1>{" "}
            {/* Ganti dengan data dari user */}
            <p className="mb-2 font-medium text-gray-600 text-sm">
              CEO : {dataProfileUser?.nama || " nama belum anda Isi"}{" "}
            </p>
            <p className="mb-2 font-medium text-gray-600 text-sm">
              {dataProfileUser?.Moto_Profesional ||
                " Moto Profesional belum anda Isi"}{" "}
            </p>
            <p className="mb-1 max-w-lg text-gray-600 text-sm">
              Website URL :{" "}
              <a
                href={dataProfileUser?.Website_Perusahaan}
                className="text-blue-500 underline cursor-pointer"
              >
                {" "}
                {dataProfileUser?.Nama_Perusahaan ||
                  " Website Perusahaan belum anda Isi"}{" "}
              </a>
            </p>
            <p className="mb-4 max-w-lg text-gray-600 text-sm">
              {" "}
              {dataProfileUser?.Lokasi || " Lokasi belum anda Isi"} |{" "}
              {dataProfileUser?.Nomor_Telepon_Perusahaan ||
                " Nomor_Telepon_Perusahaan belum anda Isi"}{" "}
            </p>
            {/* Buttons */}
            <div className="flex flex-wrap justify-center md:justify-start gap-3">
              <button
                type="button"
                className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-md font-semibold text-white text-sm transition"
                aria-label="Set up a contact with Username"
                onClick={() => setIsOpen(true)}
                variant="gradient"
              >
                <span>Tambah Bagian Profile </span>
              </button>

              <button
                type="button"
                className="flex items-center space-x-2 bg-blue-100 hover:bg-blue-200 px-4 py-2 rounded-md font-semibold text-blue-700 text-sm transition"
                aria-label="Send a message to Username"
                onClick={() => setIs2Open(true)}
              >
                <span>Edit Profile</span>
              </button>
              <button
                type="button"
                className="flex items-center space-x-2 bg-gray-200 hover:bg-gray-300 px-4 py-2 rounded-md font-semibold text-gray-700 text-sm transition"
                aria-label="More actions"
                onClick={() => setmodalInformasiKontakOpen(true)}
                variant="gradient"
              >
                <SumberInformasiDropdown />
              </button>
            </div>
          </div>
        </section>
        {/* General Information */}
        <section className="bg-white shadow p-4 rounded-lg">
          <h2 className="mb-2 font-semibold text-lg">Disarankan Untuk Anda </h2>
          <span className="flex justify-baseline mb-2">
            <p className="mt-1 mr-2 text-gray-500">
              <AiFillEye />
            </p>
            <h4 className="mt-0 mb-2 font-semibold text-gray-500"> Pribadi</h4>
          </span>
          <div className="flex justify-between text-gray-600">
            <span className="flex justify-baseline">
              <p className="mt-1 mr-2 text-500 text-3xl">
                {" "}
                <AiOutlineUsergroupAdd />
              </p>
              <p className="mt-1 text-gray-700 text-sm">112 Kunjungan Profil</p>
            </span>
            <span className="flex justify-baseline">
              <p className="mt-1 mr-2 text-gray-400 text-3xl">
                {" "}
                <BsFillBarChartFill />{" "}
              </p>
              <p className="mt-1 text-gray-700 text-sm">0 Tanyangan Posting</p>
            </span>
            <span className="flex justify-baseline">
              <p className="mt-1 mr-2 text-gray-600 text-3xl">
                {" "}
                <BiSearchAlt />
              </p>
              <p className="mt-1 text-gray-600 text-sm">
                3 Tampilan dalam hasil pencarian
              </p>
            </span>
          </div>
        </section>
        {/* MODAL 2 */}
        <EditProfile
          modal2isOpen={modal2IsOpen}
          onCancel={() => setIs2Open(false)}
          onSaved={() => {
            toast.success("Data berhasil disimpan!");
            setActiveForm(null);
            navigate("/ProfilGuest");
          }}
        />
        {/* Actions */}
        <section className="bg-white shadow p-4 rounded-lg">
          <span className="flex justify-between">
            <h2 className="mb-2 font-semibold text-lg">Aktivitas </h2>
            <button
              type="button"
              className="flex items-center bg-purple-200 hover:bg-purple-300 px-4 py-2 rounded-md font-semibold text-gray-800 text-sm transition"
              aria-label="Tambah Aktivitas"
            >
              Tambah Aktivitas
            </button>
          </span>

          <p className="mb-4 text-gray-700 text-sm">1234 Pengikut</p>
          <p className="mb-4 text-gray-700 text-sm">
            Anda belum memposting Posting. Yang Anda bagikan akan ditampilkan di
            sini
          </p>
          <button
            type="button"
            onClick={() => setShowMoreActivities(!showMoreActivities)}
            className="flex items-center space-x-1 rounded focus:outline-none focus:ring-2 focus:ring-purple-500 font-medium text-purple-600 hover:underline"
            aria-expanded={showMoreActivities}
          >
            <span>Lihat Semua Aktivitas</span>
          </button>
          {showMoreActivities && (
            <p className="mt-2 text-gray-600 text-sm">
              {/* Additional activities details could be inserted here */}
              This is additional activity information shown after clicking Show
              all activities.
            </p>
          )}
        </section>
        {/* Work Experiences */}
        <section className="space-y-6 bg-white shadow p-4 rounded-lg">
          <h2 className="mb-2 font-semibold text-lg">Work Experiences</h2>
          {/* Experience 1 */}
          <div className="flex items-start space-x-4">
            <div className="flex flex-shrink-0 justify-center items-center bg-yellow-500 rounded-full w-10 h-10 font-bold text-white text-lg select-none">
              {/* Could use an icon here */}F
            </div>
            <div>
              <h3 className="font-semibold text-md">
                Freelance UX/UI designer
              </h3>
              <p className="text-gray-600 text-sm">
                Lorem ipsum &nbsp;
                <span className="font-semibold text-purple-600 underline cursor-pointer">
                  Lorem ipsum
                </span>
              </p>
              <p className="mt-1 text-gray-500 text-xs">
                Jun 2022 — Present &nbsp;{" "}
                <span className="text-purple-500 underline cursor-pointer">
                  1yr 02 mos
                </span>
              </p>
              <p className="mt-1 text-gray-700 text-sm">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed
                dapibus eros eu vehicula interdum. Cum soc utricies massa.
                Curabitur rutrum diam id consequat consequat.
              </p>
            </div>
          </div>

          {/* Experience 2 */}
          <div className="flex items-start space-x-4">
            <div className="flex flex-shrink-0 justify-center items-center bg-purple-600 rounded-full w-10 h-10 font-bold text-white text-lg select-none">
              U
            </div>
            <div>
              <h3 className="font-semibold text-md">UX/UI designer</h3>
              <p className="text-gray-600 text-sm">
                Lorem ipsum &nbsp;
                <span className="font-semibold text-purple-600 underline cursor-pointer">
                  Lorem ipsum
                </span>
              </p>
              <p className="mt-1 text-gray-500 text-xs">
                Jun 2022 — Present &nbsp;{" "}
                <span className="text-purple-500 underline cursor-pointer">
                  3 mos
                </span>
              </p>
              <p className="mt-1 text-gray-700 text-sm">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed
                dapibus eros eu vehicula interdum.
              </p>
            </div>
          </div>
        </section>
        {/* Skills */}
        <section className="space-y-3 bg-white shadow p-4 rounded-lg">
          <h2 className="mb-2 font-semibold text-lg">Mitra Kerja </h2>
          <ul className="space-y-1 max-w-xl text-gray-700 text-sm list-disc list-inside">
            <li>PT JNSTECH</li>
            <li>PT ELSHATECH</li>
            <li>PT FAIZTECH</li>
            {showMoreSkills && (
              <>
                <li>Lorem ipsum dolor sit extra 1</li>
                <li>Lorem ipsum dolor sit extra 2</li>
              </>
            )}
          </ul>
          <button
            type="button"
            onClick={() => setShowMoreSkills(!showMoreSkills)}
            className="flex items-center space-x-1 rounded focus:outline-none focus:ring-2 focus:ring-purple-500 font-medium text-purple-600 hover:underline"
            aria-expanded={showMoreSkills}
          >
            <span>
              {showMoreSkills ? "Show less skills" : "Show all skills"}
            </span>
          </button>
        </section>

        {/* Modal Overlay */}
        <Modal
          isOpen={modalIsOpen}
          onRequestClose={() => setIsOpen(false)}
          className="outline-none"
          overlayClassName="fixed inset-0 bg-black/50 flex items-center justify-center "
        >
          <div className="bg-white shadow-lg rounded-lg w-full min-w-[400px] max-w-2xl">
            {/* Header */}
            <div className="flex justify-between items-center p-4 border-b w-[600px]">
              <h1 className="font-semibold text-lg">Tambahkan ke profil</h1>
              <button
                className="font-light text-2xl"
                onClick={() => setIsOpen(false)}
              >
                &times;
              </button>
            </div>
            {/* Konten Modal */}
            <div className="w-full">
              {!activeForm && (
                <>
                  {/* Inti Section */}
                  <div className="border-b">
                    <button
                      className="flex justify-between items-center p-4 w-full"
                      onClick={() => setIntiOpen(!isIntiOpen)}
                    >
                      <span className="font-semibold">Inti</span>
                      {isIntiOpen ? <BsChevronUp /> : <BsChevronDown />}
                    </button>

                    <div
                      className={`transition-all duration-500 ease-in-out overflow-hidden px-4 ${
                        isIntiOpen ? "py-4" : "h-0 py-0"
                      }`}
                    >
                      <p className="mb-4 text-gray-600 text-sm">
                        Mari mulai dari yang mendasar. Mengisi bagian ini akan
                        membantu Anda ditemukan oleh perekrut dan orang yang
                        mungkin Anda kenal
                      </p>
                      <ul className="space-y-3 font-medium text-blue-700 text-sm">
                        <li
                          className="pt-2 border-t cursor-pointer"
                          onClick={() => setActiveForm("tentang")}
                        >
                          Tambahkan tentang
                        </li>

                        <li
                          className="pt-2 border-t cursor-pointer"
                          onClick={() => setActiveForm("pendidikan")}
                        >
                          Tambahkan Pendidikan
                        </li>

                        <li
                          className="pt-2 border-t cursor-pointer"
                          onClick={() => setActiveForm("work_experiences")}
                        >
                          Tambahkan Pengalaman Kerja
                        </li>
                      </ul>
                    </div>
                  </div>

                  {/* Direkomendasikan */}
                  <div className="p-4 border-b">
                    <button
                      className="flex justify-between items-center w-full"
                      onClick={() => setSorotanOpen(!isSorotanOpen)}
                    >
                      <span className="font-semibold">Sorotan Perusahaan</span>
                      {isSorotanOpen ? <BsChevronUp /> : <BsChevronDown />}
                    </button>
                    <div
                      className={`transition-all duration-500 ease-in-out overflow-hidden px-2 ${
                        isSorotanOpen ? "max-h-[500px] py-4" : "max-h-0 py-0"
                      }`}
                    >
                      <ul className="space-y-3 font-medium text-blue-700 text-sm">
                        <li
                          className="pt-2 border-t cursor-pointer"
                          onClick={() => setActiveForm("penghargaan")}
                        >
                          Tambah Penghargaan
                        </li>

                        <li
                          className="pt-2 border-t cursor-pointer"
                          onClick={() => setActiveForm("sertifikasi")}
                        >
                          Tambah Sertifikasi
                        </li>
                        <li
                          className="pt-2 border-t cursor-pointer"
                          onClick={() => setActiveForm("Organisasi")}
                        >
                          Tambah Organisasi
                        </li>
                      </ul>
                    </div>
                  </div>

                  {/* Informasi Lainnya */}
                  <div className="p-4">
                    <button
                      className="flex justify-between items-center w-full"
                      onClick={() => setInfoLainOpen(!isInfoLainOpen)}
                    >
                      <span className="font-semibold">Informasi Lainnya</span>
                      {isInfoLainOpen ? <BsChevronUp /> : <BsChevronDown />}
                    </button>
                    <div
                      className={`transition-all duration-500 ease-in-out overflow-hidden px-2 ${
                        isInfoLainOpen ? "max-h-[500px] py-4" : "max-h-0 py-0"
                      }`}
                    >
                      <ul className="space-y-3 font-medium text-blue-700 text-sm">
                        <li
                          className="pt-2 border-t cursor-pointer"
                          onClick={() => setActiveForm("Kursus")}
                        >
                          Tambahkan Kursus
                        </li>
                        <li
                          className="pt-2 border-t cursor-pointer"
                          onClick={() => setActiveForm("Projek")}
                        >
                          Tambahkan Projek
                        </li>
                        {/* <li
                                  className="pt-2 border-t cursor-pointer"
                                  onClick={() => setActiveForm("StrukturOrganisasi")}
                                >
                                  Struktur Organisasi
                                </li> */}
                      </ul>
                    </div>
                  </div>
                </>
              )}
              {/* ACTIVE FORM BAGIAN INTI  */}

              {/* Form  Tentang */}
              {activeForm === "tentang" && (
                <FormTentang
                  onCancel={() => setActiveForm(null)}
                  onSaved={() => {
                    toast.success("Data berhasil disimpan!");
                    setActiveForm(null);
                    navigate("/ProfilGuest");
                  }}
                />
              )}

              {/* Form  FormPendidikan */}
              {activeForm === "pendidikan" && (
                <FormPendidikan
                  onCancel={() => setActiveForm(null)}
                  onSaved={() => {
                    toast.success("Data berhasil disimpan!");
                    setActiveForm(null);
                    navigate("/ProfilGuest");
                  }}
                />
              )}
              {/* Form  Form Layanan */}
              {activeForm === "work_experiences" && (
                <FormWorkExperience
                  onCancel={() => setActiveForm(null)}
                  onSaved={() => {
                    toast.success("Data berhasil disimpan!");
                    setActiveForm(null);
                    navigate("/ProfilGuest");
                  }}
                />
              )}

              {/* ACTIVE FORM BAGIAN SOROTAN PERUSAHAAN  */}
              {/* Form  penghargaan */}
              {activeForm === "penghargaan" && (
                <FormPenghargaan
                  onCancel={() => setActiveForm(null)}
                  onSaved={() => {
                    toast.success("Data berhasil disimpan!");
                    setActiveForm(null);
                    navigate("/ProfilGuest");
                  }}
                />
              )}

              {/* Form  sertifikat  */}
              {activeForm === "sertifikasi" && (
                <FormSertifikasi
                  onCancel={() => setActiveForm(null)}
                  onSaved={() => {
                    toast.success("Data berhasil disimpan!");
                    setActiveForm(null);
                    navigate("/ProfilGuest");
                  }}
                />
              )}
              {/* Form  patner client */}
              {activeForm === "Organisasi" && (
                <FormOrganisasi
                  onCancel={() => setActiveForm(null)}
                  onSaved={() => {
                    toast.success("Data berhasil disimpan!");
                    setActiveForm(null);
                    navigate("/ProfilGuest");
                  }}
                />
              )}

              {/*  =================================================== */}
              {/* ACTIVE FORM INFORMASI LAINNYA  */}
              {/* Form  Legalitas */}
              {activeForm === "Kursus" && (
                <FormKursus
                  onCancel={() => setActiveForm(null)}
                  onSaved={() => {
                    toast.success("Data berhasil disimpan!");
                    setActiveForm(null);
                    navigate("/ProfilGuest");
                  }}
                />
              )}
              {activeForm === "Projek" && (
                <FormProjek
                  onCancel={() => setActiveForm(null)}
                  onSaved={() => {
                    toast.success("Data berhasil disimpan!");
                    setActiveForm(null);
                    navigate("/ProfilGuest");
                  }}
                />
              )}
            </div>
          </div>
        </Modal>

        {/* Interests */}
        <section className="bg-white shadow p-4 rounded-lg">
          <h2 className="mb-2 font-semibold text-lg">Karyawan</h2>

          <div className="gap-4 grid grid-cols-1 sm:grid-cols-2">
            {/* Interest 1 */}
            <div className="flex items-center gap-4 bg-gray-100 p-3 rounded-md">
              <img
                src="https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/1fac6b19-964c-4688-a6af-d83a5272d56d.png"
                alt="Company interest image showing Lorem ipsum dolor sit"
                className="flex-shrink-0 rounded-md w-20 h-16 object-cover"
                onError={(e) => {
                  e.target.src =
                    "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/200f4ef2-87cb-48e9-8f28-b0debc5048af.png";
                }}
              />
              <div className="flex flex-col">
                <span className="mb-1 font-semibold text-gray-900 text-sm">
                  Lorem ipsum dolor sit
                </span>
                <span className="mb-1 text-gray-600 text-xs">
                  10,258 followers
                </span>
                <button className="bg-white hover:bg-gray-200 px-3 py-1 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 text-gray-700 text-xs transition">
                  Tracking
                </button>
              </div>
            </div>

            {/* Interest 2 */}
            <div className="flex items-center gap-4 bg-gray-100 p-3 rounded-md">
              <img
                src="https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/7d840139-ac30-482b-bc84-1cb0d7a8fb43.png"
                alt="Company interest image showing Lorem ipsum dolor sit"
                className="flex-shrink-0 rounded-md w-20 h-16 object-cover"
                onError={(e) => {
                  e.target.src =
                    "https://placehold.co/80x60?text=No+Image&bg=cccccc&fg=666666";
                }}
              />
              <div className="flex flex-col">
                <span className="mb-1 font-semibold text-gray-900 text-sm">
                  Lorem ipsum dolor sit
                </span>
                <span className="mb-1 text-gray-600 text-xs">
                  10,258 followers
                </span>
                <button className="bg-white hover:bg-gray-200 px-3 py-1 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 text-gray-700 text-xs transition">
                  Tracking
                </button>
              </div>
            </div>
          </div>
          <button
            type="button"
            className="flex items-center space-x-1 mt-3 rounded focus:outline-none focus:ring-2 focus:ring-purple-500 font-medium text-purple-600 hover:underline"
          >
            <span>Lihat Semua</span>
          </button>
        </section>
      </main>

      {/* RIGHT SIDEBAR */}
      <aside className="space-y-6">
        {/* Top Image */}
        <div className="rounded-lg w-full h-44 overflow-hidden">
          <img
            src="https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/123b1c49-66bc-4341-a2ad-ad448721d863.png"
            alt="Woman wearing glasses and jacket working on laptop in coffee shop"
            className="w-full h-full object-cover"
            onError={(e) => {
              e.target.src =
                "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/fdd55b1d-c6fb-4a5b-acf1-4cf54e2b4da7.png";
            }}
          />
        </div>
        {/* Other members also viewed */}
        <section className="bg-white shadow p-4 rounded-lg">
          <h3 className="mb-3 font-semibold text-lg">
            Other members also viewed
          </h3>
          <ul className="space-y-4 max-h-80 overflow-y-auto">
            {(showMorePeople ? otherMembers : otherMembers.slice(0, 3)).map(
              (member, idx) => (
                <li
                  key={member.id}
                  className="flex justify-between items-center"
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={member.img}
                      alt={`${member.name} profile picture`}
                      className="flex-shrink-0 rounded-full w-10 h-10 object-cover"
                      onError={(e) => {
                        e.target.src =
                          "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/6c96bb53-6ace-4e30-9c4e-bead343347ad.png";
                      }}
                    />
                    <div>
                      <p className="font-semibold text-sm">{member.name}</p>
                      <p className="text-gray-600 text-xs">{member.info}</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    className="flex items-center gap-1 bg-white hover:bg-gray-100 px-2 py-1 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 text-gray-700 text-xs transition"
                    aria-label={`Send message or set up contact with ${member.name}`}
                  >
                    {idx % 2 === 0 ? (
                      <>
                        <span className="text-sm material-icons">
                          mail_outline
                        </span>{" "}
                        send a message
                      </>
                    ) : (
                      <>
                        <span className="text-sm material-icons">
                          person_add
                        </span>{" "}
                        To set up a contact
                      </>
                    )}
                  </button>
                </li>
              )
            )}
          </ul>
          <button
            type="button"
            className="flex items-center space-x-1 mt-3 rounded focus:outline-none focus:ring-2 focus:ring-purple-500 font-medium text-purple-600 hover:underline"
            onClick={() => setShowMorePeople(!showMorePeople)}
            aria-expanded={showMorePeople}
          >
            <span>{showMorePeople ? "Collapse" : "Expand"}</span>
            <span className="text-base material-icons">
              {showMorePeople ? "expand_less" : "expand_more"}
            </span>
          </button>
        </section>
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
        ;{/* You may like these courses */}
        <section className="bg-white shadow p-4 rounded-lg">
          <h3 className="mb-4 font-semibold text-lg">
            You may like these courses
          </h3>
          <ul className="space-y-4">
            {courses.map((course) => (
              <li
                key={course.id}
                className="flex items-center gap-3 hover:bg-gray-100 p-2 rounded-md transition cursor-pointer"
              >
                <img
                  src={course.img}
                  alt={`Course preview thumbnail for ${course.title}`}
                  className="flex-shrink-0 rounded-md w-28 h-16 object-cover"
                  onError={(e) => {
                    e.target.src =
                      "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/65d2f115-3041-4ed3-9aa7-e9d9e83f0782.png";
                  }}
                />
                <div className="flex flex-col flex-grow">
                  <p className="font-semibold text-gray-800 text-sm">
                    {course.title}
                  </p>
                  <p className="text-gray-600 text-xs">{course.views}</p>
                </div>
                <button
                  type="button"
                  aria-label={`Play course ${course.title}`}
                  className="flex justify-center items-center bg-purple-600 hover:bg-purple-700 rounded-full focus:outline-none focus:ring-2 focus:ring-purple-500 w-8 h-8 text-white transition"
                >
                  <span className="text-lg select-none material-icons">
                    play_arrow
                  </span>
                </button>
              </li>
            ))}
          </ul>
          <a
            href="#"
            className="inline-block mt-3 font-semibold text-purple-600 hover:underline"
          >
            SEE ALL RECOMMENDATIONS
          </a>
        </section>
      </aside>
    </div>
  );
}
