import React from "react";
import { NavLink } from "react-router-dom";
export default function Navigation({ isMobile, onToggleMenu, menuOpen }) {
  return (
    <div>
      <header className="header">
        <div className="header__container">
          <div className="text-3xl font-bold text-purple-700">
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
                <button className="btn-recruiter" aria-label="For Recruiter">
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
