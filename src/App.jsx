import React, { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";

import "./css/style.css";
import "./charts/ChartjsConfig";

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


function App() {
  const location = useLocation();

  useEffect(() => {
    document.querySelector("html").style.scrollBehavior = "auto";
    window.scroll({ top: 0 });
    document.querySelector("html").style.scrollBehavior = "";
  }, [location.pathname]);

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
          <Route path="/job/:id" element={<JobDetail />} /> {/* ✅ Ini route untuk halaman detail */}
        </Route>

        <Route element={<DashboardGuest />}>
          <Route path="/ProfilGuest" element={<ProfilGuest />} />
        </Route>


        {/* Route auth */}
        <Route path="/Login" element={<Login />} />
        <Route path="/SignUp" element={<SignUp />} />
        <Route path="/ResetPass" element={<ResetPassword />} />
      </Routes>
    </>
  );
}

export default App;
