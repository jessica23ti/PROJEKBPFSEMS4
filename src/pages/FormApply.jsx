import React, { useState } from "react";
import { toast } from "react-toastify";
import { getCurrentUserId } from "../../model/userModel"; //  ini cara importnya
import { supabase } from "../../supabaseClient";
import { useLocation } from "react-router-dom";
import { useParams } from "react-router-dom";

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
export default function FormApply({ onSaved }) {
  const [error, setError] = useState("");
  const [dataForm, setDataForm] = useState({});
  const [loading, setLoading] = useState(false);
  const handleSubmit = (e) => {
    handleSubmitUniversal({
      e,
      tableName: "applied_jobs",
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
        <div className="flex justify-center items-center bg-white shadow-md py-4 rounded-lg w-full max-w-xl">
          <div className="px-6 w-[500px] max-h-[100vh] overflow-y-auto">
            <h3 className="mb-3 font-semibold text-lg text-center">
              Apply Pekerjaan
            </h3>
            <form onSubmit={handleSubmit} className="w-full">
              <div className="mb-2">
                <label className="block mb-1 font-medium text-gray-700 text-sm">
                  Motivasi
                </label>
                <textarea
                  name="motivasi"
                  onChange={(e) => handleInputChange(e, setDataForm)}
                  value={dataForm.motivasi || ""}
                  rows={4}
                  className="p-2 border rounded-md w-full text-sm"
                  placeholder="Mengapa kamu tertarik dengan pekerjaan ini?"
                  required
                />
              </div>

              <div className="mb-2">
                <label className="block font-medium text-sm">CV</label>
                <input
                  type="url"
                  name="cv_url"
                  onChange={(e) => handleInputChange(e, setDataForm)}
                  value={dataForm.cv_url || ""}
                  className="p-2 border rounded-md w-full text-sm"
                  placeholder="https://..."
                  required
                />
              </div>

              <div className="mb-2">
                <label className="block font-medium text-sm">NIP/NIK</label>
                <input
                  type="text"
                  name="nik"
                  onChange={(e) => handleInputChange(e, setDataForm)}
                  value={dataForm.nik || ""}
                  className="p-2 border rounded-md w-full text-sm"
                  placeholder="214256421354"
                  required
                />
              </div>
              <div className="mb-2">
                <label className="block font-medium text-sm">Portopolio</label>
                <input
                  type="url"
                  name="Portopolio"
                  onChange={(e) => handleInputChange(e, setDataForm)}
                  value={dataForm.Portopolio || ""}
                  className="p-2 border rounded-md w-full text-sm"
                  placeholder="https://..."
                  required
                />
              </div>
              <div className="mb-2">
                <label className="block font-medium text-sm">
                  Ceritakan Skills Yang Kamu Punya
                </label>
                <textarea
                  type="text"
                  name="Skills"
                  onChange={(e) => handleInputChange(e, setDataForm)}
                  value={dataForm.Skills || ""}
                  className="p-2 border rounded-md w-full text-sm"
                  placeholder="Saya punya kemampuan direact "
                  required
                />
              </div>
              <div className="mb-2">
                <label className="block font-medium text-sm">
                  Pengalaman Organisai yang relate dengan Posisi yang kamu ambil{" "}
                </label>
                <textarea
                  type="text"
                  name="Organisasi"
                  onChange={(e) => handleInputChange(e, setDataForm)}
                  value={dataForm.Organisasi || ""}
                  className="p-2 border rounded-md w-full text-sm"
                  placeholder="Organisasi PMK yang sudah ada saya cantukm kan di JobLinker "
                  required
                />
              </div>

              <div className="flex justify-end mt-4">
                <button
                  type="button"
                  onClick={() => window.history.back()}
                  className="bg-gray-200 hover:bg-gray-300 mr-2 px-4 py-1 rounded-md text-sm"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="bg-blue-600 hover:bg-blue-700 px-4 py-1 rounded-md text-white text-sm"
                >
                  Submit
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}
