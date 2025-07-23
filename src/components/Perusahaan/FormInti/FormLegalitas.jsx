import React, { useState } from "react";
import { toast } from "react-toastify";
import { getCurrentUserId } from "../../../../model/userModel"; //  ini cara importnya
import { supabase } from "../../../../supabaseClient";
export const handleInputChange = (e, setState) => {
  const { name, value, type, files } = e.target;

  // Handle file inputs differently
  const inputValue = type === "file" ? files[0] : value;

  setState((prev) => ({
    ...prev,
    [name]: inputValue,
  }));
};

// Separate array handling functions for better organization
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

export const handleSubmitUniversal = async ({
  e,
  tableName,
  dataForm,
  onConflictKey,
  onSuccess,
  setLoading,
  setError,
  bucketName = null,
  fileFieldName = null,
  filePrefix = "",
}) => {
  e.preventDefault();
  setError("");
  setLoading(true);

  try {
    // Validate required parameters
    if (!tableName || typeof tableName !== "string") {
      throw new Error("Nama tabel harus disediakan");
    }

    // Get current user ID
    const userId = await getCurrentUserId();
    if (!userId) {
      throw new Error("User tidak terautentikasi");
    }

    // Prepare payload
    const payload = { ...dataForm, user_id: userId };

    // Convert comma-separated strings to arrays
    Object.entries(payload).forEach(([key, value]) => {
      if (typeof value === "string" && value.includes(",")) {
        payload[key] = value
          .split(",")
          .map((item) => item.trim())
          .filter(Boolean);
      }
    });

    // Handle file upload if needed
    if (bucketName && fileFieldName && dataForm[fileFieldName]) {
      const file = dataForm[fileFieldName];

      if (!(file instanceof File)) {
        throw new Error("File tidak valid - harus berupa File object");
      }

      // Validate file type
      const validExtensions = ["jpg", "jpeg", "png", "webp", "pdf"];
      const fileExtension = file.name.split(".").pop().toLowerCase();

      if (!validExtensions.includes(fileExtension)) {
        throw new Error(
          "Hanya file JPG, PNG, WEBP, atau PDF yang diperbolehkan"
        );
      }

      // Create clean filename
      const cleanName = (dataForm.nama || "legalitas")
        .toLowerCase()
        .normalize("NFD")
        .replace(/\s+/g, "-")
        .replace(/[^a-z0-9-]/g, "")
        .substring(0, 50);

      const filePath = `${filePrefix}${Date.now()}-${cleanName}.${fileExtension}`;

      // Upload file to Supabase Storage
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

    // Insert/update data
    const { data, error: upsertError } = await supabase
      .from(tableName)
      .upsert([payload], { onConflict: onConflictKey })
      .select();

    if (upsertError) throw upsertError;

    // Call success callback if provided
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
export const FormLegalitas = ({ onCancel, onSaved }) => {
  const [error, setError] = useState("");
  const [dataForm, setDataForm] = useState({});
  const [loading, setLoading] = useState(false); // ✅ boolean, bukan string
  const handleSubmit = (e) => {
    handleSubmitUniversal({
      e,
      tableName: "Legalitas_Perusahaan",
      dataForm,
      onConflictKey: "user_id",
      onSuccess: onSaved,
      setLoading,
      setError,
      bucketName: "gambar-legalitas",
      fileFieldName: "image_legalitas",
      filePrefix: "legalitas/",
    });
  };

  return (
    <div className="px-6 py-4 w-full">
      <h3 className="mb-2 font-semibold text-gray-800">
        Form Tambah Legalitas Perusahaan
      </h3>
      <form className="w-full" onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="block mb-1 font-medium text-gray-700 text-sm">
            Jenis Legalitas
          </label>
          <input
            type="text"
            placeholder="Contoh: NIB, SIUP, TDP"
            className="p-2 border rounded-md w-full text-sm"
            onChange={(e) => handleInputChange(e, setDataForm)}
            name="Legalitas"
            value={dataForm.Legalitas || ""}
          />
        </div>
        <div className="mb-3">
          <label className="block mb-1 font-medium text-gray-700 text-sm">
            Nomor Legalitas
          </label>
          <input
            type="number"
            placeholder="Contoh: 1234567890"
            className="p-2 border rounded-md w-full text-sm"
            onChange={(e) => handleInputChange(e, setDataForm)}
            name="Nomor_Legalitas"
            value={dataForm.Nomor_Legalitas || ""}
          />
        </div>
        <div className="mb-3">
          <label className="block mb-1 font-medium text-gray-700 text-sm">
            Tanggal Diterbitkan
          </label>
          <input
            type="date"
            className="p-2 border rounded-md w-full text-sm"
            onChange={(e) => handleInputChange(e, setDataForm)}
            name="Tanggal_diterbitkan"
            value={dataForm.Tanggal_diterbitkan || ""}
          />
        </div>
        <div className="mb-3">
          <label className="block mb-1 font-medium text-gray-700 text-sm">
            URL Gambar Dokumen Legal
          </label>
          <input
            type="text"
            className="p-2 border rounded-md w-full text-sm"
            onChange={(e) => handleInputChange(e, setDataForm)}
            name="URL"
            value={dataForm.URL || ""}
          />
        </div>
        {/* Form fields remain the same but fix file input */}
        <div className="mb-3">
          <label className="block mb-1 font-medium text-gray-700 text-sm">
            Gambar Sertifikasi
          </label>
          <input
            type="file"
            className="p-2 border rounded-md w-full text-sm"
            onChange={(e) => handleInputChange(e, setDataForm)}
            name="image_legalitas"
            accept="image/*"
          />
          {dataForm.image_penghargaan && (
            <div className="mt-1 text-gray-500 text-xs">
              File terpilih: {dataForm.image_sertifikasi.name}
            </div>
          )}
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
  );
};

// export const FormStrukturOrganisasi = ({ onCancel, onSaved }) => {
//   const [divisiList, setDivisiList] = useState([{ nama: "", jumlah: "" }]);
//   const [fileDiagram, setFileDiagram] = useState(null);
//   const [error, setError] = useState("");
//   const [dataForm, setDataForm] = useState({});
//   const [loading, setLoading] = useState(false); // ✅ boolean, bukan string
//   const handleSubmit = (e) => {
//     handleSubmitUniversal({
//       e,
//       tableName: "Legalitas_Perusahaan",
//       dataForm,
//       onConflictKey: "user_id",
//       onSuccess: onSaved,
//       setLoading,
//       setError,
//     });
//   };
//   const handleDivisiChange = (index, field, value) => {
//     const updated = [...divisiList];
//     updated[index][field] = value;
//     setDivisiList(updated);
//   };

//   const handleAddDivisi = () => {
//     setDivisiList([...divisiList, { nama: "", jumlah: "" }]);
//   };
//   return (
//     <div className="px-6 py-4 w-full max-h-[600px] overflow-y-auto">
//       <h3 className="mb-2 font-semibold text-gray-800">Struktur Organisasi</h3>
//       <form className="w-full" onSubmit={handleSubmit}>
//         {/* Scrollable divisi list */}
//         <div className="pr-1 max-h-[300px] overflow-y-auto">
//           {divisiList.map((divisi, index) => (
//             <div
//               key={index}
//               className="space-y-2 bg-gray-50 mb-4 p-3 border rounded-md"
//             >
//               <input
//                 type="text"
//                 className="p-2 border rounded w-full text-sm"
//                 placeholder={`Nama Divisi #${index + 1}`}
//                 value={dataForm.Nama_Sertifikasi || ""}
//                 name=""
//                 onChange={(e) => handleInputChange(e, setDataForm)}
//               />
//               <input
//                 type="number"
//                 className="p-2 border rounded w-full text-sm"
//                 placeholder="Jumlah anggota (opsional)"
//                 value={divisi.jumlah}
//                 onChange={(e) =>
//                   handleDivisiChange(index, "jumlah", e.target.value)
//                 }
//               />
//             </div>
//           ))}
//         </div>

//         <button
//           type="button"
//           className="mb-4 px-4 py-1 border border-blue-500 rounded-md text-blue-500"
//           onClick={handleAddDivisi}
//         >
//           + Tambah Divisi
//         </button>

//         <div className="mb-4">
//           <label className="block mb-1 font-medium text-sm">
//             Upload Diagram Organisasi (opsional)
//           </label>
//           <input
//             type="file"
//             accept="image/*"
//             onChange={(e) => setFileDiagram(e.target.files[0])}
//             className="text-sm"
//           />
//         </div>

//         <div className="flex justify-end">
//           <button
//             type="button"
//             onClick={onCancel}
//             className="bg-gray-200 hover:bg-gray-300 mr-2 px-4 py-1 rounded-md text-sm"
//           >
//             Batal
//           </button>
//           <button
//             type="submit"
//             className="bg-blue-600 hover:bg-blue-700 px-4 py-1 rounded-md text-white text-sm"
//           >
//             Simpan
//           </button>
//         </div>
//       </form>
//     </div>
//   );
// };
