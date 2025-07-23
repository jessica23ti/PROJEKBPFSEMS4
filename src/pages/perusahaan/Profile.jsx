import { useState, useEffect, useMemo } from "react";
import Modal from "react-modal";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
// Icons (gabung berdasarkan library)
import { BsChevronUp, BsChevronDown } from "react-icons/bs";
import {
  // FormStrukturOrganisasi,
  FormLegalitas,
} from "../../components/Perusahaan/FormInti/FormLegalitas";
import {
  FormPendidikan,
  FormTentang,
  FormLayanan,
} from "../../components/Perusahaan/FormInti/FormTentang";
import {
  FormPatnerClient,
  FormPenghargaan,
  FormSertifikasi,
} from "../../components/Perusahaan/FormInti/FormSorotanPerusahaan";
import PerusahaanSejenis from "../../components/Perusahaan/PerusahaanSejenis";
import FollowersPerusahaan from "../../components/Perusahaan/FollowersPerusahaan";
import Karyawan from "../../components/Perusahaan/Karyawan";
import SumberInformasiDropdown from "../../components/Perusahaan/SumberInformasiDropdown";
import { useRef } from "react";
import EditProfile from "../../components/Perusahaan/EditProfile";
import Aktivitas from "../../components/Perusahaan/Aktivitas";
import {
  fetchByUserId,
  getCurrentUserId,
  uploadImageToSupabase,
  subscribeToTable,
} from "../../../model/userModel";
import { supabase } from "../../../supabaseClient";
import GeneralInformation from "../../components/Perusahaan/UI_Profile_Perusahaan/GeneralInformation";
import Tentang from "../../components/Perusahaan/UI_Profile_Perusahaan/Tentang";
import Sejarah_Perusahaan from "../../components/Perusahaan/UI_Profile_Perusahaan/Sejarah_Perusahaan";
export default function Profile() {
  const [isIntiOpen, setIntiOpen] = useState(true);
  const [isInfoLainOpen, setInfoLainOpen] = useState(false);
  const [isSorotanOpen, setSorotanOpen] = useState(false);
  const [activeForm, setActiveForm] = useState(null); // null, 'tentang', 'pendidikan', dll
  const [showMoreActivities, setShowMoreActivities] = useState(false);
  const [showMoreSkills, setShowMoreSkills] = useState(false);
  const [modalIsOpen, setIsOpen] = useState(false);
  const [modal2IsOpen, setIs2Open] = useState(false);
  const [modalAktivitas, setModalAktivitas] = useState(false);
  const [preview, setPreview] = useState(null);
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  function LoadingOverlay() {
    return (
      <div className="z-10 absolute inset-0 flex justify-center items-center bg-white/70 backdrop-blur-sm">
        <div className="border-4 border-indigo-600 border-t-transparent rounded-full w-12 h-12 animate-spin" />
      </div>
    );
  }
  function useFetchByUserId() {
    const [data, setData] = useState({
      dataProfileUser: null,
      deskProfile: null,
      DataSejarahPerusahaan: null,
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
      let profileSub, deskSub, sejarahSub;
      let isMounted = true;

      const fetchData = async () => {
        setLoading(true);
        try {
          const userId = await getCurrentUserId();
          if (!userId) throw new Error("User ID tidak ditemukan.");

          const [profileRes, deskRes, deskSejarah] = await Promise.all([
            fetchByUserId(userId, "Profile_user"),
            fetchByUserId(userId, "Desk_profile_perusahaan"),
            fetchByUserId(userId, "Sejarah_Perusahaan"),
          ]);

          if (isMounted) {
            setData({
              dataProfileUser: profileRes?.[0] || null,
              deskProfile: deskRes?.[0] || null,
              DataSejarahPerusahaan: deskSejarah?.[0] || null,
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

        deskSub = subscribeToTable(
          "Desk_profile_perusahaan",
          userId,
          fetchData
        );
        sejarahSub = subscribeToTable("Sejarah_Perusahaan", userId, fetchData);
      };

      fetchData();
      setupRealtime();

      return () => {
        isMounted = false;
        if (profileSub) supabase.removeChannel(profileSub);
        if (deskSub) supabase.removeChannel(deskSub);
        if (sejarahSub) supabase.removeChannel(sejarahSub);
      };
    }, []);

    return { ...data, loading };
  }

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

  const handleImageClick = () => {
    fileInputRef.current.click(); // klik file input tersembunyi
  };
  const { deskProfile, dataProfileUser, loading, DataSejarahPerusahaan } =
    useFetchByUserId();

  if (loading) return <LoadingOverlay />;
  // if (!dataProfileUser || !deskProfile) return <p>Tidak ada data</p>;

  return (
    <div className="gap-8 grid grid-cols-1 md:grid-cols-3 bg-gray-50 mx-auto px-4 py-8 max-w-[1440px] min-h-screen font-sans text-gray-900">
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
              alt="Foto Profile"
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
                "Nama perusahaan belum tersedia"}
            </h1>{" "}
            {/* Ganti dengan data dari user */}
            <p className="mb-2 font-medium text-gray-600 text-sm">
              CEO : {dataProfileUser?.nama || " nama belum tersedia"}{" "}
            </p>
            <p className="mb-2 font-medium text-gray-600 text-sm">
              {dataProfileUser?.Moto_Profesional ||
                " Moto Profesional belum tersedia"}{" "}
            </p>
            <p className="mb-1 max-w-lg text-gray-600 text-sm">
              Website URL :{" "}
              {dataProfileUser?.Website_Perusahaan ||
                " Website Perusahaan belum tersedia"}{" "}
            </p>
            <p className="mb-4 max-w-lg text-gray-600 text-sm">
              {" "}
              {dataProfileUser?.Lokasi || " Lokasi belum tersedia"} |{" "}
              {dataProfileUser?.Nomor_Telepon_Perusahaan ||
                " Nomor_Telepon_Perusahaan belum tersedia"}{" "}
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
        <GeneralInformation />

        {/* Tentang */}
        {deskProfile && <Tentang data={deskProfile} />}

        {/* Sejarah Perusahaan */}
        {DataSejarahPerusahaan && (
          <Sejarah_Perusahaan data={DataSejarahPerusahaan} />
        )}

        {/* Actions */}
        <section className="bg-white shadow p-4 rounded-lg">
          <span className="flex justify-between">
            <h2 className="mb-2 font-semibold text-lg">Aktivitas </h2>
            <button
              type="button"
              className="flex items-center bg-blue-200 hover:bg-blue-300 text-shadow-white px-4 rounded-md font-semibold text-sm transition"
              aria-label="More actions"
              onClick={() => {
                setModalAktivitas(true);
                setActiveForm("AktivitasModal");
              }}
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
            className="flex items-center space-x-1 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium text-blue-600 hover:underline"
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
              {/* Could use an icon here */}
            </div>
            <div>
              <h3 className="font-semibold text-md">
                Freelance UX/UI designer
              </h3>
              <p className="text-gray-600 text-sm">
                Lorem ipsum &nbsp;
                <span className="font-semibold text-blue-600 underline cursor-pointer">
                  Lorem ipsum
                </span>
              </p>
              <p className="mt-1 text-gray-500 text-xs">
                Jun 2022 — Present &nbsp;{" "}
                <span className="text-blue-500 underline cursor-pointer">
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
            <div className="flex flex-shrink-0 justify-center items-center bg-blue-600 rounded-full w-10 h-10 font-bold text-white text-lg select-none">
              U
            </div>
            <div>
              <h3 className="font-semibold text-md">UX/UI designer</h3>
              <p className="text-gray-600 text-sm">
                Lorem ipsum &nbsp;
                <span className="font-semibold text-blue-600 underline cursor-pointer">
                  Lorem ipsum
                </span>
              </p>
              <p className="mt-1 text-gray-500 text-xs">
                Jun 2022 — Present &nbsp;{" "}
                <span className="text-blue-500 underline cursor-pointer">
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
            className="flex items-center space-x-1 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium text-blue-600 hover:underline"
            aria-expanded={showMoreSkills}
          >
            <span>
              {showMoreSkills ? "Show less skills" : "Show all skills"}
            </span>
          </button>
        </section>
        {/* MODAL 2 */}
        <EditProfile
          modal2isOpen={modal2IsOpen}
          onCancel={() => setIs2Open(false)}
          onSaved={() => {
            toast.success("Data berhasil disimpan!");
            setActiveForm(null);
            navigate("/DashboardPerusahaan/profile");
          }}
        />
        {/* MODAL 3*/}
        <Aktivitas
          modalAktivitas={modalAktivitas}
          setModalAktivitas={setModalAktivitas}
          activeForm={activeForm}
          setActiveForm={setActiveForm}
        />

        {/* MODAL  1 */}

        <Modal
          isOpen={modalIsOpen}
          onRequestClose={() => setIsOpen(false)}
          className="outline-none"
          overlayClassName="fixed inset-0 bg-black/50 flex items-center justify-center"
        >
          <div className="bg-white shadow-lg rounded-lg w-full min-w-[400px] max-w-2xl">
            {/* Header */}
            <div className="flex justify-between items-center p-4 border-b">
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
                        {!deskProfile && (
                          <li
                            className="pt-2 border-t cursor-pointer"
                            onClick={() => setActiveForm("tentang")}
                          >
                            Tambahkan tentang
                          </li>
                        )}
                        {!DataSejarahPerusahaan && (
                          <li
                            className="pt-2 border-t cursor-pointer"
                            onClick={() => setActiveForm("sejarah")}
                          >
                            Tambahkan sejarah perusahaan
                          </li>
                        )}
                        <li
                          className="pt-2 border-t cursor-pointer"
                          onClick={() => setActiveForm("layanan")}
                        >
                          Tambahkan layanan atau produk
                        </li>{" "}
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
                          onClick={() => setActiveForm("partner")}
                        >
                          Tambah Partner/Client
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
                          onClick={() => setActiveForm("legalitas")}
                        >
                          Tambahkan Legalitas Perusahaan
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
                    navigate("/DashboardPerusahaan/profile");
                  }}
                />
              )}

              {/* Form  FormPendidikan */}
              {activeForm === "sejarah" && (
                <FormPendidikan
                  onCancel={() => setActiveForm(null)}
                  onSaved={() => {
                    toast.success("Data berhasil disimpan!");
                    setActiveForm(null);
                    navigate("/DashboardPerusahaan/profile");
                  }}
                />
              )}
              {/* Form  Form Layanan */}
              {activeForm === "layanan" && (
                <FormLayanan
                  onCancel={() => setActiveForm(null)}
                  onSaved={() => {
                    toast.success("Data berhasil disimpan!");
                    setActiveForm(null);
                    navigate("/DashboardPerusahaan/profile");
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
                    navigate("/DashboardPerusahaan/profile");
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
                    navigate("/DashboardPerusahaan/profile");
                  }}
                />
              )}
              {/* Form  patner client */}
              {activeForm === "partner" && (
                <FormPatnerClient
                  onCancel={() => setActiveForm(null)}
                  onSaved={() => {
                    toast.success("Data berhasil disimpan!");
                    setActiveForm(null);
                    navigate("/DashboardPerusahaan/profile");
                  }}
                />
              )}

              {/*  =================================================== */}
              {/* ACTIVE FORM INFORMASI LAINNYA  */}
              {/* Form  Legalitas */}
              {activeForm === "legalitas" && (
                <FormLegalitas
                  onCancel={() => setActiveForm(null)}
                  onSaved={() => {
                    toast.success("Data berhasil disimpan!");
                    setActiveForm(null);
                    navigate("/DashboardPerusahaan/profile");
                  }}
                />
              )}

              {/* Struktur Organisasi 
              {activeForm === "StrukturOrganisasi" && (
                <FormStrukturOrganisasi onCancel={() => setActiveForm(null)} />
              )} */}

              {/*  =================================================== */}
            </div>
          </div>
        </Modal>

        <Karyawan />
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

        <PerusahaanSejenis />

        <FollowersPerusahaan />
      </aside>
    </div>
  );
}
