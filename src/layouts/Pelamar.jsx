import React from "react";
import Footer from "../components/Guest/Footer";
import Navigation from "../components/Guest/Navigation";
import { useState, useEffect } from "react";
import { Outlet } from "react-router-dom";
import "../../public/style.css";
export default function Pelamar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    function handleResize() {
      setIsMobile(window.innerWidth < 768);
    }
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  function toggleMenu() {
    setMenuOpen(!menuOpen);
  }
  return (
    <>
      <div>
        <link
          href="https://fonts.googleapis.com/icon?family=Material+Icons"
          rel="stylesheet"
        />
        <div className="page-wrapper">
          <Navigation
            isMobile={isMobile}
            onToggleMenu={toggleMenu}
            menuOpen={menuOpen}
          />
          <Outlet />
          <Footer />
        </div>
      </div>
    </>
  );
}
