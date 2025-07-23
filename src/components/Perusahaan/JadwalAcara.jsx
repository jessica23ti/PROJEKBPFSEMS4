import { useState, React } from "react";
import { getCurrentUserId } from "../../../model/userModel.js"; //  ini cara importnya
import { useNavigate } from "react-router-dom";
import { supabase } from "../../../supabaseClient.js";
import { toast } from "react-toastify";
export default function JadwalAcara({
  handleCloseModal,
  setActiveForm,
  onSaved,
}) {
  const [images, setImages] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false); // loading state
  const navigate = useNavigate(); //deklarasi navigate

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);
    const imageUrls = files.map((file) => ({
      file,
      preview: URL.createObjectURL(file),
    }));
    setImages((prev) => [...prev, ...imageUrls]);
  };
  const handleRemoveImage = (indexToRemove) => {
    setImages((prev) => prev.filter((_, index) => index !== indexToRemove));
  };
  const [formData, setFormData] = useState({
    nama_acara: "",
    deskripsi: "",
    tanggal_mulai: "",
    tanggal_berakhir: "",
    waktu_mulai: "",
    waktu_akhir: "",
    path_picture: "",
  });

  const handleChange = (e) => {
    //ketika ada perbahan di input
    const { name, value } = e.target;
    // console.log("Name:", name, "Value:", value);
    setFormData({ ...formData, [name]: value });
    console.log(formData.tanggal_berakhir);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const userId = await getCurrentUserId(); // ambil ID user yang login
      console.log("User ID dari Supabase Auth:", userId);

      const uploadedImageUrls = [];

      // 1. Upload semua gambar ke Supabase Storage
      for (const image of images) {
        const file = image.file;
        const filePath = `jadwal/${Date.now()}-${file.name}`; // bikin nama unik

        const { data, error } = await supabase.storage
          .from("gambar-jadwal") // nama bucket
          .upload(filePath, file);

        if (error) throw error;

        // 2. Ambil URL public gambar
        const {
          data: { publicUrl },
        } = supabase.storage.from("gambar-jadwal").getPublicUrl(filePath);

        uploadedImageUrls.push(publicUrl); // masukkan ke array
      }

      // 3. Simpan semua data ke tabel JadwalAcara
      const { error: insertError } = await supabase.from("JadwalAcara").insert({
        // user_id: userId,
        nama_acara: formData.nama_acara,
        deskripsi: formData.deskripsi,
        tanggal_mulai: formData.tanggal_mulai,
        tanggal_berakhir: formData.tanggal_berakhir,
        waktu_mulai: formData.waktu_mulai,
        waktu_akhir: formData.waktu_akhir,
        path_picture: uploadedImageUrls, // simpan semua URL gambar
      });

      if (insertError) throw insertError;

      // 4. Redirect atau sukses
      navigate("/DashboardPerusahaan/profile");
      onSaved(); //  panggil callback sukses
    } catch (err) {
      toast.error(err.message || "Gagal menyimpan data!");
      console.error("ERROR SAAT SIMPAN:", err);
      setError(err.message || "Gagal menyimpan acara");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <section
        className="bg-white shadow-lg px-7 rounded-xl max-h-[85vh] overflow-y-auto modal"
        role="dialog"
        aria-modal="true"
      >
        <header className="modal-header">
          <div className="flex justify-between">
            <div className="w-52 user-name">Jadwal Acara</div>
            {error && (
              <div className="bg-red-100 mt-4 p-2 rounded w-full text-red-700 text-sm">
                <b> !!! </b> {error}
              </div>
            )}
          </div>

          <button
            className="close-btn"
            onClick={handleCloseModal}
            aria-label="Close modal"
          >
            ×
          </button>
        </header>

        <div className="px-6 w-full">
          {/* Padding horizontal biar rapi */}
          <form className="w-full" onSubmit={handleSubmit}>
            <div className="flex flex-col items-center bg-white mt-3 py-5 border border-gray-800 rounded-xl">
              <input
                type="file"
                multiple
                accept="image/*"
                onChange={handleImageChange}
                className="mt-2 ml-17 border-none text-sm"
                name="images"
              />
              <div className="flex flex-wrap justify-center gap-2 mt-2">
                {images.map((img, index) => (
                  <div key={index} className="relative w-24 h-24">
                    <img
                      src={img.preview}
                      alt={`Gambar ${index + 1}`}
                      className="rounded w-full h-full object-cover"
                    />
                    <button
                      type="button"
                      onClick={() => handleRemoveImage(index)}
                      className="top-0 right-0 absolute flex justify-center items-center bg-blue-500 hover:bg-red-700 rounded-full w-5 h-5 text-white text-xs"
                      aria-label="Hapus gambar"
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            </div>
            <label className="block mt-1 mb-1 font-medium text-gray-700 text-sm">
              Nama Acara
            </label>
            <input
              type="text"
              name="nama_acara"
              placeholder=" CSIRT WORKSHOP CYBER SECURITY"
              className="p-2 border rounded-md focus:outline-none focus:ring focus:ring-blue-300 w-full text-sm resize-none"
              onChange={handleChange}
            />
            <label className="block mt-1 mb-1 font-medium text-gray-700 text-sm">
              Deskripsi
            </label>
            <input
              type="text"
              placeholder="This program is celebrated by CSRIT"
              name="deskripsi"
              className="p-2 border rounded-md focus:outline-none focus:ring focus:ring-blue-300 w-full text-sm resize-none"
              onChange={handleChange}
            />
            <div className="flex gap-x-2 py-2">
              <div className="w-1/2">
                <label className="block mb-1 font-medium text-gray-700 text-sm">
                  Tanggal Mulai
                </label>
                <input
                  type="date"
                  className="p-2 border rounded-md focus:outline-none focus:ring focus:ring-blue-300 w-full text-sm resize-none"
                  name="tanggal_mulai"
                  onChange={handleChange}
                />
              </div>
              <div className="w-1/2">
                <label className="block mb-1 font-medium text-gray-700 text-sm">
                  Waktu Mulai
                </label>
                <input
                  type="time"
                  className="p-2 border rounded-md focus:outline-none focus:ring focus:ring-blue-300 w-full text-sm resize-none"
                  name="waktu_mulai"
                  onChange={handleChange}
                />
              </div>
            </div>
            <div className="flex gap-x-2 py-2">
              <div className="w-1/2">
                <label className="block mb-1 font-medium text-gray-700 text-sm">
                  Tanggal Berakhir
                </label>
                <input
                  type="date"
                  placeholder="14/07/2025"
                  className="p-2 border rounded-md focus:outline-none focus:ring focus:ring-blue-300 w-full text-sm resize-none"
                  name="tanggal_berakhir"
                  onChange={handleChange}
                />
              </div>
              <div className="w-1/2">
                <label className="block mb-1 font-medium text-gray-700 text-sm">
                  Waktu Berakhir
                </label>
                <input
                  type="time"
                  placeholder="14/07/2025"
                  className="p-2 border rounded-md focus:outline-none focus:ring focus:ring-blue-300 w-full text-sm resize-none"
                  name="waktu_akhir"
                  onChange={handleChange}
                />
              </div>
            </div>
            <footer className="post-footer">
              <button
                className="post-button"
                onClick={() => {
                  setActiveForm("AktivitasModal");
                }}
                aria-label="Save event"
              >
                Back
              </button>
              <button
                className="post-button"
                // onClick={() => {
                //   console.log("Jadwal acara saved");
                // }}
                aria-label="Save event"
                type="submit"
              >
                Save Event
              </button>
            </footer>
          </form>
        </div>
      </section>
    </>
  );
}
