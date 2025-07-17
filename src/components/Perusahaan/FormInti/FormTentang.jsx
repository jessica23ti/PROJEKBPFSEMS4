import React, { useState } from "react";
import { bidangPerusahaan } from "./bidangPerusahaan";
import { toast } from "react-toastify";
import { getCurrentUserId } from "../../../../model/userModel"; //  ini cara importnya
import { supabase } from "../../../../supabaseClient";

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
  onConflictKey,
  onSuccess,
  setLoading,
  setError,
}) => {
  e.preventDefault();
  setError("");
  setLoading(true);

  try {
    const userId = await getCurrentUserId();
    const payload = { ...dataForm, user_id: userId };

    // di handleSubmitUniversal
    Object.entries(payload).forEach(([key, value]) => {
      if (typeof value === "string" && value.includes(",")) {
        payload[key] = value
          .split(",")
          .map((item) => item.trim())
          .filter((item) => item.length > 0);
      }
    });

    const { error: upsertError } = await supabase
      .from(tableName)
      .upsert(payload, { onConflict: [onConflictKey] });

    if (upsertError) throw upsertError;

    if (typeof onSuccess === "function") onSuccess();
  } catch (err) {
    toast.error(err.message || "Gagal menyimpan data!");
    setError(err.message || "Gagal menyimpan");
  } finally {
    setLoading(false);
  }
};

export const FormTentang = ({ onSaved, onCancel }) => {
  const [error, setError] = useState("");
  const [dataForm, setDataForm] = useState({});
  const [loading, setLoading] = useState(false); // ✅ boolean, bukan string
  const handleSubmit = (e) =>
    handleSubmitUniversal({
      e,
      tableName: "Desk_profile_perusahaan",
      dataForm,
      onConflictKey: "user_id",
      onSuccess: onSaved,
      setLoading,
      setError,
    });
  return (
    <>
      <div className="px-6 py-4 w-full">
        {" "}
        {/* Padding horizontal biar rapi */}
        <h3 className="mb-2 font-semibold text-gray-800">
          Form Tambah Tentang
        </h3>
        <form className="w-full" onSubmit={handleSubmit}>
          <textarea
            rows="6"
            className="p-2 border rounded-md focus:outline-none focus:ring focus:ring-blue-300 w-full text-sm resize-none"
            placeholder="Tulis tentang dirimu di sini..."
            onChange={(e) => handleInputChange(e, setDataForm)}
            name="Deskripsi_Perusahaan"
            value={dataForm.Deskripsi_Perusahaan || ""}
          />
          <h3 className="mb-2 font-semibold text-gray-800">Bidang</h3>
          <p className="mb-4 text-gray-600">
            Tunjukkan Perusahaan Anda Bergerak di Bidang Apa.
          </p>
          <div className="mb-4">
            <select
              name="Bidang"
              value={dataForm.Bidang || ""}
              className="mt-2 rounded-xl w-full"
              onChange={(e) => handleInputChange(e, setDataForm)}
            >
              <option>Pilih Bidang</option>
              {bidangPerusahaan.map((bidang, index) => (
                <option key={index} value={bidang}>
                  {bidang}
                </option>
              ))}
            </select>
          </div>

          <div className="flex justify-end mt-3">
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
export const FormPendidikan = ({ onSaved, onCancel }) => {
  const [error, setError] = useState("");
  const [dataForm, setDataForm] = useState({});
  const [loading, setLoading] = useState(false); // ✅ boolean, bukan string
  const handleSubmit = (e) =>
    handleSubmitUniversal({
      e,
      tableName: "Sejarah_Perusahaan",
      dataForm,
      onConflictKey: "user_id",
      onSuccess: onSaved,
      setLoading,
      setError,
    });
  return (
    <>
      <div className="px-6 py-4 w-full">
        {" "}
        {/* Padding horizontal biar rapi */}
        <h3 className="mb-2 font-semibold text-gray-800">
          Form Sejarah Perusahaan
        </h3>
        <form className="w-full" onSubmit={handleSubmit}>
          <label className="block mb-1 font-medium text-gray-700 text-sm">
            Tahun Berdiri
          </label>
          <input
            type="number"
            placeholder="Contoh: 2005"
            className="p-2 border rounded-md focus:outline-none focus:ring focus:ring-blue-300 w-full text-sm resize-none"
            onChange={(e) => handleInputChange(e, setDataForm)}
            name="Tahun_Berdiri"
            value={dataForm.Tahun_Berdiri || ""}
          />
          <label className="block mb-1 font-medium text-gray-700 text-sm">
            Pendiri
          </label>
          <input
            type="text"
            placeholder="Nama pendiri perusahaan"
            className="p-2 border rounded-md focus:outline-none focus:ring focus:ring-blue-300 w-full text-sm resize-none"
            onChange={(e) => handleInputChange(e, setDataForm)}
            name="Pendiri"
            value={dataForm.Pendiri || ""}
          />
          <label className="block mb-1 font-medium text-gray-700 text-sm">
            Gambaran Besar Sejarah Perusahaan
          </label>
          <textarea
            rows="4"
            placeholder="Ceritakan bagaimana perusahaan ini berdiri dan berkembang..."
            className="p-2 border-gray-700 rounded-md focus:outline-none w-full text-sm resize-none"
            onChange={(e) => handleInputChange(e, setDataForm)}
            name="Sejarah_Perusahaan"
            value={dataForm.Sejarah_Perusahaan || ""}
          ></textarea>

          <label className="block mb-1 font-medium text-gray-700 text-sm">
            Tonggak Pencapaian Penting (opsional)
          </label>
          <input
            type="text"
            placeholder="Contoh: Juara 1, Juara 2, Juara 3"
            className="p-2 border rounded-md focus:outline-none focus:ring focus:ring-blue-300 w-full text-sm resize-none"
            onChange={(e) => handleInputChange(e, setDataForm)}
            name="Pencapaian"
            value={dataForm.Pencapaian || ""}
          />

          <label className="block mb-1 font-medium text-gray-700 text-sm">
            Keunggulan
          </label>
          <input
            type="text"
            placeholder="Contoh: Jaringan Luas di Seluruh Indonesia,Akreditasi A"
            className="p-2 border rounded-md focus:outline-none focus:ring focus:ring-blue-300 w-full text-sm resize-none"
            onChange={(e) => handleInputChange(e, setDataForm)}
            name="Keunggulan"
            value={dataForm.Keunggulan || ""}
          />

          <div className="flex justify-end mt-3">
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
              placeholder="Contoh : 
1. Produk A  :  Penjelasan produk A 
2. Layanan B  : Penjelasan produk B"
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
