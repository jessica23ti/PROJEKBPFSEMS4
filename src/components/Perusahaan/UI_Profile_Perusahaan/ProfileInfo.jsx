import React from "react";

export default function ProfileInfo() {
  return (
    <>
      {/* Profile Info */}
      <div className="flex flex-col flex-grow justify-center md:text-left text-center">
        <h1 className="mb-1 font-semibold text-2xl">Username</h1>{" "}
        {/* Ganti dengan data dari user */}
        <p className="mb-2 font-medium text-gray-600 text-sm">
          IT Specialist {/* Ganti dengan data dari Perusahaan */}
        </p>
        <p className="mb-4 max-w-lg text-gray-600 text-sm">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed dapibus
          eros eu vehicula interdum. {/* Ganti dengan data dari Perusahaan */}
        </p>
        {/* Buttons */}
        <div className="flex flex-wrap justify-center md:justify-start gap-3">
          <button
            type="button"
            className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-md font-semibold text-white text-sm transition"
            aria-label="Set up a contact with Username"
            onClick={() => setIsOpen(true)}
            variant="gradient"
          >
            <span>Tambah Bagian Profile </span>
          </button>

          <button
            type="button"
            className="flex items-center space-x-2 bg-blue-100 hover:bg-blue-200 px-4 py-2 rounded-md font-semibold text-blue-700 text-sm transition"
            aria-label="Send a message to Username"
            onClick={() => setIs2Open(true)}
          >
            <span>Edit Profile</span>
          </button>
          <button
            type="button"
            className="flex items-center space-x-2 bg-gray-200 hover:bg-gray-300 px-4 py-2 rounded-md font-semibold text-gray-700 text-sm transition"
            aria-label="More actions"
            onClick={() => setmodalInformasiKontakOpen(true)}
            variant="gradient"
          >
            <SumberInformasiDropdown />
          </button>
        </div>
      </div>
    </>
  );
}
