import { useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "../../../supabaseClient";

export default function ResetPassword() {
  /* ---------- state ---------- */
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false); // true setelah link terkirim

  /* ---------- handler ---------- */
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const { error } = await supabase.auth.resetPasswordForEmail(
        email.trim().toLowerCase(),
        {
          redirectTo: `${window.location.origin}/update-password`,
          // halaman front-end tujuan setelah user klik link (opsional)
        }
      );

      if (error) throw error;
      setSent(true); // tampilkan pesan sukses
    } catch (err) {
      setError(err.message || "Gagal mengirim link reset password.");
    } finally {
      setLoading(false);
    }
  };

  /* ---------- UI ---------- */
  return (
    <div className="flex justify-center items-center bg-gradient-to-r from-white via-indigo-400/30 to-white px-4 py-12 min-h-screen">
      <div className="relative bg-white shadow-lg p-8 rounded-lg w-full max-w-md">
        {/* Loading spinner */}
        {loading && (
          <div className="absolute inset-0 flex justify-center items-center bg-white/70 rounded-lg">
            <div className="border-4 border-indigo-600 border-t-transparent rounded-full w-10 h-10 animate-spin" />
          </div>
        )}

        <h2 className="font-bold text-2xl text-center">Reset Password</h2>
        <p className="mb-6 text-gray-500 text-center">
          Masukkan e‑mail Anda untuk menerima link reset password
        </p>

        {/* sukses */}
        {sent ? (
          <div className="space-y-4">
            <div className="bg-green-50 px-4 py-3 border border-green-400 rounded text-green-700 text-center">
              Link reset sudah dikirim ke <strong>{email}</strong>.<br />
              Periksa kotak masuk (atau folder spam) lalu ikuti instruksi di
              e‑mail.
            </div>

            {/* tombol buka Gmail */}
            <a
              href="https://mail.google.com/mail/u/0/#inbox"
              target="_blank"
              rel="noopener noreferrer"
              className="block bg-indigo-500 hover:bg-indigo-600 py-2 rounded-md w-full font-semibold text-white text-center transition"
            >
              Buka Gmail
            </a>
          </div>
        ) : (
          /* form */
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="bg-red-100 px-3 py-2 rounded text-red-700 text-sm">
                {error}
              </div>
            )}

            <div>
              <label className="block font-medium text-gray-700 text-sm">
                Email *
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-gray-100 mt-1 px-3 py-2 border border-gray-300 rounded-md w-full"
                placeholder="mail@example.com"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="bg-indigo-600 hover:bg-indigo-700 py-2 rounded-md w-full font-bold text-white"
            >
              Kirim Link Reset Password
            </button>
          </form>
        )}

        <p className="mt-4 text-sm text-center">
          <Link to="/login" className="text-blue-600 hover:underline">
            Kembali ke Login
          </Link>
        </p>
      </div>
    </div>
  );
}
