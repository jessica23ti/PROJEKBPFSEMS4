import React, { useEffect } from "react";
import { Routes, Route, useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { supabase } from "../../../supabaseClient";

// import "./css/style.css";
// import "./charts/ChartjsConfig";

// =================== LAZY IMPORT ===================
const Dashboard = React.lazy(() => import("./pages/Dashboard"));
const DashboardGuest = React.lazy(() => import("./layouts/Dashboard"));
const Perusahaan = React.lazy(() => import("./layouts/Perusahaan"));
const Guest = React.lazy(() => import("./layouts/Pelamar"));
const GuestHome = React.lazy(() => import("./pages/GuestHome"));
const Login = React.lazy(() => import("./pages/Auth/Login"));
const TablePerusahaan = React.lazy(() =>
  import("./pages/perusahaan/TablePerusahaan")
);
const TablePelamar = React.lazy(() =>
  import("./pages/perusahaan/TablePelamar")
);
const Profile = React.lazy(() => import("./pages/perusahaan/Profile"));
const Pengaturan = React.lazy(() => import("./pages/perusahaan/Pengaturan"));
const SignUp = React.lazy(() => import("./pages/Auth/SignUp"));
const ResetPassword = React.lazy(() => import("./pages/Auth/ResetPassword"));

const ProfilGuest = React.lazy(() => import("./pages/ProfileGuest"));

const JobDetail = React.lazy(() => import("./components/Guest/JobDetail")); // ✅ Tambahkan ini
const UpdatePassword = React.lazy(() => import("./pages/Auth/UpdatePassword")); // ✅ Tambahkan ini

function App() {
  const location = useLocation();

  useEffect(() => {
    document.querySelector("html").style.scrollBehavior = "auto";
    window.scroll({ top: 0 });
    document.querySelector("html").style.scrollBehavior = "";
  }, [location.pathname]);
  const navigate = useNavigate();
  const [initialChecked, setInitialChecked] = useState(false); // agar router tidak flicker

  useEffect(() => {
    // cek session saat pertama render
    supabase.auth.getSession().then(async ({ data: { session } }) => {
      await handleSession(session);
      setInitialChecked(true);
    });

    // listener realtime
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      handleSession(session);
    });

    return () => subscription.unsubscribe();
  }, [navigate]);

  // fungsi util —> arahkan sesuai role
  const handleSession = async (session) => {
    if (!session) return;

    // ambil role
    const { data: profile, error } = await supabase
      .from("Profile_user")
      .select("role")
      .eq("user_id", session.user.id)
      .single();

    if (error) {
      console.error("Fetch role error:", error.message);
      return;
    }

    if (profile?.role === "Recruiter") {
      navigate("/DashboardPerusahaan", { replace: true });
    } else {
      navigate("/", { replace: true });
    }
  };

  /* jangan render router sampai pemeriksaan pertama selesai,
     supaya tidak tampil '/' lalu langsung pindah */
  if (!initialChecked) return null;
  return (
    <>
      <Routes>
        {/* Route untuk layout Perusahaan */}
        <Route element={<Perusahaan />}>
          <Route path="/DashboardPerusahaan" element={<Dashboard />} />
          <Route path="/TablePerusahaan" element={<TablePerusahaan />} />
          <Route path="/TablePelamar" element={<TablePelamar />} />
          <Route path="/Profile" element={<Profile />} />
          <Route path="/Pengaturan" element={<Pengaturan />} />
        </Route>

        {/* Route untuk layout Guest */}
        <Route element={<Guest />}>
          <Route path="/" element={<GuestHome />} />
          <Route path="/job/:id" element={<JobDetail />} />
        </Route>

        <Route element={<DashboardGuest />}>
          <Route path="/ProfilGuest" element={<ProfilGuest />} />
        </Route>

        {/* Route auth */}
        <Route path="/Login" element={<Login />} />
        <Route path="/SignUp" element={<SignUp />} />
        <Route path="/ResetPass" element={<ResetPassword />} />
        <Route path="/update-password" element={<UpdatePassword />} />
      </Routes>
    </>
  );
}

export default App;
