import React, { useState, useEffect } from "react";
import { toast } from "react-toastify";
import { kategoriPenghargaan } from "./KategoriPenghargaan";
import { supabase } from "../../../../supabaseClient";
import { updateDataSupabase } from "../../../../model/userModel";

// Reusable Input Handler// Utility functions
const handleInputChange = (e, setDataForm) => {
  const { name, value, type, files } = e.target;
  const newValue = type === "file" ? files[0] : value;
  setDataForm((prev) => ({ ...prev, [name]: newValue }));
};

const uploadImage = async (file, folder, oldPath) => {
  if (!file) return null;

  try {
    // Delete old image if exists
    if (oldPath) {
      await supabase.storage.from(folder).remove([oldPath]);
    }

    // Upload new image
    const fileName = `${Date.now()}_${file.name.replace(/\s+/g, "_")}`;
    const { error: uploadError } = await supabase.storage
      .from(folder)
      .upload(fileName, file);

    if (uploadError) throw uploadError;

    // Get public URL
    const {
      data: { publicUrl },
    } = supabase.storage.from(folder).getPublicUrl(fileName);

    return { url: publicUrl, path: fileName };
  } catch (error) {
    console.error("Image upload error:", error.message);
    return null;
  }
};

const updateDatabaseRecord = async ({ table, data, id }) => {
  const { data: result, error } = await supabase
    .from(table)
    .update(data)
    .eq("id", id)
    .select();

  if (error) throw error;
  return result;
};

const handleSubmitReusable = async ({
  e,
  table,
  formData,
  imageField = null,
  imageFolder = null,
  existingImagePath = null,
  onSuccess,
  onError,
}) => {
  e.preventDefault();

  try {
    let updatedData = { ...formData };

    // Handle image upload if needed
    if (imageField && formData[imageField] instanceof File) {
      const uploadResult = await uploadImage(
        formData[imageField],
        imageFolder,
        existingImagePath
      );

      if (uploadResult) {
        updatedData[imageField] = uploadResult.url;
      } else {
        // If upload failed but wasn't required, remove the field
        delete updatedData[imageField];
      }
    }

    // Remove the ID from the update data
    const { id, ...updateData } = updatedData;

    // Update database record
    const result = await updateDatabaseRecord({
      table,
      data: updateData,
      id,
    });

    onSuccess?.(result);
  } catch (error) {
    console.error("Submission error:", error.message);
    onError?.(error.message || "Failed to update data. Please try again.");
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
      imageFolder: "gambar.penghargaan",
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
            onClick={() => onCancel()}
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
export const FormPengalamanKerjaEdit = ({ onSaved, onCancel, Data }) => {
  const [error, setError] = useState("");
  const [dataForm, setDataForm] = useState({
    id: "",
    position: "",
    company_name: "",
    description: "",
    start_date: "",
    end_date: "",
  });
  const [oldImagePath, setOldImagePath] = useState(null);

  useEffect(() => {
    if (Data) {
      setDataForm({
        id: Data.id || "",
        position: Data.position || "",
        company_name: Data.company_name || "",
        description: Data.description || "",
        start_date: Data.start_date || "",
        end_date: Data.end_date || "",
      });
    }
  }, [Data]);

  const handleSubmit = (e) => {
    handleSubmitReusable({
      e,
      table: "work_experiences",
      formData: dataForm,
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
            Position
          </label>
          <input
            type="text"
            name="position"
            className="p-2 border rounded-md w-full text-sm"
            onChange={(e) => handleInputChange(e, setDataForm)}
            value={dataForm.position}
          />
        </div>

        <div className="mb-3">
          <label className="block mb-1 font-medium text-gray-700 text-sm">
            Company Name
          </label>
          <input
            type="text"
            name="company_name"
            className="p-2 border rounded-md w-full text-sm"
            onChange={(e) => handleInputChange(e, setDataForm)}
            value={dataForm.company_name}
          />
        </div>
        <div className="mb-3">
          <label className="block mb-1 font-medium text-gray-700 text-sm">
            Description
          </label>
          <input
            type="text"
            name="description"
            className="p-2 border rounded-md w-full text-sm"
            onChange={(e) => handleInputChange(e, setDataForm)}
            value={dataForm.description}
          />
        </div>
        <div className="mb-3">
          <label className="block mb-1 font-medium text-gray-700 text-sm">
            Start Date
          </label>
          <input
            type="date"
            name="start_date"
            className="p-2 border rounded-md w-full text-sm"
            onChange={(e) => handleInputChange(e, setDataForm)}
            value={dataForm.start_date}
          />
        </div>
        <div className="mb-3">
          <label className="block mb-1 font-medium text-gray-700 text-sm">
            End Date
          </label>
          <input
            type="date"
            name="end_date"
            className="p-2 border rounded-md w-full text-sm"
            onChange={(e) => handleInputChange(e, setDataForm)}
            value={dataForm.end_date}
          />
        </div>
        <div className="flex justify-end mt-4 mb-5">
          <button
            type="button"
            onClick={() => onCancel()}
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
export const FormPendidikanEdit = ({ onSaved, onCancel, Data }) => {
  const [error, setError] = useState("");
  const [dataForm, setDataForm] = useState({
    id: "",
    school_name: "",
    degree: "",
    major: "",
    start_date: "",
    end_date: "",
  });
  const [oldImagePath, setOldImagePath] = useState(null);

  useEffect(() => {
    if (Data) {
      setDataForm({
        id: Data.id || "",
        school_name: Data.school_name || "",
        degree: Data.degree || "",
        major: Data.major || "",
        start_date: Data.start_date || "",
        end_date: Data.end_date || "",
      });
    }
  }, [Data]);

  const handleSubmit = (e) => {
    handleSubmitReusable({
      e,
      table: "educations",
      formData: dataForm,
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
            School Name
          </label>
          <input
            type="text"
            name="school_name"
            className="p-2 border rounded-md w-full text-sm"
            onChange={(e) => handleInputChange(e, setDataForm)}
            value={dataForm.school_name}
          />
        </div>

        <div className="mb-3">
          <label className="block mb-1 font-medium text-gray-700 text-sm">
            Degree
          </label>
          <input
            type="text"
            name="degree"
            className="p-2 border rounded-md w-full text-sm"
            onChange={(e) => handleInputChange(e, setDataForm)}
            value={dataForm.degree}
          />
        </div>
        <div className="mb-3">
          <label className="block mb-1 font-medium text-gray-700 text-sm">
            Major
          </label>
          <input
            type="text"
            name="major"
            className="p-2 border rounded-md w-full text-sm"
            onChange={(e) => handleInputChange(e, setDataForm)}
            value={dataForm.major}
          />
        </div>
        <div className="mb-3">
          <label className="block mb-1 font-medium text-gray-700 text-sm">
            Start Date
          </label>
          <input
            type="date"
            name="start_date"
            className="p-2 border rounded-md w-full text-sm"
            onChange={(e) => handleInputChange(e, setDataForm)}
            value={dataForm.start_date}
          />
        </div>
        <div className="mb-3">
          <label className="block mb-1 font-medium text-gray-700 text-sm">
            End Date
          </label>
          <input
            type="date"
            name="end_date"
            className="p-2 border rounded-md w-full text-sm"
            onChange={(e) => handleInputChange(e, setDataForm)}
            value={dataForm.end_date}
          />
        </div>
        <div className="flex justify-end mt-4 mb-5">
          <button
            type="button"
            onClick={() => onCancel()}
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
  const [oldImagePath, setOldImagePath] = useState(null);

  useEffect(() => {
    if (Data) {
      setDataForm({
        id: Data.id || "",
        Nama_Sertifikasi: Data.Nama_Sertifikasi || "",
        Lembaga_Penerbit: Data.Lembaga_Penerbit || "",
        Tahun_Diterbitkan: Data.Tahun_Diterbitkan || "",
        URL: Data.URL || "",
        image_sertifikasi: Data.image_sertifikasi || "",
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
      table: "Sertifikasi_Perusahaan",
      formData: dataForm,
      imageField: "image_sertifikasi",
      imageFolder: "gambar.sertifikasi",
      existingImagePath: oldImagePath,
      onSuccess: () => onSaved?.(),
      onError: (msg) => setError(msg),
    });
  };
  return (
    <div className="bg-white shadow-md py-4 rounded-lg w-full max-w-xl max-h-[80vh] overflow-y-auto">
      <div className="px-6 w-[500px]">
        {error && <p className="mb-3 text-red-500 text-sm">{error}</p>}

        <h3 className="mb-2 font-semibold text-gray-800">
          Certification Edit Form
        </h3>
        <form className="w-full" onSubmit={handleSubmit}>
          {/* Nama Penghargaan */}
          <div className="mb-3">
            <label className="block mb-1 font-medium text-gray-700 text-sm">
              Certification Name
            </label>
            <input
              type="text"
              name="Nama_Sertifikasi"
              placeholder="Contoh:Quality Management System"
              className="p-2 border rounded-md w-full text-sm"
              onChange={(e) => handleInputChange(e, setDataForm)}
              value={dataForm.Nama_Sertifikasi}
            />
          </div>

          {/* Kategori */}
          <div className="mb-3">
            <label className="block mb-1 font-medium text-gray-700 text-sm">
              Publishing Institution
            </label>
            <input
              type="text"
              placeholder="Ex : BNSP"
              name="Lembaga_Penerbit"
              className="p-2 border rounded-md w-full text-sm"
              onChange={(e) => handleInputChange(e, setDataForm)}
              value={dataForm.Lembaga_Penerbit}
            />
          </div>

          {/* Deskripsi */}
          <div className="mb-3">
            <label className="block mb-1 font-medium text-gray-700 text-sm">
              Year Published
            </label>
            <input
              type="text"
              name="Tahun_Diterbitkan"
              placeholder="Ex: 2025 "
              className="p-2 border rounded-md w-full text-sm"
              onChange={(e) => handleInputChange(e, setDataForm)}
              value={dataForm.Tahun_Diterbitkan}
            />
          </div>

          {/* URL */}
          <div className="mb-3">
            <label className="block mb-1 font-medium text-gray-700 text-sm">
              URL
            </label>
            <input
              type="text"
              name="URL"
              placeholder="Ex: https://supabase.com/"
              className="p-2 border rounded-md w-full text-sm"
              onChange={(e) => handleInputChange(e, setDataForm)}
              value={dataForm.URL}
            />
          </div>

          {/*     Image Certification */}
          <div className="mb-3">
            <label className="block mb-1 font-medium text-gray-700 text-sm">
              Image Certification
            </label>
            <input
              type="file"
              name="image_sertifikasi"
              placeholder="Contoh: 2024"
              className="p-2 border rounded-md w-full text-sm"
              onChange={(e) => handleInputChange(e, setDataForm)}
            />
          </div>

          {/* Tombol */}
          <div className="flex justify-end mt-4">
            <button
              type="button"
              onClick={() => onCancel()}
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
