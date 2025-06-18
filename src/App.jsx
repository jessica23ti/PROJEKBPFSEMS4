import React, { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";

import "./css/style.css";

import "./charts/ChartjsConfig";

const Dashboard = React.lazy(() => import("./pages/Dashboard"));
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

function App() {
  const location = useLocation();

  useEffect(() => {
    document.querySelector("html").style.scrollBehavior = "auto";
    window.scroll({ top: 0 });
    document.querySelector("html").style.scrollBehavior = "";
  }, [location.pathname]); // triggered on route change

  return (
    <>
      <Routes>
        <Route element={<Perusahaan />}>
          <Route path="/DashboardPerusahaan" element={<Dashboard />} />
          <Route path="/TablePerusahaan" element={<TablePerusahaan />} />
          <Route path="/TablePelamar" element={<TablePelamar />} />
        </Route>
        <Route element={<Guest />}>
          <Route path="/" element={<GuestHome />} />
        </Route>
        <Route path="/Login" element={<Login />} />
      </Routes>
    </>
  );
}

export default App;
