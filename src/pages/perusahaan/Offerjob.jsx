import React, { useState, useEffect } from "react";
import { toast } from "react-toastify";
import { getCurrentUserId } from "../../../model/userModel"; //  ini cara importnya
import { supabase } from "../../../supabaseClient";
export const handleInputChange = (e, setState) => {
  const { name, value, type, files } = e.target;

  setState((prev) => ({
    ...prev,
    [name]: type === "file" ? files[0] : value,
  }));
};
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
export default function Offerjob({ onCancel, onSaved }) {
  const [error, setError] = useState("");
  const [dataForm, setDataForm] = useState({});
  const [loading, setLoading] = useState(false);
  const [negaraList, setNegaraList] = useState([]); // ⬅️ Tambahkan ini

  // Ambil daftar negara saat pertama render
  useEffect(() => {
    fetch("https://restcountries.com/v3.1/all?fields=name") // ← perbaikan di sini
      .then((res) => res.json())
      .then((data) => {
        const sortedNegara = data
          .map((item) => item.name.common)
          .sort((a, b) => a.localeCompare(b));
        setNegaraList(sortedNegara);
      })
      .catch((error) => {
        console.error("Gagal mengambil daftar negara:", error);
      });
  }, []);

  const handleSubmit = (e) => {
    handleSubmitUniversal({
      e,
      tableName: "OfferJobs_by_Perusahaan",
      dataForm,
      onConflictKey: "user_id",
      onSuccess: onSaved,
      setLoading,
      setError,
    });
  };

  return (
    <>
      <div className="flex justify-center mt-5">
        <div className="flex justify-center items-center bg-white shadow-md py-4 rounded-lg w-full max-w-xl max-h-[95vh]">
          <div className="px-6 w-[500px] overflow-y-auto">
            <h3 className="mb-2 font-semibold text-gray-800">
              Add Job Offer Form
            </h3>
            <form className="w-full" onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="block mb-1 font-medium text-gray-700 text-sm">
                  Job Name
                </label>
                <input
                  type="text"
                  placeholder="Ex: Programming"
                  className="p-2 border rounded-md w-full text-sm"
                  onChange={(e) => handleInputChange(e, setDataForm)}
                  name="Nama_Posisi"
                  value={dataForm.Nama_Posisi || ""}
                />
              </div>
              <div className="mb-3">
                <label className="block mb-1 font-medium text-gray-700 text-sm">
                  Country
                </label>
                <select
                  className="p-2 border rounded-md w-full text-sm"
                  onChange={(e) => handleInputChange(e, setDataForm)}
                  name="Lokasi"
                  value={dataForm.Lokasi || ""}
                >
                  <option value="">Choose Country</option>
                  {negaraList.map((negara, index) => (
                    <option key={index} value={negara}>
                      {negara}
                    </option>
                  ))}
                </select>
              </div>
              <div className="mb-3">
                <label className="block mb-1 font-medium text-gray-700 text-sm">
                  Position Level
                </label>

                <select
                  className="p-2 border rounded-md w-full text-sm"
                  onChange={(e) => handleInputChange(e, setDataForm)}
                  name="Level_Posisi"
                  value={dataForm.Level_Posisi || ""}
                >
                  <option value="">Choose Posisition</option>
                  <option value="Begginer ">Begginer</option>
                  <option value="Intermediate">Intermediate</option>
                  <option value="Senior">Senior</option>
                </select>
              </div>
              <div className="mb-3">
                <label className="block mb-1 font-medium text-gray-700 text-sm">
                  Job description
                </label>
                <textarea
                  type="text"
                  placeholder="We are seeking a highly skilled Full Stack Developer to join our dynamic and innovative team. "
                  className="p-2 border rounded-md w-full text-sm"
                  onChange={(e) => handleInputChange(e, setDataForm)}
                  name="Job_description"
                  value={dataForm.Job_description || ""}
                />
              </div>
              <div className="mb-3">
                <label className="block mb-1 font-medium text-gray-700 text-sm">
                  Key Responsibilities
                </label>
                <textarea
                  type="text"
                  placeholder="Format  : ' Build, test, deploy highly responsive web applications.' "
                  className="p-2 border rounded-md w-full text-sm"
                  onChange={(e) => handleInputChange(e, setDataForm)}
                  name="Key_Responsibilities"
                  value={dataForm.Key_Responsibilities || ""}
                />
              </div>

              <div className="mb-3">
                {/* Form fields remain the same but fix file input */}
                <div className="mb-3">
                  <label className="block mb-1 font-medium text-gray-700 text-sm">
                    Skills Required
                  </label>
                  <textarea
                    type="text"
                    placeholder="Format  : ' Html,Css,React ' "
                    className="p-2 border rounded-md w-full text-sm"
                    onChange={(e) => handleInputChange(e, setDataForm)}
                    name="Skills_Required"
                    value={dataForm.Skills_Required || ""}
                  />
                </div>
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
      </div>
    </>
  );
}
