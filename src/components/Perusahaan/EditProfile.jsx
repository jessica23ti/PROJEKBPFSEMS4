import React, { useState } from "react";
import Modal from "react-modal";
import { toast } from "react-toastify";
import { getCurrentUserId } from "../../../model/userModel"; //  ini cara importnya
import { supabase } from "../../../supabaseClient";
function LoadingOverlay() {
  return (
    <div className="z-10 absolute inset-0 flex justify-center items-center bg-white/70 backdrop-blur-sm">
      <div className="border-4 border-indigo-600 border-t-transparent rounded-full w-12 h-12 animate-spin" />
    </div>
  );
}
export const handleInputChange = (e, setState) => {
  const { name, value } = e.target;
  setState((prev) => ({
    ...prev,
    [name]: value,
  }));
  console.log(name, value);
  const handleArrayChange = (index, field, value) => {
    setDataForm((prev) => {
      const updated = [...prev[field]];
      updated[index] = value;
      return { ...prev, [field]: updated };
    });
  };

  const addArrayField = (field) => {
    setDataForm((prev) => ({
      ...prev,
      [field]: [...(prev[field] || []), ""],
    }));
  };

  const removeArrayField = (field, index) => {
    setDataForm((prev) => {
      const updated = [...prev[field]];
      updated.splice(index, 1);
      return { ...prev, [field]: updated };
    });
  };
};
export const handleSubmitUniversal = async ({
  e,
  tableName,
  dataForm,
  onSuccess,
  setLoading,
  onConflictKey,
  setError,
  bucketName = null, // nama bucket storage
  fileFieldName = null, // nama field di form yang berisi file
  filePrefix = "", // prefix path opsional
}) => {
  e.preventDefault();
  setError("");
  setLoading(true);

  try {
    const userId = await getCurrentUserId();
    const payload = { ...dataForm, user_id: userId };

    // Ubah string dengan koma menjadi array
    Object.entries(payload).forEach(([key, value]) => {
      if (typeof value === "string" && value.includes(",")) {
        payload[key] = value
          .split(",")
          .map((item) => item.trim())
          .filter((item) => item.length > 0);
      }
    });

    // Upload file jika ada
    if (bucketName && fileFieldName && dataForm[fileFieldName]) {
      const file = dataForm[fileFieldName];
      const filePath = `${filePrefix}${Date.now()}-${file.name}`;

      const { data, error: uploadError } = await supabase.storage
        .from(bucketName)
        .upload(filePath, file);

      if (uploadError) throw uploadError;

      const {
        data: { publicUrl },
      } = supabase.storage.from(bucketName).getPublicUrl(filePath);

      payload[fileFieldName] = publicUrl;
    }

    // INSERT or UPDATE (upsert)
    const { error: upsertError } = await supabase
      .from(tableName)
      .upsert([payload], { onConflict: onConflictKey });

    if (upsertError) throw upsertError;

    if (typeof onSuccess === "function") onSuccess();
  } catch (err) {
    toast.error(err.message || "Gagal menyimpan data!");
    setError(err.message || "Gagal menyimpan");
  } finally {
    setLoading(false);
  }
};
export default function EditProfile({ modal2isOpen, onCancel, onSaved }) {
  const [error, setError] = useState("");
  const [dataForm, setDataForm] = useState({});
  const [loading, setLoading] = useState(false); // ✅ boolean, bukan string
  const handleSubmit = (e) => {
    handleSubmitUniversal({
      e,
      tableName: "Profile_user",
      dataForm,
      onConflictKey: "user_id",
      onSuccess: onSaved,
      setLoading,
      setError,
    });
  };
  return (
    <div>
      <Modal
        isOpen={modal2isOpen}
        className="outline-none"
        overlayClassName="fixed inset-0 bg-black/50 flex items-center justify-center"
      >
        <div className="bg-white shadow-lg rounded-lg w-full min-w-[500px] max-w-2xl max-h-[600px] overflow-y-auto">
          {/* Header */}
          {loading && <LoadingOverlay />} {/* spinner overlay */}
          <div className="flex justify-between items-center p-4 border-b">
            <h1 className="font-semibold text-lg">Edit Profile Anda</h1>
            <button className="font-light text-2xl" onClick={onCancel}>
              &times;
            </button>
          </div>
          <div className="px-6 py-4 w-full">
            <h3 className="mb-2 font-semibold text-gray-800">
              Form Edit Profile
            </h3>
            <form className="w-full" onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="block mb-1 font-medium text-gray-700 text-sm">
                  Nama Perusahaan
                </label>
                <input
                  type="text"
                  placeholder="Jessica Tech"
                  className="p-2 border rounded-md w-full text-sm"
                  onChange={(e) => handleInputChange(e, setDataForm)}
                  name="Nama_Perusahaan"
                  value={dataForm.Nama_Perusahaan || ""}
                />
              </div>
              <div className="mb-3">
                <label className="block mb-1 font-medium text-gray-700 text-sm">
                  Moto Profesional
                </label>
                <textarea
                  type="text"
                  placeholder="Berkomitmen untuk memberikan solusi terbaik di bidang digital marketing."
                  className="p-2 border rounded-md w-full text-sm"
                  onChange={(e) => handleInputChange(e, setDataForm)}
                  name="Moto_Profesional"
                  value={dataForm.Moto_Profesional || ""}
                />
              </div>
              <div className="mb-3">
                <label className="block mb-1 font-medium text-gray-700 text-sm">
                  Lokasi
                </label>
                <input
                  type="text"
                  className="p-2 border rounded-md w-full text-sm"
                  onChange={(e) => handleInputChange(e, setDataForm)}
                  name="Lokasi"
                  value={dataForm.Lokasi || ""}
                />
              </div>
              <div className="mb-3">
                <label className="block mb-1 font-medium text-gray-700 text-sm">
                  Nomor Telepon Perusahaan
                </label>
                <input
                  type="text"
                  className="p-2 border rounded-md w-full text-sm"
                  onChange={(e) => handleInputChange(e, setDataForm)}
                  name="Nomor_Telepon_Perusahaan"
                  value={dataForm.Nomor_Telepon_Perusahaan || ""}
                />
              </div>
              <div className="mb-3">
                <label className="block mb-1 font-medium text-gray-700 text-sm">
                  Website Perusahaan
                </label>
                <input
                  type="text"
                  className="p-2 border rounded-md w-full text-sm"
                  onChange={(e) => handleInputChange(e, setDataForm)}
                  name="Website_Perusahaan"
                  value={dataForm.Website_Perusahaan || ""}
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
      </Modal>
    </div>
  );
}
