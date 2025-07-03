import React from "react";
import { BsFillExclamationDiamondFill } from "react-icons/bs";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { supabase } from "../../../supabaseClient";
export default function Login() {
  const navigate = useNavigate();
  const [session, setSession] = useState(null);

  const [error, setError] = useState("");
  const [dataForm, setDataForm] = useState({
    email: "",
    password: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(false);
    try {
      // Step 1: Login
      const { data: loginData, error: loginError } =
        await supabase.auth.signInWithPassword({
          email: dataForm.email,
          password: dataForm.password,
        });

      if (loginError) {
        setError(loginError.message);
        return;
      }

      // Step 2: Ambil user ID dari loginData
      const userId = loginData.user.id;

      // Step 3: Query role dari tabel Profile_Perusahaan
      const { data: userProfile, error: profileError } = await supabase
        .from("Profile_user")
        .select("role")
        .eq("user_id", userId)
        .single(); // Mengambil 1 data saja

      if (profileError) {
        setError("Gagal mengambil data profil. Silakan coba lagi.");
        return;
      }
      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (!session?.user.email_confirmed_at) {
        setError("Email belum dikonfirmasi. Silakan cek email kamu.");
        return;
      }
      // Step 4: Redirect berdasarkan role
      if (userProfile.role === "Pelamar") {
        navigate("/");
      } else if (userProfile.role === "Recruiter") {
        navigate("/DashboardPerusahaan");
      } else {
        setError("Role tidak dikenali.");
      }
    } catch (err) {
      setError(err.message || "Terjadi kesalahan saat login.");
    }
  };

  const errorInfo = error ? (
    <div className="flex items-center bg-red-200 mb-5 p-5 rounded font-light text-gray-600 text-sm">
      <BsFillExclamationDiamondFill className="me-2 text-red-600 text-lg" />
      {error}
    </div>
  ) : null;
  // logika login google

  const handleChange = (evt) => {
    const { name, value } = evt.target;
    setDataForm({ ...dataForm, [name]: value });
  };

  const handleLoginGoogle = async () => {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
    });

    if (error) {
      setError(error.message);
    }
  };

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
    });
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });
    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (session) {
      return navigate("/");
    }
  }, [session]);

  return (
    <>
      <div>
        <div className="flex justify-center items-center bg-gradient-to-r from-white-50 via-indigo-400 to-white-100 px-4 sm:px-6 lg:px-8 py-12 min-h-screen -100">
          <div className="bg-white shadow-lg p-10 rounded-3xl w-full max-w-md">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="text-center">
                <h3 className="font-extrabold text-gray-900 text-4xl">Login</h3>
                <p className="mt-2 text-gray-600 text-sm">
                  Masukkan Username dan Password
                </p>
              </div>

              <button
                type="button"
                className="flex justify-center items-center bg-gray-200 hover:bg-gray-300 px-4 py-3 rounded-2xl w-full font-medium text-gray-800 text-sm"
                onClick={handleLoginGoogle}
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

              <div>
                {errorInfo}

                <label
                  htmlFor="email"
                  className="block font-medium text-gray-700 text-sm"
                >
                  Email*
                </label>
                <input
                  id="email"
                  name="email"
                  type="text"
                  required
                  className="bg-gray-100 mt-1 px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 w-full"
                  placeholder="mail@example.com"
                  onChange={handleChange}
                />
              </div>

              <div>
                <label
                  htmlFor="password"
                  className="block font-medium text-gray-700 text-sm"
                >
                  Password*
                </label>
                <input
                  id="password"
                  name="password"
                  type="password"
                  required
                  onChange={handleChange}
                  className="bg-gray-100 mt-1 px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 w-full"
                  placeholder="Enter your password"
                />
              </div>

              <div className="flex justify-between items-center text-sm">
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    className="text-purple-600 form-checkbox"
                    defaultChecked
                  />
                  <span className="ml-2 text-gray-700">Keep me logged in</span>
                </label>
                <Link to="/ResetPass">
                  <p className="text-blue-600 hover:underline">
                    Lupa Password?
                  </p>
                </Link>
              </div>

              <button
                type="submit"
                className="bg-gradient-to-r from-purple-600 hover:from-purple-700 to-blue-600 hover:to-blue-700 px-4 py-3 rounded-2xl w-full font-bold text-white text-sm transition duration-300"
              >
                Login
              </button>

              <p className="text-gray-600 text-sm text-center">
                Belum Punya Akun ?{" "}
                <Link to="/SignUp">
                  <p className="font-semibold text-blue-600 hover:underline">
                    Buat Account{" "}
                  </p>
                </Link>
              </p>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}
