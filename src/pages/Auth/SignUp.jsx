import React, { useState } from "react";
import { supabase } from "../../../supabaseClient";
import { useNavigate } from "react-router-dom";
import VerificationNotice from "./VerificationNotice";
function LoadingOverlay() {
  return (
    <div className="z-10 absolute inset-0 flex justify-center items-center bg-white/70 backdrop-blur-sm">
      <div className="border-4 border-indigo-600 border-t-transparent rounded-full w-12 h-12 animate-spin" />
    </div>
  );
}
export default function SignUp() {
  const navigate = useNavigate(); //deklarasi navigate
  const [loading, setLoading] = useState(false); // loading state
  const [needsVerify, setNeedsVerify] = useState(false);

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
    setLoading(true);

    try {
      // 1. Registrasi akun
      const { data: signUpData, error: signUpError } =
        await supabase.auth.signUp({
          email: formData.email,
          password: formData.password,
        });
      if (signUpError) throw signUpError;

      const userId = signUpData.user.id;

      // 2. Cek apakah sudah punya profil
      const { data: existingProfile, error: profileErr } = await supabase
        .from("Profile_user")
        .select("user_id")
        .eq("user_id", userId)
        .single();

      if (existingProfile) {
        setError("You already have an account.");
        return;
      }

      // 3. Insert ke Profile_user
      const { error: insertErr } = await supabase.from("Profile_user").insert({
        user_id: userId,
        nama: formData.name,
        role: formData.role,
      });

      if (insertErr) {
        // Deteksi error foreign key
        if (insertErr.message.includes("foreign key constraint")) {
          setError("Data user tidak lengkap. Coba daftar ulang nanti.");
        } else {
          throw insertErr;
        }
        return;
      }

      // 4. Tampilkan notifikasi verifikasi
      setNeedsVerify(true);
    } catch (err) {
      console.error("REGISTRATION ERROR:", err);
      if (err.message.includes("User already registered")) {
        setError("You already have an account.");
      } else {
        setError(err.message || "Gagal registrasi.");
      }
    } finally {
      setLoading(false);
    }
  };

  if (needsVerify) return <VerificationNotice email={formData.email} />;

  return (
    <>
      <div className="flex justify-center items-center bg-gradient-to-r from-white-50 via-indigo-400 to-white-100 px-4 sm:px-6 lg:px-8 py-12 min-h-screen -100">
        <div className="bg-white shadow-lg p-8 rounded-lg w-full max-w-md">
          {loading && <LoadingOverlay />} {/* spinner overlay */}
          <h2 className="font-bold text-2xl text-center">Buat Akun </h2>
          <p className="text-gray-500 text-center">Isi Form dibawah ini </p>
          {error && (
            <div className="bg-red-100 mt-4 p-2 rounded text-red-700 text-sm">
              {error}
            </div>
          )}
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
                value={formData.role}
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
            <a href="/login" className="text-blue-500 underline">
              Login
            </a>
          </p>
        </div>
      </div>
    </>
  );
}
