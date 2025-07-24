import React, { useState } from "react";
import { toast } from "react-toastify";
import { supabase } from "../../../../supabaseClient";
import { getCurrentUserId } from "../../../../model/userModel"; // pastikan ini mengembalikan user_id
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
export const FormWorkExperience = ({ onCancel, onSaved }) => {
  const [error, setError] = useState("");
  const [dataForm, setDataForm] = useState({});
  const [loading, setLoading] = useState(false); // ✅ boolean, bukan string
  const handleSubmit = (e) => {
    handleSubmitUniversal({
      e,
      tableName: "work_experiences",
      dataForm,
      onConflictKey: "user_id",
      onSuccess: onSaved,
      setLoading,
      setError,
    });
  };

  return (
    <div className="bg-white shadow-md py-4 rounded-lg w-[600px] max-w-xl max-h-[80vh] overflow-y-auto">
      <div className="px-6">
        <h3 className="mb-3 font-semibold text-lg">Form Pengalaman Kerja</h3>

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="block font-medium text-sm">Posisi</label>
            <input
              type="text"
              name="position"
              onChange={(e) => handleInputChange(e, setDataForm)}
              value={dataForm.position || ""}
              className="p-2 border rounded-md w-full text-sm"
              required
            />
          </div>
          <div className="mb-3">
            <label className="block font-medium text-sm">Nama Perusahaan</label>
            <input
              type="text"
              name="company_name"
              onChange={(e) => handleInputChange(e, setDataForm)}
              value={dataForm.company_name || ""}
              className="p-2 border rounded-md w-full text-sm"
              required
            />
          </div>

          <div className="mb-3">
            <label className="block font-medium text-sm">Deskripsi</label>
            <textarea
              name="description"
              onChange={(e) => handleInputChange(e, setDataForm)}
              value={dataForm.description || ""}
              rows={3}
              className="p-2 border rounded-md w-full text-sm"
              placeholder="Contoh: Mengembangkan REST API dan microservice..."
            />
          </div>

          <div className="mb-3">
            <label className="block font-medium text-sm">Tanggal Mulai</label>
            <input
              type="date"
              name="start_date"
              onChange={(e) => handleInputChange(e, setDataForm)}
              value={dataForm.start_date || ""}
              className="p-2 border rounded-md w-full text-sm"
              required
            />
          </div>

          <div className="mb-3">
            <label className="block font-medium text-sm">
              Tanggal Berakhir
            </label>
            <input
              type="date"
              name="end_date"
              onChange={(e) => handleInputChange(e, setDataForm)}
              value={dataForm.end_date || ""}
              className="p-2 border rounded-md w-full text-sm"
              disabled={dataForm.is_present}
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
export const FormKursus = ({ onCancel, onSaved }) => {
  const [error, setError] = useState("");
  const [dataForm, setDataForm] = useState({});
  const [loading, setLoading] = useState(false); // ✅ boolean, bukan string
  const handleSubmit = (e) => {
    handleSubmitUniversal({
      e,
      tableName: "Kursus",
      dataForm,
      onConflictKey: "user_id",
      onSuccess: onSaved,
      setLoading,
      setError,
    });
  };

  return (
    <div className="bg-white shadow-md py-4 rounded-lg w-[600px] max-w-xl max-h-[80vh] overflow-y-auto">
      <div className="px-6">
        <form onSubmit={handleSubmit} className="p-4">
          <h3 className="mb-3 font-semibold text-lg">Form Pengalaman Kerja</h3>

          <div className="mb-2">
            <label className="block font-medium text-sm">Posisi</label>
            <input
              type="text"
              name="position"
              onChange={(e) => handleInputChange(e, setDataForm)}
              value={dataForm.position || ""}
              className="px-3 py-1 border rounded w-full"
              required
            />
          </div>

          <div className="mb-2">
            <label className="block font-medium text-sm">Nama Perusahaan</label>
            <input
              type="text"
              name="company_name"
              onChange={(e) => handleInputChange(e, setDataForm)}
              value={dataForm.company_name || ""}
              className="px-3 py-1 border rounded w-full"
              required
            />
          </div>

          <div className="mb-2">
            <label className="block font-medium text-sm">Deskripsi</label>
            <textarea
              name="description"
              onChange={(e) => handleInputChange(e, setDataForm)}
              value={dataForm.description || ""}
              rows={3}
              className="px-3 py-1 border rounded w-full"
              placeholder="Contoh: Mengembangkan REST API dan microservice..."
            />
          </div>

          <div className="mb-2">
            <label className="block font-medium text-sm">Tanggal Mulai</label>
            <input
              type="date"
              name="start_date"
              onChange={(e) => handleInputChange(e, setDataForm)}
              value={dataForm.start_date || ""}
              className="px-3 py-1 border rounded w-full"
              required
            />
          </div>

          <div className="mb-2">
            <label className="block font-medium text-sm">
              Tanggal Berakhir
            </label>
            <input
              type="date"
              name="end_date"
              onChange={(e) => handleInputChange(e, setDataForm)}
              value={dataForm.end_date || ""}
              className="px-3 py-1 border rounded w-full"
              disabled={dataForm.is_present}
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
export const FormOrganisasi = ({ onCancel, onSaved }) => {
  const [error, setError] = useState("");
  const [dataForm, setDataForm] = useState({});
  const [loading, setLoading] = useState(false); // ✅ boolean, bukan string
  const handleSubmit = (e) => {
    handleSubmitUniversal({
      e,
      tableName: "Organisasi",
      dataForm,
      onConflictKey: "user_id",
      onSuccess: onSaved,
      setLoading,
      setError,
    });
  };

  return (
    <div className="bg-white shadow-md py-4 rounded-lg w-[600px] max-w-xl max-h-[80vh] overflow-y-auto">
      <div className="px-6">
        <form onSubmit={handleSubmit} className="p-4">
          <h3 className="mb-3 font-semibold text-lg">Form Pengalaman Kerja</h3>

          <div className="mb-2">
            <label className="block font-medium text-sm">Posisi</label>
            <input
              type="text"
              name="position"
              onChange={(e) => handleInputChange(e, setDataForm)}
              value={dataForm.position || ""}
              className="px-3 py-1 border rounded w-full"
              required
            />
          </div>

          <div className="mb-2">
            <label className="block font-medium text-sm">Nama Perusahaan</label>
            <input
              type="text"
              name="company_name"
              onChange={(e) => handleInputChange(e, setDataForm)}
              value={dataForm.company_name || ""}
              className="px-3 py-1 border rounded w-full"
              required
            />
          </div>

          <div className="mb-2">
            <label className="block font-medium text-sm">Deskripsi</label>
            <textarea
              name="description"
              onChange={(e) => handleInputChange(e, setDataForm)}
              value={dataForm.description || ""}
              rows={3}
              className="px-3 py-1 border rounded w-full"
              placeholder="Contoh: Mengembangkan REST API dan microservice..."
            />
          </div>

          <div className="mb-2">
            <label className="block font-medium text-sm">Tanggal Mulai</label>
            <input
              type="date"
              name="start_date"
              onChange={(e) => handleInputChange(e, setDataForm)}
              value={dataForm.start_date || ""}
              className="px-3 py-1 border rounded w-full"
              required
            />
          </div>

          <div className="mb-2">
            <label className="block font-medium text-sm">
              Tanggal Berakhir
            </label>
            <input
              type="date"
              name="end_date"
              onChange={(e) => handleInputChange(e, setDataForm)}
              value={dataForm.end_date || ""}
              className="px-3 py-1 border rounded w-full"
              disabled={dataForm.is_present}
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
export const FormProjek = ({ onCancel, onSaved }) => {
  const [error, setError] = useState("");
  const [dataForm, setDataForm] = useState({});
  const [loading, setLoading] = useState(false); // ✅ boolean, bukan string
  const handleSubmit = (e) => {
    handleSubmitUniversal({
      e,
      tableName: "Projek",
      dataForm,
      onConflictKey: "user_id",
      onSuccess: onSaved,
      setLoading,
      setError,
    });
  };

  return (
    <div className="bg-white shadow-md py-4 rounded-lg w-[600px] max-w-xl max-h-[80vh] overflow-y-auto">
      <div className="px-6">
        <form onSubmit={handleSubmit} className="p-4">
          <h3 className="mb-3 font-semibold text-lg">Form Pengalaman Kerja</h3>

          <div className="mb-2">
            <label className="block font-medium text-sm">Posisi</label>
            <input
              type="text"
              name="position"
              onChange={(e) => handleInputChange(e, setDataForm)}
              value={dataForm.position || ""}
              className="px-3 py-1 border rounded w-full"
              required
            />
          </div>

          <div className="mb-2">
            <label className="block font-medium text-sm">Nama Perusahaan</label>
            <input
              type="text"
              name="company_name"
              onChange={(e) => handleInputChange(e, setDataForm)}
              value={dataForm.company_name || ""}
              className="px-3 py-1 border rounded w-full"
              required
            />
          </div>

          <div className="mb-2">
            <label className="block font-medium text-sm">Deskripsi</label>
            <textarea
              name="description"
              onChange={(e) => handleInputChange(e, setDataForm)}
              value={dataForm.description || ""}
              rows={3}
              className="px-3 py-1 border rounded w-full"
              placeholder="Contoh: Mengembangkan REST API dan microservice..."
            />
          </div>

          <div className="mb-2">
            <label className="block font-medium text-sm">Tanggal Mulai</label>
            <input
              type="date"
              name="start_date"
              onChange={(e) => handleInputChange(e, setDataForm)}
              value={dataForm.start_date || ""}
              className="px-3 py-1 border rounded w-full"
              required
            />
          </div>

          <div className="mb-2">
            <label className="block font-medium text-sm">
              Tanggal Berakhir
            </label>
            <input
              type="date"
              name="end_date"
              onChange={(e) => handleInputChange(e, setDataForm)}
              value={dataForm.end_date || ""}
              className="px-3 py-1 border rounded w-full"
              disabled={dataForm.is_present}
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
export const FormPendidikan = ({ onCancel, onSaved }) => {
  const [error, setError] = useState("");
  const [dataForm, setDataForm] = useState({});
  const [loading, setLoading] = useState(false); // ✅ boolean, bukan string
  const handleSubmit = (e) => {
    handleSubmitUniversal({
      e,
      tableName: "educations",
      dataForm,
      onConflictKey: "user_id",
      onSuccess: onSaved,
      setLoading,
      setError,
    });
  };

  return (
    <div className="bg-white shadow-md py-4 rounded-lg w-[600px] max-w-xl max-h-[80vh] overflow-y-auto">
      <div className="px-6">
        <form onSubmit={handleSubmit} className="p-4">
          <h3 className="mb-3 font-semibold text-lg">Form Pendidikan</h3>

          <div className="mb-2">
            <label className="block font-medium text-sm">School Name</label>
            <input
              type="text"
              name="school_name"
              onChange={(e) => handleInputChange(e, setDataForm)}
              value={dataForm.school_name || ""}
              className="px-3 py-1 border rounded w-full"
              required
            />
          </div>

          <div className="mb-2">
            <label className="block font-medium text-sm">Degree</label>
            <input
              type="text"
              name="degree"
              onChange={(e) => handleInputChange(e, setDataForm)}
              value={dataForm.degree || ""}
              className="px-3 py-1 border rounded w-full"
              required
            />
          </div>

          <div className="mb-2">
            <label className="block font-medium text-sm">Major</label>
            <textarea
              name="major"
              onChange={(e) => handleInputChange(e, setDataForm)}
              value={dataForm.major || ""}
              rows={3}
              className="px-3 py-1 border rounded w-full"
              placeholder="Contoh: Mengembangkan REST API dan microservice..."
            />
          </div>

          <div className="mb-2">
            <label className="block font-medium text-sm">Start Date</label>
            <input
              type="date"
              name="start_date"
              onChange={(e) => handleInputChange(e, setDataForm)}
              value={dataForm.start_date || ""}
              className="px-3 py-1 border rounded w-full"
              required
            />
          </div>

          <div className="mb-2">
            <label className="block font-medium text-sm">End Date</label>
            <input
              type="date"
              name="end_date"
              onChange={(e) => handleInputChange(e, setDataForm)}
              value={dataForm.end_date || ""}
              className="px-3 py-1 border rounded w-full"
              disabled={dataForm.is_present}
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
