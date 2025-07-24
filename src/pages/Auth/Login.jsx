import { useState, useEffect } from "react";
import { data, Link, useNavigate } from "react-router-dom";
import { BsFillExclamationDiamondFill } from "react-icons/bs";
import { supabase } from "../../../supabaseClient";

export default function Login() {
  const navigate = useNavigate();

  /* ---------- state ---------- */
  const [loading, setLoading] = useState(false);
  const [session, setSession] = useState(null);
  const [error, setError] = useState("");
  const [dataForm, setDataForm] = useState({ email: "", password: "" });
  const [needVerify, setNeedVerify] = useState(false); // ⬅️ baru

  /* ---------- input change ---------- */
  const handleChange = (e) =>
    setDataForm({ ...dataForm, [e.target.name]: e.target.value });

  /* ---------- resend verification ---------- */
  const resendVerification = async () => {
    const { error } = await supabase.auth.resend({
      type: "signup",
      email: dataForm.email,
    });
    if (error) setError("Gagal kirim ulang verifikasi.");
    else alert("Link verifikasi dikirim ulang!");
  };

  /* ---------- submit ---------- */
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setNeedVerify(false);
    setLoading(true);

    try {
      // 1) Login
      const { data: loginData, error: loginError } =
        await supabase.auth.signInWithPassword({
          email: dataForm.email.trim().toLowerCase(),
          password: dataForm.password,
        });
      console.log(dataForm.email, dataForm.password);
      if (loginError) {
        setError(
          "Password Atau Username salah, Atau bisa jadi anda belum punya akun "
        );
        return;
      }

      // 2) Verifikasi email_confirmed_at
      const { session } = loginData;
      if (!session.user.email_confirmed_at) {
        setNeedVerify(true);
        setError(
          "Email belum dikonfirmasi. Klik tautan verifikasi di kotak masuk Anda."
        );
        return;
      }

      // 3) Ambil role
      const { data: userProfile, error: profileError } = await supabase
        .from("Profile_user")
        .select("role")
        .eq("user_id", session.user.id)
        .single();

      if (profileError || !userProfile) {
        setError("Gagal mengambil data profil. Silakan coba lagi.");
        return;
      }

      // 4) Routing
      navigate(userProfile.role === "Recruiter" ? "/DashboardPerusahaan" : "/");
    } catch (err) {
      setError(err.message || "Terjadi kesalahan saat login.");
    } finally {
      setLoading(false);
    }
  };

  /* ---------- Auth listener ---------- */
  useEffect(() => {
    supabase.auth
      .getSession()
      .then(({ data: { session } }) => setSession(session));
    const { data: auth } = supabase.auth.onAuthStateChange((_e, s) =>
      setSession(s)
    );
    return () => auth.subscription.unsubscribe();
  }, []);

  /* ---------- Auto‑redirect ---------- */

  useEffect(() => {
    if (session && !loading) {
      // ambil role & redirect di sini
      (async () => {
        const { data: profile } = await supabase
          .from("Profile_user")
          .select("role")
          .eq("user_id", session.user.id)
          .single();

        if (profile?.role === "Recruiter") {
          navigate("/DashboardPerusahaan");
        } else {
          navigate("/ProfileGuest");
        }
      })();
    }
  }, [session, loading, navigate]);

  /* ---------- komponen kecil ---------- */
  const LoadingOverlay = () => (
    <div className="absolute inset-0 flex justify-center items-center bg-white/70 rounded-3xl">
      <div className="border-4 border-indigo-600 border-t-transparent rounded-full w-10 h-10 animate-spin" />
    </div>
  );

  const errorInfo = error && (
    <div className="flex items-center bg-red-200 mb-4 p-3 rounded text-gray-700 text-sm">
      <BsFillExclamationDiamondFill className="me-2 text-red-600 text-lg" />
      {error}
      {needVerify && (
        <button
          onClick={resendVerification}
          className="ml-auto text-blue-600 text-xs underline"
        >
          Kirim ulang verifikasi
        </button>
      )}
    </div>
  );

  /* ---------- render ---------- */
  return (
    <div className="flex justify-center items-center bg-gradient-to-r from-white via-indigo-400/30 to-white px-4 py-12 min-h-screen">
      <div className="relative bg-white shadow-lg p-10 rounded-3xl w-full max-w-md">
        {loading && <LoadingOverlay />}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="text-center">
            <h3 className="font-extrabold text-gray-900 text-4xl">Login</h3>
            <p className="mt-2 text-gray-600 text-sm">
              Masukkan e‑mail dan password
            </p>
          </div>

          {/* login google */}
          <button
            type="button"
            className="flex justify-center items-center bg-gray-200 hover:bg-gray-300 px-4 py-3 rounded-2xl w-full font-medium text-gray-800 text-sm"
            onClick={async () => {
              const { error } = await supabase.auth.signInWithOAuth({
                provider: "google",
              });
              if (error) setError(error.message);
            }}
          >
            <img
              className="mr-2 h-5"
              src="https://raw.githubusercontent.com/Loopple/loopple-public-assets/main/motion-tailwind/img/logos/logo-google.png"
              alt="Google Logo"
            />
            Login dengan Google
          </button>

          <div className="flex items-center">
            <hr className="flex-grow border-gray-300" />
            <span className="mx-4 text-gray-500 text-sm">or</span>
            <hr className="flex-grow border-gray-300" />
          </div>

          {errorInfo}

          <div>
            <label className="block font-medium text-gray-700 text-sm">
              Email *
            </label>
            <input
              name="email"
              type="email"
              required
              placeholder="mail@example.com"
              className="bg-gray-100 mt-1 px-4 py-3 border border-gray-300 rounded-xl w-full"
              onChange={handleChange}
            />
          </div>

          <div>
            <label className="block font-medium text-gray-700 text-sm">
              Password *
            </label>
            <input
              name="password"
              type="password"
              required
              placeholder="••••••••"
              className="bg-gray-100 mt-1 px-4 py-3 border border-gray-300 rounded-xl w-full"
              onChange={handleChange}
            />
          </div>

          <div className="flex justify-between items-center text-sm">
            <label className="flex items-center">
              <input
                type="checkbox"
                className="text-purple-600 form-checkbox"
                defaultChecked
              />
              <span className="ml-2 text-gray-700">Tetap masuk</span>
            </label>
            <Link to="/ResetPass" className="text-blue-600 hover:underline">
              Lupa Password?
            </Link>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="bg-gradient-to-r from-purple-600 hover:from-purple-700 to-blue-600 hover:to-blue-700 px-4 py-3 rounded-2xl w-full font-bold text-white text-sm transition"
          >
            Login
          </button>

          <p className="text-gray-600 text-sm text-center">
            Belum punya akun?{" "}
            <Link
              to="/SignUp"
              className="font-semibold text-blue-600 hover:underline"
            >
              Buat akun
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
