import React from "react";
import facebookIcon from "../../assets/facebook_icon.svg";
import instagramIcon from "../../assets/instagram_icon.svg";
import twitterIcon from "../../assets/twitter_icon.svg";

export default function Footer() {
  return (
    <footer
  className="bg-white border-t px-6 py-3"
  style={{
    boxShadow: "0 -12px 20px -4px rgba(167, 139, 250, 0.5)" // shadow ke atas (negatif Y)
  }}
>
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
        
        {/* Logo Brand */}
        <div className="text-lg font-semibold">
          <span className="text-3xl font-bold text-purple-700">Job</span>
          <span className="font-light text-3xl text-purple-700">linker</span>
        </div>

        {/* Copyright */}
        <div className="text-sm text-gray-500 text-center">
          &copy; Copyright @Joblinker.dev | All rights reserved.
        </div>

        {/* Ikon Sosial Media */}
        <div className="flex items-center border border-gray-400 rounded-full overflow-hidden">
          <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
            <img src={facebookIcon} alt="Facebook" className="w-10 h-10 p-2 hover:bg-gray-100" />
          </a>
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
            <img src={instagramIcon} alt="Instagram" className="w-10 h-10 p-2 hover:bg-gray-100" />
          </a>
          <a href="https://x.com" target="_blank" rel="noopener noreferrer">
            <img src={twitterIcon} alt="Twitter" className="w-10 h-10 p-2 hover:bg-gray-100" />
          </a>
        </div>
      </div>
    </footer>
  );
}