import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../../../supabaseClient";

export default function UpdatePassword() {
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  // cek apakah recovery token valid (opsional)
  useEffect(() => {
    const { hash } = window.location;
    if (!hash.includes("type=recovery")) {
      setError("Token reset tidak valid atau kadaluarsa.");
    }
  }, []);

  /* ...imports & state tetap sama... */

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (password !== confirm) {
      setError("Password dan konfirmasi tidak cocok.");
      return;
    }
    setLoading(true);
    setError("");

    try {
      /* 1. Perbarui password */
      const { error: updateErr } = await supabase.auth.updateUser({ password });
      if (updateErr) throw updateErr;

      /* 2. Ambil session terbaru */
      const {
        data: { session },
        error: sessErr,
      } = await supabase.auth.getSession();
      if (sessErr || !session)
        throw sessErr || new Error("Session tidak ditemukan");

      /* 3. Ambil role dari Profile_user */
      const { data: profile, error: profErr } = await supabase
        .from("Profile_user")
        .select("role")
        .eq("user_id", session.user.id)
        .single();
      if (profErr || !profile)
        throw profErr || new Error("Profil tidak ditemukan");

      /* 4. Tampilkan pesan sukses & redirect berdasarkan role */
      setSuccess(true);
      setTimeout(() => {
        if (profile.role === "Recruiter") {
          navigate("/DashboardPerusahaan");
        } else {
          navigate("/");
        }
      }, 1500);
    } catch (err) {
      setError(err.message || "Gagal memperbarui password.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center items-center bg-gradient-to-r from-white via-indigo-400/30 to-white px-4 min-h-screen">
      <div className="relative bg-white shadow-lg p-8 rounded-2xl w-full max-w-md">
        {loading && (
          <div className="absolute inset-0 flex justify-center items-center bg-white/70 rounded-2xl">
            <div className="border-4 border-indigo-600 border-t-transparent rounded-full w-10 h-10 animate-spin" />
          </div>
        )}

        <h2 className="font-bold text-2xl text-center">Buat Password Baru</h2>

        {success ? (
          <div className="bg-green-50 mt-6 px-4 py-3 border border-green-400 rounded text-green-700 text-center">
            Password berhasil diubah! Mengalihkan ke halaman login...
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 mt-6">
            {error && (
              <div className="bg-red-100 px-3 py-2 rounded text-red-700 text-sm">
                {error}
              </div>
            )}

            <div>
              <label className="block font-medium text-gray-700 text-sm">
                Password baru *
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="bg-gray-100 mt-1 px-3 py-2 border border-gray-300 rounded-md w-full"
                placeholder="••••••••"
              />
            </div>

            <div>
              <label className="block font-medium text-gray-700 text-sm">
                Konfirmasi password *
              </label>
              <input
                type="password"
                required
                value={confirm}
                onChange={(e) => setConfirm(e.target.value)}
                className="bg-gray-100 mt-1 px-3 py-2 border border-gray-300 rounded-md w-full"
                placeholder="••••••••"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="bg-indigo-600 hover:bg-indigo-700 py-2 rounded-md w-full font-bold text-white"
            >
              Perbarui Password
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
