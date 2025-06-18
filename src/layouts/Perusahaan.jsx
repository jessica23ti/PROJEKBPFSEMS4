import React from "react";
import Header from "../partials/Header";
import Sidebar from "../partials/Sidebar";
import Banner from "../partials/Banner";
import { Outlet } from "react-router-dom";
import { useState } from "react";
export default function Perusahaan() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <>
      <div className="flex h-screen overflow-hidden">
        {/* Sidebar */}
        <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

        {/* Content area */}
        <div className="relative flex flex-col flex-1 overflow-x-hidden overflow-y-auto">
          {/*  Site header */}
          <Header sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
          <Outlet />
          <Banner />
        </div>
      </div>
    </>
  );
}
