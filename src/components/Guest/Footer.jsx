import React from "react";

export default function Footer() {
  return (
    <div>
      <footer className="footer" role="contentinfo">
        <div className="footer-content">
          <div className="footer-branding">Joblinker</div>
          <div className="footer-copy">
            &copy; Copyright Joblinker.dev | All rights reserved.
          </div>
          <div className="footer-social" aria-label="Social media links">
            <a
              href="https://facebook.com"
              aria-label="Facebook"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social-link"
            >
              <span className="material-icons">facebook</span>
            </a>
            <a
              href="https://instagram.com"
              aria-label="Instagram"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social-link"
            >
              <span className="material-icons">instagram</span>
            </a>
            <a
              href="https://twitter.com"
              aria-label="Twitter"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social-link"
            >
              <span className="material-icons">close</span>
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
