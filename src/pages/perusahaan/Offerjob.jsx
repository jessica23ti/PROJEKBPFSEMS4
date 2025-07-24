import React, { useState, useEffect } from "react";
import { toast } from "react-toastify";
import { getCurrentUserId, updateDataSupabase } from "../../../model/userModel"; //  ini cara importnya
import { supabase } from "../../../supabaseClient";
import { Select } from "react-day-picker";
export const handleInputChange = (e, setState) => {
  const { name, value, type, files } = e.target;

  setState((prev) => ({
    ...prev,
    [name]: type === "file" ? files[0] : value,
  }));
};

export default function Offerjob({ onCancel, onSaved, data }) {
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
                  placeholder="Contoh: Top Brand Award"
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
                  <option value="">Pilih Negara</option>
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
                  <option value="">Pilih Posisi</option>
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
                  placeholder="We are seeking a highly skilled Full Stack Developer to join our dynamic and innovative team. The ideal candidate will have a passion for developing scalable web applications and working across the entire technology stack, including front-end and back-end development. You will have the opportunity to work with the latest technologies and contribute to exciting projects that impact our users directly"
                  className="p-2 border rounded-md w-full text-sm"
                  onChange={(e) => handleInputChange(e, setDataForm)}
                  name="Job_description"
                  value={dataForm.Job_description || ""}
                />
              </div>
              <div className="mb-3">
                <label className="block mb-1 font-medium text-gray-700 text-sm">
                  Key_Responsibilities
                </label>
                <textarea
                  type="text"
                  placeholder="We are seeking a highly skilled Full Stack Developer to join our dynamic and innovative team. The ideal candidate will have a passion for developing scalable web applications and working across the entire technology stack, including front-end and back-end development. You will have the opportunity to work with the latest technologies and contribute to exciting projects that impact our users directly"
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
                    placeholder=""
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
