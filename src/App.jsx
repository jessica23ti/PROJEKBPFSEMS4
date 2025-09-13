import React, { useEffect, useState } from "react";
import { Routes, Route, useLocation, useNavigate } from "react-router-dom";
import { supabase } from "../supabaseClient";
import { ToastContainer, toast } from "react-toastify";
import "./css/style.css";
import "./charts/ChartjsConfig";

// =================== LAZY IMPORT ===================
const Dashboard = React.lazy(() => import("./pages/Dashboard"));
const ApplyJobs = React.lazy(() => import("./pages/FormApply"));
const JobListing2 = React.lazy(() => import("./components/Guest/JobListing2"));
const DashboardGuest = React.lazy(() => import("./layouts/Dashboard"));
const Perusahaan = React.lazy(() => import("./layouts/Perusahaan"));
const Guest = React.lazy(() => import("./layouts/Pelamar"));
const GuestHome = React.lazy(() => import("./pages/GuestHome"));
const Login = React.lazy(() => import("./pages/Auth/Login"));
const BerandaGuest = React.lazy(() => import("./pages/BerandaGuest"));
const TablePerusahaan = React.lazy(() =>
  import("./pages/perusahaan/TablePerusahaan")
);
const TablePelamar = React.lazy(() =>
  import("./pages/perusahaan/TablePelamar")
);
const Offerjob = React.lazy(() => import("./pages/perusahaan/Offerjob"));
const Profile = React.lazy(() => import("./pages/perusahaan/Profile"));
const Pengaturan = React.lazy(() => import("./pages/perusahaan/Pengaturan"));
const SignUp = React.lazy(() => import("./pages/Auth/SignUp"));
const ResetPassword = React.lazy(() => import("./pages/Auth/ResetPassword"));
const ChatGuest = React.lazy(() => import("./pages/Chat"));

const ProfilGuest = React.lazy(() => import("./pages/ProfileGuest"));

const JobDetail = React.lazy(() => import("./components/Guest/JobDetail")); // ✅ Tambahkan ini
const JobDetail2 = React.lazy(() => import("./components/Guest/JobDetail2")); // ✅ Tambahkan ini
const UpdatePassword = React.lazy(() => import("./pages/Auth/UpdatePassword")); // ✅ Tambahkan ini

function App() {
  const location = useLocation();
  const navigate = useNavigate();
  const [initialChecked, setInitialChecked] = useState(false); // ⬅️ agar router tidak flicker

  /* ------------------------------------------------------------------
     Scroll to top on route change (tetap seperti kode Anda semula)
  ------------------------------------------------------------------ */
  useEffect(() => {
    document.documentElement.style.scrollBehavior = "auto";
    window.scroll({ top: 0 });
    document.documentElement.style.scrollBehavior = "";
  }, [location.pathname]);

  /* ------------------------------------------------------------------
     Cek session pertama + listener Supabase
  ------------------------------------------------------------------ */
  useEffect(() => {
    // 1) Cek session saat first render
    supabase.auth.getSession().then(({ data: { session } }) => {
      handleSession(session);
      setInitialChecked(true);
    });

    // 2) Listener realtime token refresh / sign‑in / sign‑out
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      handleSession(session);
    });

    return () => subscription.unsubscribe();
  }, [location.pathname]); // ← depend on pathname, bukan navigate

  /* ------------------------------------------------------------------
     Arahkan sesuai role — hanya jika path belum cocok
  ------------------------------------------------------------------ */
  const handleSession = async (session) => {
    if (!session) return;

    // Ambil role user
    const { data: profile, error } = await supabase
      .from("Profile_user")
      .select("role")
      .eq("user_id", session.user.id)
      .single();

    if (error) {
      console.error("Fetch role error:", error.message);
      return;
    }

    const nowPath = location.pathname; // ← path saat ini

    if (profile?.role === "Recruiter") {
      // Sudah di jalur recruiter?
      if (!nowPath.startsWith("/DashboardPerusahaan")) {
        navigate("/DashboardPerusahaan", { replace: true });
      }
    } else {
      // Role pelamar → pastikan bukan di jalur recruiter
      if (nowPath.startsWith("/DashboardPerusahaan")) {
        navigate("/", { replace: true });
      }
    }
  };

  /* ------------------------------------------------------------------
     Jangan render <Routes> sebelum pengecekan pertama selesai
  ------------------------------------------------------------------ */
  if (!initialChecked) return null;
  return (
    <>
      <Routes>
        {/* Route untuk layout Perusahaan */}
        {/* ==== Layout Recruiter ==== */}
        <Route path="/DashboardPerusahaan" element={<Perusahaan />}>
          {/* /DashboardPerusahaan  →  Dashboard */}
          <Route index element={<Dashboard />} />

          {/* /DashboardPerusahaan/table-perusahaan */}
          <Route path="table-perusahaan" element={<TablePerusahaan />} />

          {/* /DashboardPerusahaan/table-pelamar */}
          <Route path="table-pelamar" element={<TablePelamar />} />

          {/* /DashboardPerusahaan/Form Offer Job */}
          <Route
            path="Offerjob"
            element={
              <Offerjob
                onSaved={() => {
                  toast.success("Data berhasil disimpan!");
                  navigate("/DashboardPerusahaan/table-perusahaan");
                }}
              />
            }
          />

          {/* /DashboardPerusahaan/profile */}
          <Route path="profile" element={<Profile />} />

          {/* /DashboardPerusahaan/pengaturan */}
          <Route path="pengaturan" element={<Pengaturan />} />
        </Route>

        {/* Route untuk layout Guest */}
        <Route element={<Guest />}>
          <Route path="/" element={<GuestHome />} />
          <Route path="/job/:id" element={<JobDetail />} />
        </Route>

        <Route element={<DashboardGuest />}>
          <Route path="/pengaturanGuest" element={<Pengaturan />} />
          <Route path="/ProfilGuest" element={<ProfilGuest />} />
          <Route path="/BerandaGuest" element={<BerandaGuest />} />
          <Route path="/ChatGuest" element={<ChatGuest />} />
          <Route path="/JobListing" element={<JobListing2 />} />
          <Route
            path="/ApplyJobs/:id"
            element={
              <ApplyJobs
                onSaved={() => {
                  toast.success("Data berhasil disimpan!");
                  navigate("/BerandaGuest");
                }}
              />
            }
          />
          <Route path="/job2/:id" element={<JobDetail2 />} />
        </Route>

        {/* Route auth */}
        <Route path="/Login" element={<Login />} />
        <Route path="/SignUp" element={<SignUp />} />
        <Route path="/ResetPass" element={<ResetPassword />} />
        <Route path="/update-password" element={<UpdatePassword />} />
      </Routes>
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnHover
        draggable
      />
    </>
  );
}

export default App;
