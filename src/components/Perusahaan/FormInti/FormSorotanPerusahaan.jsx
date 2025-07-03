import React from "react";
export const FormPenghargaan = ({ onCancel }) => (
  <div className="px-6 py-4 w-full">
    <h3 className="mb-2 font-semibold text-gray-800">
      Form Tambah Penghargaan
    </h3>
    <form className="w-full">
      <div className="mb-3">
        <label className="block mb-1 font-medium text-gray-700 text-sm">
          Nama Penghargaan
        </label>
        <input
          type="text"
          placeholder="Contoh: Top Brand Award"
          className="p-2 border rounded-md w-full text-sm"
        />
      </div>
      <div className="mb-3">
        <label className="block mb-1 font-medium text-gray-700 text-sm">
          Penyelenggara
        </label>
        <input
          type="text"
          placeholder="Contoh: Majalah SWA"
          className="p-2 border rounded-md w-full text-sm"
        />
      </div>
      <div className="mb-3">
        <label className="block mb-1 font-medium text-gray-700 text-sm">
          Tahun
        </label>
        <input
          type="number"
          placeholder="Contoh: 2024"
          className="p-2 border rounded-md w-full text-sm"
        />
      </div>
      <div className="flex justify-end mt-4">
        <button
          type="button"
          onClick={onCancel}
          className="bg-gray-200 hover:bg-gray-300 mr-2 px-4 py-1 rounded-md text-sm"
        >
          Batal
        </button>
        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 px-4 py-1 rounded-md text-white text-sm"
        >
          Simpan
        </button>
      </div>
    </form>
  </div>
);
export const FormSertifikasi = ({ onCancel }) => (
  <div className="px-6 py-4 w-full">
    <h3 className="mb-2 font-semibold text-gray-800">
      Form Tambah Sertifikasi
    </h3>
    <form className="w-full">
      <div className="mb-3">
        <label className="block mb-1 font-medium text-gray-700 text-sm">
          Nama Sertifikasi
        </label>
        <input
          type="text"
          placeholder="Contoh: ISO 9001:2015"
          className="p-2 border rounded-md w-full text-sm"
        />
      </div>
      <div className="mb-3">
        <label className="block mb-1 font-medium text-gray-700 text-sm">
          Lembaga Penerbit
        </label>
        <input
          type="text"
          placeholder="Contoh: ISO International"
          className="p-2 border rounded-md w-full text-sm"
        />
      </div>
      <div className="mb-3">
        <label className="block mb-1 font-medium text-gray-700 text-sm">
          Tahun Diterbitkan
        </label>
        <input
          type="number"
          placeholder="Contoh: 2022"
          className="p-2 border rounded-md w-full text-sm"
        />
      </div>
      <div className="flex justify-end mt-4">
        <button
          type="button"
          onClick={onCancel}
          className="bg-gray-200 hover:bg-gray-300 mr-2 px-4 py-1 rounded-md text-sm"
        >
          Batal
        </button>
        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 px-4 py-1 rounded-md text-white text-sm"
        >
          Simpan
        </button>
      </div>
    </form>
  </div>
);
export const FormPatnerClient = ({ onCancel }) => (
  <div className="px-6 py-4 w-full">
    <h3 className="mb-2 font-semibold text-gray-800">
      Form Tambah Partner/Client
    </h3>
    <form className="w-full">
      <div className="mb-3">
        <label className="block mb-1 font-medium text-gray-700 text-sm">
          Nama Partner / Client
        </label>
        <input
          type="text"
          placeholder="Contoh: PT Telkom Indonesia"
          className="p-2 border rounded-md w-full text-sm"
        />
      </div>
      <div className="mb-3">
        <label className="block mb-1 font-medium text-gray-700 text-sm">
          Jenis Kerja Sama
        </label>
        <input
          type="text"
          placeholder="Contoh: Penyedia Infrastruktur IT"
          className="p-2 border rounded-md w-full text-sm"
        />
      </div>
      <div className="mb-3">
        <label className="block mb-1 font-medium text-gray-700 text-sm">
          Tahun Kerja Sama (opsional)
        </label>
        <input
          type="number"
          placeholder="Contoh: 2023"
          className="p-2 border rounded-md w-full text-sm"
        />
      </div>
      <div className="flex justify-end mt-4">
        <button
          type="button"
          onClick={onCancel}
          className="bg-gray-200 hover:bg-gray-300 mr-2 px-4 py-1 rounded-md text-sm"
        >
          Batal
        </button>
        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 px-4 py-1 rounded-md text-white text-sm"
        >
          Simpan
        </button>
      </div>
    </form>
  </div>
);
