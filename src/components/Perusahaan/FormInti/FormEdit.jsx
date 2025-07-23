import React, { useState, useEffect } from "react";
import { toast } from "react-toastify";
import { kategoriPenghargaan } from "./KategoriPenghargaan";
import { supabase } from "../../../../supabaseClient";
import {
  getCurrentUserId,
  updateDataSupabase,
} from "../../../../model/userModel";

// Reusable Input Handler
const handleInputChange = (e, setDataForm) => {
  const { name, value, type, files } = e.target;
  const newValue = type === "file" ? files[0] : value;
  setDataForm((prev) => ({ ...prev, [name]: newValue }));
};

// Reusable Image Upload
const uploadImage = async (file, folder, oldPath) => {
  try {
    if (!file) return null;
    if (oldPath) await supabase.storage.from(folder).remove([oldPath]);
    const fileName = `${Date.now()}_${file.name}`;
    const { data, error } = await supabase.storage
      .from(folder)
      .upload(fileName, file);
    if (error) throw error;
    const { data: publicUrlData } = supabase.storage
      .from(folder)
      .getPublicUrl(fileName);
    return { url: publicUrlData.publicUrl, path: fileName };
  } catch (err) {
    console.error("Upload failed:", err);
    return null;
  }
};

// Reusable Form Submit
export const handleSubmitReusable = async ({
  e,
  table,
  formData,
  imageField = null,
  imageFolder = null,
  existingImagePath = null,
  onSuccess,
  onError,
  updateFunction = updateDataSupabase,
}) => {
  e.preventDefault();
  try {
    let updatedForm = { ...formData };

    if (imageField && formData[imageField] instanceof File) {
      const result = await uploadImage(
        formData[imageField],
        imageFolder,
        existingImagePath
      );
      if (result) updatedForm[imageField] = result.url;
    }

    const { data, error } = await updateFunction({
      table,
      formData: updatedForm,
    });

    if (error) throw error;
    onSuccess?.(data);
  } catch (err) {
    console.error("Update failed:", err.message);
    onError?.("Gagal update data. Periksa kembali.");
  }
};
export const FormLayananEdit = ({ onSaved, onCancel, Data }) => {
  const [error, setError] = useState("");
  const [dataForm, setDataForm] = useState({
    id: "",
    Layanan: "",
    Deskripsi_Layanan: "",
    URL: "",
  });

  useEffect(() => {
    if (Data) {
      setDataForm({
        id: Data.id || "",
        Layanan: Data.Layanan || "",
        Deskripsi_Layanan: Data.Deskripsi_Layanan || "",
        URL: Data.URL || "",
      });
    }
  }, [Data]);

  const handleSubmit = (e) => {
    handleSubmitReusable({
      e,
      table: "Layanan",
      formData: dataForm,
      onSuccess: () => onSaved?.(),
      onError: (msg) => setError(msg),
    });
  };

  return (
    <div className="px-6 py-4 w-full">
      <h3 className="mb-2 font-semibold text-gray-800">Form Edit Layanan</h3>
      {error && <p className="mb-3 text-red-500 text-sm">{error}</p>}

      <form className="w-full" onSubmit={handleSubmit}>
        {/* Nama Layanan */}
        <div className="mb-3">
          <label className="block mb-1 font-medium text-gray-700 text-sm">
            Nama Layanan
          </label>
          <input
            type="text"
            name="Layanan"
            placeholder="Contoh: Konsultasi IT, Aplikasi CRM"
            className="p-2 border rounded-md w-full text-sm"
            onChange={(e) => handleInputChange(e, setDataForm)}
            value={dataForm.Layanan}
          />
        </div>

        {/* Deskripsi */}
        <div className="mb-3">
          <label className="block mb-1 font-medium text-gray-700 text-sm">
            Deskripsi
          </label>
          <textarea
            name="Deskripsi_Layanan"
            rows="1"
            placeholder="Contoh: Deskripsi Layanan A"
            className="p-2 border rounded-md w-full text-sm resize-none"
            onChange={(e) => handleInputChange(e, setDataForm)}
            value={dataForm.Deskripsi_Layanan}
          />
        </div>

        {/* URL */}
        <div className="mb-3">
          <label className="block mb-1 font-medium text-gray-700 text-sm">
            Tautan (jika ada)
          </label>
          <input
            type="url"
            name="URL"
            placeholder="https://produk-perusahaan.com"
            className="p-2 border rounded-md w-full text-sm"
            onChange={(e) => handleInputChange(e, setDataForm)}
            value={dataForm.URL}
          />
        </div>

        {/* Tombol */}
        <div className="flex justify-end mt-4">
          <button
            type="button"
            onClick={onCancel}
            className="bg-gray-200 hover:bg-gray-300 mr-2 px-4 py-1 rounded-md text-sm"
          >
            Batal
          </button>
          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 px-4 py-1 rounded-md text-white text-sm"
          >
            Simpan
          </button>
        </div>
      </form>
    </div>
  );
};

// Contoh FormEdit
export const FormPenghargaanEdit = ({ onSaved, onCancel, Data }) => {
  const [error, setError] = useState("");
  const [dataForm, setDataForm] = useState({
    id: "",
    Nama_Penghargaan: "",
    Kategori_Penghargaan: "",
    Deskripsi_Penghargaan: "",
    Penyelenggara: "",
    Tahun: "",
    URL: "",
    image_penghargaan: null,
  });
  const [oldImagePath, setOldImagePath] = useState(null);

  useEffect(() => {
    if (Data) {
      setDataForm({
        id: Data.id || "",
        Nama_Penghargaan: Data.Nama_Penghargaan || "",
        Kategori_Penghargaan: Data.Kategori_Penghargaan || "",
        Deskripsi_Penghargaan: Data.Deskripsi_Penghargaan || "",
        Penyelenggara: Data.Penyelenggara || "",
        Tahun: Data.Tahun || "",
        URL: Data.URL || "",
        image_penghargaan: null,
      });
      if (Data.image_penghargaan) {
        const filename = Data.image_penghargaan.split("/").pop();
        setOldImagePath(filename);
      }
    }
  }, [Data]);

  const handleSubmit = (e) => {
    handleSubmitReusable({
      e,
      table: "Penghargaan",
      formData: dataForm,
      imageField: "image_penghargaan",
      imageFolder: "penghargaan",
      existingImagePath: oldImagePath,
      onSuccess: () => onSaved?.(),
      onError: (msg) => setError(msg),
    });
  };

  return (
    <div className="px-6 w-[500px]">
      {error && <p className="mb-3 text-red-500 text-sm">{error}</p>}

      <form className="w-full" onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="block mb-1 font-medium text-gray-700 text-sm">
            Nama Penghargaan
          </label>
          <input
            type="text"
            name="Nama_Penghargaan"
            className="p-2 border rounded-md w-full text-sm"
            onChange={(e) => handleInputChange(e, setDataForm)}
            value={dataForm.Nama_Penghargaan}
          />
        </div>

        <div className="mb-3">
          <label className="block mb-1 font-medium text-gray-700 text-sm">
            Kategori
          </label>
          <select
            name="Kategori_Penghargaan"
            className="p-2 border rounded-md w-full text-sm"
            onChange={(e) => handleInputChange(e, setDataForm)}
            value={dataForm.Kategori_Penghargaan}
          >
            <option value="">Pilih Kategori</option>
            {kategoriPenghargaan.map((k, i) => (
              <option key={i} value={k}>
                {k}
              </option>
            ))}
          </select>
        </div>

        <div className="mb-3">
          <label className="block mb-1 font-medium text-gray-700 text-sm">
            Deskripsi
          </label>
          <input
            type="text"
            name="Deskripsi_Penghargaan"
            className="p-2 border rounded-md w-full text-sm"
            onChange={(e) => handleInputChange(e, setDataForm)}
            value={dataForm.Deskripsi_Penghargaan}
          />
        </div>

        <div className="mb-3">
          <label className="block mb-1 font-medium text-gray-700 text-sm">
            Penyelenggara
          </label>
          <input
            type="text"
            name="Penyelenggara"
            className="p-2 border rounded-md w-full text-sm"
            onChange={(e) => handleInputChange(e, setDataForm)}
            value={dataForm.Penyelenggara}
          />
        </div>

        <div className="mb-3">
          <label className="block mb-1 font-medium text-gray-700 text-sm">
            Tahun
          </label>
          <input
            type="number"
            name="Tahun"
            className="p-2 border rounded-md w-full text-sm"
            onChange={(e) => handleInputChange(e, setDataForm)}
            value={dataForm.Tahun}
          />
        </div>

        <div className="mb-3">
          <label className="block mb-1 font-medium text-gray-700 text-sm">
            Gambar Baru
          </label>
          <input
            type="file"
            name="image_penghargaan"
            className="p-2 border rounded-md w-full text-sm"
            onChange={(e) => handleInputChange(e, setDataForm)}
          />
        </div>

        <div className="mb-3">
          <label className="block mb-1 font-medium text-gray-700 text-sm">
            URL (Opsional)
          </label>
          <input
            type="url"
            name="URL"
            className="p-2 border rounded-md w-full text-sm"
            onChange={(e) => handleInputChange(e, setDataForm)}
            value={dataForm.URL}
          />
        </div>

        <div className="flex justify-end mt-4 mb-5">
          <button
            type="button"
            onClick={onCancel}
            className="bg-gray-200 hover:bg-gray-300 mr-2 px-4 py-1 rounded-md text-sm"
          >
            Batal
          </button>
          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 px-4 py-1 rounded-md text-white text-sm"
          >
            Simpan
          </button>
        </div>
      </form>
    </div>
  );
};
export const FormSertifikasiEdit = ({ onSaved, onCancel, Data }) => {
  const [error, setError] = useState("");
  const [dataForm, setDataForm] = useState({
    id: "",
    Nama_Sertifikasi: "",
    Lembaga_Penerbit: "",
    Tahun_Diterbitkan: "",
    URL: "",
    image_sertifikasi: null,
  });

  useEffect(() => {
    if (Data) {
      setDataForm({
        id: Data.id || "",
        Nama_Sertifikasi: Data.Nama_Sertifikasi || "",
        Lembaga_Penerbit: Data.Lembaga_Penerbit || "",
        Tahun_Diterbitkan: Data.Tahun_Diterbitkan || "",
        URL: Data.URL || "",
        image_sertifikasi: Data.image_sertifikasi || "",
        URL: Data.URL || "",
        image_penghargaan: null,
      });
    }
  }, [Data]);

  const handleSubmit = (e) => {
    handleSubmitReusable({
      e,
      table: "Penghargaan",
      formData: dataForm,
      onSuccess: () => onSaved?.(),
      onError: (msg) => setError(msg),
    });
  };

  return (
    <div className="bg-white shadow-md py-4 rounded-lg w-full max-w-xl max-h-[80vh] overflow-y-auto">
      <div className="px-6 w-[500px]">
        <h3 className="mb-2 font-semibold text-gray-800">
          Form Edit Penghargaan
        </h3>
        <form className="w-full" onSubmit={handleSubmit}>
          {/* Nama Penghargaan */}
          <div className="mb-3">
            <label className="block mb-1 font-medium text-gray-700 text-sm">
              Nama Penghargaan
            </label>
            <input
              type="text"
              name="Nama_Penghargaan"
              placeholder="Contoh: Top Brand Award"
              className="p-2 border rounded-md w-full text-sm"
              onChange={(e) => handleInputChange(e, setDataForm)}
              value={dataForm.Nama_Penghargaan}
            />
          </div>

          {/* Kategori */}
          <div className="mb-3">
            <label className="block mb-1 font-medium text-gray-700 text-sm">
              Kategori Penghargaan
            </label>
            <select
              name="Kategori_Penghargaan"
              className="p-2 border rounded-md w-full text-sm"
              onChange={(e) => handleInputChange(e, setDataForm)}
              value={dataForm.Kategori_Penghargaan}
            >
              <option value="">Pilih Kategori Penghargaan</option>
              {kategoriPenghargaan.map((kategori, idx) => (
                <option key={idx} value={kategori}>
                  {kategori}
                </option>
              ))}
            </select>
          </div>

          {/* Deskripsi */}
          <div className="mb-3">
            <label className="block mb-1 font-medium text-gray-700 text-sm">
              Deskripsi Penghargaan
            </label>
            <input
              type="text"
              name="Deskripsi_Penghargaan"
              placeholder="Contoh: Diberikan atas kontribusi..."
              className="p-2 border rounded-md w-full text-sm"
              onChange={(e) => handleInputChange(e, setDataForm)}
              value={dataForm.Deskripsi_Penghargaan}
            />
          </div>

          {/* Penyelenggara */}
          <div className="mb-3">
            <label className="block mb-1 font-medium text-gray-700 text-sm">
              Penyelenggara
            </label>
            <input
              type="text"
              name="Penyelenggara"
              placeholder="Contoh: Majalah SWA"
              className="p-2 border rounded-md w-full text-sm"
              onChange={(e) => handleInputChange(e, setDataForm)}
              value={dataForm.Penyelenggara}
            />
          </div>

          {/* Tahun */}
          <div className="mb-3">
            <label className="block mb-1 font-medium text-gray-700 text-sm">
              Tahun
            </label>
            <input
              type="number"
              name="Tahun"
              placeholder="Contoh: 2024"
              className="p-2 border rounded-md w-full text-sm"
              onChange={(e) => handleInputChange(e, setDataForm)}
              value={dataForm.Tahun}
            />
          </div>

          {/* Gambar */}
          <div className="mb-3">
            <label className="block mb-1 font-medium text-gray-700 text-sm">
              Gambar Penghargaan
            </label>
            <input
              type="file"
              name="image_penghargaan"
              className="p-2 border rounded-md w-full text-sm"
              onChange={(e) => handleInputChange(e, setDataForm)}
            />
          </div>

          {/* URL */}
          <div className="mb-3">
            <label className="block mb-1 font-medium text-gray-700 text-sm">
              URL (opsional)
            </label>
            <input
              type="url"
              name="URL"
              placeholder="https://contoh.com"
              className="p-2 border rounded-md w-full text-sm"
              onChange={(e) => handleInputChange(e, setDataForm)}
              value={dataForm.URL}
            />
          </div>

          {/* Tombol */}
          <div className="flex justify-end mt-4">
            <button
              type="button"
              onClick={onCancel}
              className="bg-gray-200 hover:bg-gray-300 mr-2 px-4 py-1 rounded-md text-sm"
            >
              Batal
            </button>
            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 px-4 py-1 rounded-md text-white text-sm"
            >
              Simpan
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
