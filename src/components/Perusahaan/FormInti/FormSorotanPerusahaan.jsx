import React, { useState, useEffect } from "react";
import { toast } from "react-toastify";
import {
  getCurrentUserId,
  updateDataSupabase,
} from "../../../../model/userModel"; //  ini cara importnya
import { supabase } from "../../../../supabaseClient";
import { kategoriPenghargaan } from "./KategoriPenghargaan";

export const handleInputChange = (e, setState) => {
  const { name, value, type, files } = e.target;

  setState((prev) => ({
    ...prev,
    [name]: type === "file" ? files[0] : value,
  }));
};

// Separate array handling utilities
export const handleArrayChange = (index, field, value, setDataForm) => {
  setDataForm((prev) => {
    const updated = [...(prev[field] || [])];
    updated[index] = value;
    return { ...prev, [field]: updated };
  });
};

export const addArrayField = (field, setDataForm) => {
  setDataForm((prev) => ({
    ...prev,
    [field]: [...(prev[field] || []), ""],
  }));
};

export const removeArrayField = (field, index, setDataForm) => {
  setDataForm((prev) => {
    const updated = [...(prev[field] || [])];
    updated.splice(index, 1);
    return { ...prev, [field]: updated };
  });
};

// Improved submit handler
export const handleSubmitUniversal = async ({
  e,
  tableName,
  dataForm,
  onSuccess,
  setLoading,
  setError,
  bucketName = null,
  fileFieldName = null,
  filePrefix = "",
  requiredFields = [],
}) => {
  e.preventDefault();
  setError("");
  setLoading(true);

  try {
    // Validate required parameters
    if (!tableName || typeof tableName !== "string") {
      throw new Error("Nama tabel harus disediakan");
    }

    // Check required fields
    const missingFields = requiredFields.filter((field) => !dataForm[field]);
    if (missingFields.length > 0) {
      throw new Error(`Field wajib diisi: ${missingFields.join(", ")}`);
    }

    // Get current user ID
    const userId = await getCurrentUserId();
    if (!userId) {
      throw new Error("User tidak terautentikasi");
    }

    const payload = { ...dataForm, user_id: userId };

    // Handle file upload if needed
    if (bucketName && fileFieldName && dataForm[fileFieldName]) {
      const file = dataForm[fileFieldName];

      if (!(file instanceof File)) {
        throw new Error("File tidak valid - harus berupa File object");
      }

      const cleanName = (dataForm.nama || "unnamed")
        .toLowerCase()
        .replace(/\s+/g, "-")
        .replace(/[^a-z0-9-]/g, "");

      const fileExtension = file.name.split(".").pop();
      const filePath = `${filePrefix}${Date.now()}-${cleanName}.${fileExtension}`;

      // Upload file
      const { error: uploadError } = await supabase.storage
        .from(bucketName)
        .upload(filePath, file);

      if (uploadError) throw uploadError;

      // Get public URL
      const {
        data: { publicUrl },
      } = await supabase.storage.from(bucketName).getPublicUrl(filePath);

      payload[fileFieldName] = publicUrl;
    }

    // Insert data
    const { data, error: insertError } = await supabase
      .from(tableName)
      .insert([payload])
      .select();

    if (insertError) throw insertError;

    if (typeof onSuccess === "function") {
      onSuccess(data?.[0]);
    }
  } catch (err) {
    console.error("Submission error:", err);
    const errorMessage = err.message || "Gagal menyimpan data";
    toast.error(errorMessage);
    setError(errorMessage);
  } finally {
    setLoading(false);
  }
};

export const FormPenghargaan = ({ onCancel, onSaved }) => {
  const [error, setError] = useState("");
  const [dataForm, setDataForm] = useState({});
  const [loading, setLoading] = useState(false); // ✅ boolean, bukan string
  const handleSubmit = (e) => {
    handleSubmitUniversal({
      e,
      tableName: "Penghargaan",
      dataForm,
      onConflictKey: "user_id",
      onSuccess: onSaved,
      setLoading,
      setError,
      bucketName: "gambar.penghargaan",
      fileFieldName: "image_penghargaan",
      filePrefix: "penghargaan/",
    });
  };

  return (
    <>
      <div className="bg-white shadow-md py-4 rounded-lg w-full max-w-xl max-h-[80vh] overflow-y-auto">
        <div className="px-6 w-[500px]">
          <h3 className="mb-2 font-semibold text-gray-800">
            Form Tambah Penghargaan
          </h3>
          <form className="w-full" onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="block mb-1 font-medium text-gray-700 text-sm">
                Nama Penghargaan
              </label>
              <input
                type="text"
                placeholder="Contoh: Top Brand Award"
                className="p-2 border rounded-md w-full text-sm"
                onChange={(e) => handleInputChange(e, setDataForm)}
                name="Nama_Penghargaan"
                value={dataForm.Nama_Penghargaan || ""}
              />
            </div>
            <div className="mb-3">
              <label className="block mb-1 font-medium text-gray-700 text-sm">
                Kategori Penghargaan
              </label>
              <select
                type="text"
                placeholder="Contoh: Top Brand Award"
                className="p-2 border rounded-md w-full text-sm"
                onChange={(e) => handleInputChange(e, setDataForm)}
                name="Kategori_Penghargaan"
                value={dataForm.Kategori_Penghargaan || ""}
              >
                <option>Pilih Kategori Penghargaan</option>
                {kategoriPenghargaan.map((KategoriPenghargaans, index) => (
                  <option key={index} value={KategoriPenghargaans}>
                    {KategoriPenghargaans}
                  </option>
                ))}
              </select>
            </div>
            <div className="mb-3">
              <label className="block mb-1 font-medium text-gray-700 text-sm">
                Deskripsi Penghargaan
              </label>
              <input
                type="text"
                placeholder="Contoh: Top Brand Award"
                className="p-2 border rounded-md w-full text-sm"
                onChange={(e) => handleInputChange(e, setDataForm)}
                name="Deskripsi_Penghargaan"
                value={dataForm.Deskripsi_Penghargaan || ""}
              />
            </div>
            <div className="mb-3">
              <label className="block mb-1 font-medium text-gray-700 text-sm">
                Penyelenggara
              </label>
              <input
                type="text"
                placeholder="Contoh: Majalah SWA"
                className="p-2 border rounded-md w-full text-sm"
                onChange={(e) => handleInputChange(e, setDataForm)}
                name="Penyelenggara"
                value={dataForm.Penyelenggara || ""}
              />
            </div>
            <div className="mb-3">
              <label className="block mb-1 font-medium text-gray-700 text-sm">
                Tahun
              </label>
              <input
                type="number"
                placeholder="Contoh: 2024"
                className="p-2 border rounded-md w-full text-sm"
                onChange={(e) => handleInputChange(e, setDataForm)}
                name="Tahun"
                value={dataForm.Tahun || ""}
              />
            </div>

            <div className="mb-3">
              {/* Form fields remain the same but fix file input */}
              <div className="mb-3">
                <label className="block mb-1 font-medium text-gray-700 text-sm">
                  Gambar Penghargaan
                </label>
                <input
                  type="file"
                  className="p-2 border rounded-md w-full text-sm"
                  onChange={(e) => handleInputChange(e, setDataForm)}
                  name="image_penghargaan"
                  accept="image/*"
                />
                {dataForm.image_penghargaan && (
                  <div className="mt-1 text-gray-500 text-xs">
                    File terpilih: {dataForm.image_penghargaan.name}
                  </div>
                )}
              </div>
            </div>
            <div className="mb-3">
              <label className="block mb-1 font-medium text-gray-700 text-sm">
                URL (opsional)
              </label>
              <input
                type="text"
                placeholder="Contoh: 2024"
                className="p-2 border rounded-md w-full text-sm"
                onChange={(e) => handleInputChange(e, setDataForm)}
                name="URL"
                value={dataForm.URL || ""}
              />
            </div>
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
    </>
  );
};
export const FormSertifikasi = ({ onCancel, onSaved }) => {
  const [error, setError] = useState("");
  const [dataForm, setDataForm] = useState({});
  const [loading, setLoading] = useState(false); // ✅ boolean, bukan string
  const handleSubmit = (e) => {
    handleSubmitUniversal({
      e,
      tableName: "Sertifikasi_Perusahaan",
      dataForm,
      onConflictKey: "user_id",
      onSuccess: onSaved,
      setLoading,
      setError,
      bucketName: "gambar.sertifikasi",
      fileFieldName: "image_sertifikasi",
      filePrefix: "sertifikasi/",
    });
  };

  return (
    <>
      <div className="px-6 w-[500px]">
        <h3 className="mb-2 font-semibold text-gray-800">
          Form Tambah Sertifikasi
        </h3>
        <form className="w-full" onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="block mb-1 font-medium text-gray-700 text-sm">
              Nama Sertifikasi
            </label>
            <input
              type="text"
              placeholder="Contoh: ISO 9001:2015"
              className="p-2 border rounded-md w-full text-sm"
              onChange={(e) => handleInputChange(e, setDataForm)}
              name="Nama_Sertifikasi"
              value={dataForm.Nama_Sertifikasi || ""}
            />
          </div>
          <div className="mb-3">
            <label className="block mb-1 font-medium text-gray-700 text-sm">
              Lembaga Penerbit
            </label>
            <input
              type="text"
              placeholder="Contoh: ISO International"
              className="p-2 border rounded-md w-full text-sm"
              onChange={(e) => handleInputChange(e, setDataForm)}
              name="Lembaga_Penerbit"
              value={dataForm.Lembaga_Penerbit || ""}
            />
          </div>
          <div className="mb-3">
            <label className="block mb-1 font-medium text-gray-700 text-sm">
              Tahun Diterbitkan
            </label>
            <input
              type="number"
              placeholder="Contoh: 2022"
              className="p-2 border rounded-md w-full text-sm"
              onChange={(e) => handleInputChange(e, setDataForm)}
              name="Tahun_Diterbitkan"
              value={dataForm.Tahun_Diterbitkan || ""}
            />
          </div>
          <div className="mb-3">
            <label className="block mb-1 font-medium text-gray-700 text-sm">
              Gambar Sertifikasi
            </label>
            <input
              type="file"
              placeholder="Contoh: iso.jpg"
              className="p-2 border rounded-md w-full text-sm"
              onChange={(e) => handleInputChange(e, setDataForm)}
              name="image_sertifikasi"
              value={dataForm.image_sertifikasi || ""}
            />
          </div>
          <div className="mb-3">
            <label className="block mb-1 font-medium text-gray-700 text-sm">
              URL (opsional)
            </label>
            <input
              type="text"
              placeholder="Contoh: 2022"
              className="p-2 border rounded-md w-full text-sm"
              onChange={(e) => handleInputChange(e, setDataForm)}
              name="URL"
              value={dataForm.URL || ""}
            />
          </div>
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
      ;
    </>
  );
};

export const FormPatnerClient = ({ onCancel, onSaved }) => {
  const [error, setError] = useState("");
  const [dataForm, setDataForm] = useState({});
  const [loading, setLoading] = useState(false); // ✅ boolean, bukan string
  const handleSubmit = (e) => {
    handleSubmitUniversal({
      e,
      tableName: "Patner_Perusahaan",
      dataForm,
      onConflictKey: "user_id",
      onSuccess: onSaved,
      setLoading,
      setError,
      bucketName: "gambar.patner",
      fileFieldName: "image_patner",
      filePrefix: "patner/",
    });
  };
  return (
    <>
      <div className="bg-white shadow-md py-4 rounded-lg w-full max-w-xl max-h-[80vh] overflow-y-auto">
        <div className="px-6 py-4 w-full">
          <h3 className="mb-2 font-semibold text-gray-800">
            Form Tambah Partner/Client
          </h3>
          <form className="w-full" onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="block mb-1 font-medium text-gray-700 text-sm">
                Nama Partner / Client
              </label>
              <input
                type="text"
                placeholder="Contoh: PT Telkom Indonesia"
                className="p-2 border rounded-md w-full text-sm"
                onChange={(e) => handleInputChange(e, setDataForm)}
                name="nama_patner"
                value={dataForm.nama_patner || ""}
              />
            </div>
            <div className="mb-3">
              <label className="block mb-1 font-medium text-gray-700 text-sm">
                Jenis Kerja Sama
              </label>
              <input
                type="text"
                placeholder="Contoh: Penyedia Infrastruktur IT"
                className="p-2 border rounded-md w-full text-sm"
                onChange={(e) => handleInputChange(e, setDataForm)}
                name="Jenis_Kerja_Sama"
                value={dataForm.Jenis_Kerja_Sama || ""}
              />
            </div>
            <div className="mb-3">
              <label className="block mb-1 font-medium text-gray-700 text-sm">
                Deskripsi Kerja Sama
              </label>
              <textarea
                type="text"
                placeholder="Contoh: Penyedia Infrastruktur IT"
                className="p-2 border rounded-md w-full text-sm"
                onChange={(e) => handleInputChange(e, setDataForm)}
                name="Deskripsi_Kerja_Sama"
                value={dataForm.Deskripsi_Kerja_Sama || ""}
              />
            </div>
            <div className="mb-3">
              <label className="block mb-1 font-medium text-gray-700 text-sm">
                Tahun Kerja Sama (opsional)
              </label>
              <input
                type="number"
                placeholder="Contoh: 2023"
                className="p-2 border rounded-md w-full text-sm"
                onChange={(e) => handleInputChange(e, setDataForm)}
                name="Tahun"
                value={dataForm.Tahun || ""}
              />
            </div>
            <div className="mb-3">
              <label className="block mb-1 font-medium text-gray-700 text-sm">
                Gambar Patner Client
              </label>
              <input
                type="file"
                placeholder="Contoh: 2023"
                className="p-2 border rounded-md w-full text-sm"
                onChange={(e) => handleInputChange(e, setDataForm)}
                name="image_patner"
              />
            </div>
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
    </>
  );
};
export const FormLayanan = ({ onSaved, onCancel }) => {
  const [error, setError] = useState("");
  const [dataForm, setDataForm] = useState({});
  const [loading, setLoading] = useState(false); // ✅ boolean, bukan string
  const handleSubmit = (e) =>
    handleSubmitUniversal({
      e,
      tableName: "Layanan",
      dataForm,
      onConflictKey: "user_id",
      onSuccess: onSaved,
      setLoading,
      setError,
    });
  return (
    <>
      <div className="px-6 py-4 w-full">
        <h3 className="mb-2 font-semibold text-gray-800">
          Form Tambahkan Layanan
        </h3>
        <form className="w-full" onSubmit={handleSubmit}>
          {/* Nama Layanan / Produk */}
          <div className="mb-3">
            <label className="block mb-1 font-medium text-gray-700 text-sm">
              Nama Layanan
            </label>
            <input
              type="text"
              placeholder="Contoh: Konsultasi IT, Aplikasi CRM"
              className="p-2 border rounded-md w-full text-sm"
              onChange={(e) => handleInputChange(e, setDataForm)}
              name="Layanan"
              value={dataForm.Layanan || ""}
            />
          </div>

          {/* Deskripsi */}
          <div className="mb-3">
            <label className="block mb-1 font-medium text-gray-700 text-sm">
              Deskripsi
            </label>
            <textarea
              rows="1"
              placeholder="Contoh : Deskripsi Layanan A ,  Deskripsi Layanan B"
              className="p-2 border rounded-md w-full text-sm resize-none"
              onChange={(e) => handleInputChange(e, setDataForm)}
              name="Deskripsi_Layanan"
              value={dataForm.Deskripsi_Layanan || ""}
            ></textarea>
          </div>

          {/* Tautan atau URL (opsional) */}
          <div className="mb-3">
            <label className="block mb-1 font-medium text-gray-700 text-sm">
              Tautan (jika ada)
            </label>
            <input
              type="url"
              placeholder="https://produk-perusahaan.com"
              className="p-2 border rounded-md w-full text-sm"
              onChange={(e) => handleInputChange(e, setDataForm)}
              name="URL"
              value={dataForm.URL || ""}
            />
          </div>

          {/* Tombol */}
          <div className="flex justify-end mt-4">
            <button
              type="submit"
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
      ;
    </>
  );
};

export const FormLayananEdit = ({ onSaved, onCancel, Data }) => {
  const [error, setError] = useState("");
  const [dataForm, setDataForm] = useState({
    id: "",
    Layanan: "",
    Deskripsi_Layanan: "",
    URL: "",
  });

  // Set ulang data saat Data (props) berubah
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

  const handleChange = (e) => {
    const { name, value } = e.target;
    setDataForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault(); // <-- WAJIB!
    setError(""); // Reset error dulu

    const { data, error } = await updateDataSupabase({
      table: "Layanan",
      formData: dataForm,
      user_id_column: "user_id",
    });

    if (error) {
      console.error("Gagal update:", error.message);
      setError("Gagal update data. Periksa kembali.");
    } else {
      console.log("Berhasil update data:", data);
      onSaved?.();
    }
  };

  return (
    <div className="px-6 py-4 w-full">
      <h3 className="mb-2 font-semibold text-gray-800">Form Edit Layanan</h3>
      {error && <p className="mb-3 text-red-500 text-sm">{error}</p>}

      <form className="w-full" onSubmit={handleSubmit}>
        {/* Nama Layanan / Produk */}
        <div className="mb-3">
          <label className="block mb-1 font-medium text-gray-700 text-sm">
            Nama Layanan
          </label>
          <input
            type="text"
            name="Layanan"
            placeholder="Contoh: Konsultasi IT, Aplikasi CRM"
            className="p-2 border rounded-md w-full text-sm"
            onChange={handleChange}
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
            onChange={handleChange}
            value={dataForm.Deskripsi_Layanan}
          ></textarea>
        </div>

        {/* Tautan atau URL */}
        <div className="mb-3">
          <label className="block mb-1 font-medium text-gray-700 text-sm">
            Tautan (jika ada)
          </label>
          <input
            type="url"
            name="URL"
            placeholder="https://produk-perusahaan.com"
            className="p-2 border rounded-md w-full text-sm"
            onChange={handleChange}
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
    image_penghargaan: "",
  });

  // Set ulang data saat Data (props) berubah
  useEffect(() => {
    if (Data) {
      setDataForm({
        id: Data.id || "",
        Nama_Penghargaan: Data.Nama_Penghargaan || "",
        Kategori_Penghargaan: Data.Kategori_Penghargaan || "",
        Penyelenggara: Data.Penyelenggara || "",
        Tahun: Data.Tahun || "",
        URL: Data.URL || "",
        image_penghargaan: Data.image_penghargaan || "",
      });
    }
  }, [Data]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setDataForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault(); // <-- WAJIB!
    setError(""); // Reset error dulu

    const { data, error } = await updateDataSupabase({
      table: "Penghargaan",
      formData: dataForm,
      user_id_column: "user_id",
    });

    if (error) {
      console.error("Gagal update:", error.message);
      setError("Gagal update data. Periksa kembali.");
    } else {
      console.log("Berhasil update data:", data);
      onSaved?.();
    }
  };

  return (
    <div className="bg-white shadow-md py-4 rounded-lg w-full max-w-xl max-h-[80vh] overflow-y-auto">
      <div className="px-6 w-[500px]">
        <h3 className="mb-2 font-semibold text-gray-800">
          Form Tambah Penghargaan
        </h3>
        <form className="w-full" onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="block mb-1 font-medium text-gray-700 text-sm">
              Nama Penghargaan
            </label>
            <input
              type="text"
              placeholder="Contoh: Top Brand Award"
              className="p-2 border rounded-md w-full text-sm"
              onChange={(e) => handleInputChange(e, setDataForm)}
              name="Nama_Penghargaan"
              value={dataForm.Nama_Penghargaan}
            />
          </div>
          <div className="mb-3">
            <label className="block mb-1 font-medium text-gray-700 text-sm">
              Kategori Penghargaan
            </label>
            <select
              type="text"
              placeholder="Contoh: Top Brand Award"
              className="p-2 border rounded-md w-full text-sm"
              onChange={(e) => handleInputChange(e, setDataForm)}
              name="Kategori_Penghargaan"
              value={dataForm.Kategori_Penghargaan}
            >
              <option>Pilih Kategori Penghargaan</option>
              {kategoriPenghargaan.map((KategoriPenghargaans, index) => (
                <option key={index} value={KategoriPenghargaans}>
                  {KategoriPenghargaans}
                </option>
              ))}
            </select>
          </div>
          <div className="mb-3">
            <label className="block mb-1 font-medium text-gray-700 text-sm">
              Deskripsi Penghargaan
            </label>
            <input
              type="text"
              placeholder="Contoh: Top Brand Award"
              className="p-2 border rounded-md w-full text-sm"
              onChange={(e) => handleInputChange(e, setDataForm)}
              name="Deskripsi_Penghargaan"
              value={dataForm.Deskripsi_Penghargaan}
            />
          </div>
          <div className="mb-3">
            <label className="block mb-1 font-medium text-gray-700 text-sm">
              Penyelenggara
            </label>
            <input
              type="text"
              placeholder="Contoh: Majalah SWA"
              className="p-2 border rounded-md w-full text-sm"
              onChange={(e) => handleInputChange(e, setDataForm)}
              name="Penyelenggara"
              value={dataForm.Penyelenggara}
            />
          </div>
          <div className="mb-3">
            <label className="block mb-1 font-medium text-gray-700 text-sm">
              Tahun
            </label>
            <input
              type="number"
              placeholder="Contoh: 2024"
              className="p-2 border rounded-md w-full text-sm"
              onChange={(e) => handleInputChange(e, setDataForm)}
              name="Tahun"
              value={dataForm.Tahun}
            />
          </div>

          <div className="mb-3">
            <label className="block mb-1 font-medium text-gray-700 text-sm">
              Gambar Penghargaan
            </label>
            <input
              type="file"
              placeholder="Contoh: 2024"
              className="p-2 border rounded-md w-full text-sm"
              onChange={(e) => handleInputChange(e, setDataForm)}
              name="image_penghargaan"
              value={dataForm.image_penghargaan}
            />
          </div>
          <div className="mb-3">
            <label className="block mb-1 font-medium text-gray-700 text-sm">
              URL (opsional)
            </label>
            <input
              type="text"
              placeholder="Contoh: 2024"
              className="p-2 border rounded-md w-full text-sm"
              onChange={(e) => handleInputChange(e, setDataForm)}
              name="URL"
              value={dataForm.URL}
            />
          </div>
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
