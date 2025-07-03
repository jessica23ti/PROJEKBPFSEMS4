import React, { useState } from "react";
import { supabase } from "../../../supabaseClient";
import { Navigate, useNavigate } from "react-router-dom";
export default function SignUp() {
  const navigate = useNavigate(); //deklarasi navigate

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    role: "",
    name: "",
  });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    //ketika ada perbahan di input
    const { name, value } = e.target;
    console.log("Name:", name, "Value:", value);
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      // 4. DAFTARKAN USER KE SUPABASE AUTH
      const { data: signUpData, error: signUpError } =
        await supabase.auth.signUp({
          email: formData.email,
          password: formData.password,
        });

      if (signUpError) throw signUpError;

      const userId = signUpData.user.id;

      // 5. SIMPAN DATA KE TABEL "recruiters"
      const { error: insertError } = await supabase
        .from("Profile_Perusahaan")
        .insert({
          user_id: userId,
          nama_perusahaan: formData.name,
          role: formData.role,
        });
      // console.log("Data yang dikirim:", formData);

      if (insertError) throw insertError;

      if (formData.role == "Pelamar") {
        navigate("/");
      } else {
        navigate("/DashboardPerusahaan");
      }
      // 6. ARAHKAN USER KE DASHBOARD
    } catch (err) {
      setError(err.message || "Gagal registrasi");
    }
  };
  return (
    <>
      <div className="flex justify-center items-center bg-gradient-to-r from-white-50 via-indigo-400 to-white-100 px-4 sm:px-6 lg:px-8 py-12 min-h-screen -100">
        <div className="bg-white shadow-lg p-8 rounded-lg w-full max-w-md">
          <h2 className="font-bold text-2xl text-center">Buat Akun </h2>
          <p className="text-gray-500 text-center">Isi Form dibawah ini </p>
          <form className="mt-6" onSubmit={handleSubmit}>
            <div className="mb-4">
              <label className="block font-medium text-gray-700 text-sm">
                Email*
              </label>
              <input
                type="email"
                required
                className="block mt-1 px-3 py-2 border border-gray-300 rounded-md w-full"
                placeholder="mail@example.com"
                name="email"
                onChange={handleChange}
              />
            </div>
            <div className="mb-4">
              <label className="block font-medium text-gray-700 text-sm">
                Nama
              </label>
              <input
                type="text"
                required
                className="block mt-1 px-3 py-2 border border-gray-300 rounded-md w-full"
                placeholder="PT JessicaTechMaju / Jessica Nathania"
                name="name"
                onChange={handleChange}
              />
            </div>

            <div className="mb-4">
              <label className="block font-medium text-gray-700 text-sm">
                Password*
              </label>
              <input
                type="password"
                required
                name="password"
                className="block mt-1 px-3 py-2 border border-gray-300 rounded-md w-full"
                placeholder="Masukkan Password anda"
                onChange={handleChange}
              />
            </div>
            <div className="mb-4">
              <label className="block font-medium text-gray-700 text-sm">
                Jenis Akun
              </label>
              <select
                required
                name="role"
                className="block mt-1 px-3 py-2 border border-gray-300 rounded-md w-full"
                onChange={handleChange}
              >
                <option disabled value="">
                  Pilih Opsi
                </option>
                <option value="Recruiter">Recruiter</option>
                <option value="Pelamar">Pelamar</option>
              </select>
            </div>

            <button className="bg-blue-500 hover:bg-blue-600 py-2 rounded-md w-full font-bold text-white">
              Regrister
            </button>
          </form>

          <p className="mt-4 text-center">
            Sudah Punya Akun ?{" "}
            <a href="/login" className="text-blue-500">
              Login
            </a>
          </p>
        </div>
      </div>
    </>
  );
}
