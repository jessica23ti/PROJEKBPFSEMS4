import React from "react";
import { NavLink } from "react-router-dom";
export default function Navigation({ isMobile, onToggleMenu, menuOpen }) {
  return (
    <div>
      <header className="z-20 bg-white shadow-purple-400/40 shadow-xl px-6 py-3">
        <div className="header__container">
          <div className="font-bold text-purple-700 text-3xl">
            Job<span className="font-light text-purple-700">linker</span>
          </div>
          {!isMobile && (
            <nav aria-label="Primary Navigation" className="nav-desktop">
              <NavLink to="/SignUp" className="nav-link">
                Sign up
              </NavLink>
              <NavLink to="/Login">
                <p>Sign in</p>
              </NavLink>
              <NavLink to="/SignUp">
                <button
                  className="bg-white hover:bg-blue-600 px-4 py-2 border border-blue-600 rounded-md text-blue-600 hover:text-white transition"
                  aria-label="For Recruiter"
                >
                  For Recruiter
                </button>
              </NavLink>
            </nav>
          )}
          {isMobile && (
            <>
              <button
                aria-label="Toggle menu"
                aria-expanded={menuOpen}
                className="hamburger-btn"
                onClick={onToggleMenu}
              >
                <span className="material-icons">menu</span>
              </button>
              {menuOpen && (
                <nav className="nav-mobile" aria-label="Mobile Navigation">
                  <a href="#signup" className="mobile-link">
                    Sign up
                  </a>
                  <a href="#signin" className="mobile-link">
                    Sign in
                  </a>
                  <button className="btn-recruiter mobile">
                    For Recruiter
                  </button>
                </nav>
              )}
            </>
          )}
        </div>
      </header>
    </div>
  );
}
