import React from "react";

export default function Pengaturan() {
  return (
    <>
      <div className="flex flex-col bg-gray-100 p-5 min-h-screen">
        <h1 className="mb-5 font-semibold text-2xl">Pengaturan Akun</h1>
        <div className="gap-4 grid grid-cols-1 sm:grid-cols-2">
          {/* Card Akun */}
          <div className="bg-white shadow-md p-6 rounded-lg">
            <h2 className="mb-4 font-medium text-lg">Akun</h2>
            <ul className="space-y-2">
              <li>
                <a className="text-blue-500 hover:underline" href="#">
                  Data Perusahaan
                </a>
              </li>
              <li>
                <a className="text-blue-500 hover:underline" href="#">
                  Ganti Password
                </a>
              </li>
              <li>
                <a className="text-blue-500 hover:underline" href="#">
                  Riwayat Aktivitas
                </a>
              </li>
            </ul>
          </div>

          {/* Card Lainnya */}
          <div className="bg-white shadow-md p-6 rounded-lg">
            <h2 className="mb-4 font-medium text-lg">Lainnya</h2>
            <ul className="space-y-2">
              <li>
                <a className="text-blue-500 hover:underline" href="#">
                  Bantuan
                </a>
              </li>
              <li>
                <a className="text-blue-500 hover:underline" href="#">
                  Kebijakan Privasi
                </a>
              </li>
              <li>
                <a className="text-blue-500 hover:underline" href="#">
                  Keluar
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </>
  );
}
