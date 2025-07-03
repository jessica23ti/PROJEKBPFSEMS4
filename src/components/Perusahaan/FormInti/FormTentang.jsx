import React from "react";
export const FormTentang = ({ onCancel }) => (
  <div className="px-6 py-4 w-full">
    {" "}
    {/* Padding horizontal biar rapi */}
    <h3 className="mb-2 font-semibold text-gray-800">Form Tambah Tentang</h3>
    <form className="w-full">
      <textarea
        rows="6"
        className="p-2 border rounded-md focus:outline-none focus:ring focus:ring-blue-300 w-full text-sm resize-none"
        placeholder="Tulis tentang dirimu di sini..."
      />
      <h3 className="mb-2 font-semibold text-gray-800">Keahlian</h3>
      <p className="mb-4 text-gray-600">
        Tunjukkan keahlian terbaik Anda — tambahkan hingga 5 keahlian yang Anda
        inginkan agar orang tahu bahwa Anda memilikinya. Keahlian ini juga akan
        muncul di bagian Keahlian.
      </p>
      <div className="mb-4">
        <button className="px-4 py-1 border border-blue-500 rounded-md text-blue-500">
          + Tambahkan keahlian
        </button>
      </div>
      <div className="flex flex-wrap">
        {/* Contoh keahlian yang ditambahkan */}
        <span className="bg-gray-200 mr-2 mb-2 px-3 py-1 rounded-full text-sm">
          JavaScript +
        </span>
        <span className="bg-gray-200 mr-2 mb-2 px-3 py-1 rounded-full text-sm">
          Java +
        </span>
        <span className="bg-gray-200 mr-2 mb-2 px-3 py-1 rounded-full text-sm">
          JavaScript +
        </span>
        <span className="bg-gray-200 mr-2 mb-2 px-3 py-1 rounded-full text-sm">
          Java +
        </span>
        <span className="bg-gray-200 mr-2 mb-2 px-3 py-1 rounded-full text-sm">
          JavaScript +
        </span>
        <span className="bg-gray-200 mr-2 mb-2 px-3 py-1 rounded-full text-sm">
          Java +
        </span>
        <span className="bg-gray-200 mr-2 mb-2 px-3 py-1 rounded-full text-sm">
          JavaScript +
        </span>
        <span className="bg-gray-200 mr-2 mb-2 px-3 py-1 rounded-full text-sm">
          Java +
        </span>
      </div>
      <div className="flex justify-end mt-3">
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
export const FormPendidikan = ({ onCancel }) => (
  <div className="px-6 py-4 w-full">
    {" "}
    {/* Padding horizontal biar rapi */}
    <h3 className="mb-2 font-semibold text-gray-800">Form Tambah Tentang</h3>
    <form className="w-full">
      <label className="block mb-1 font-medium text-gray-700 text-sm">
        Tahun Berdiri
      </label>
      <input
        type="number"
        placeholder="Contoh: 2005"
        className="p-2 border rounded-md focus:outline-none focus:ring focus:ring-blue-300 w-full text-sm resize-none"
      />
      <label className="block mb-1 font-medium text-gray-700 text-sm">
        Pendiri
      </label>
      <input
        type="text"
        placeholder="Nama pendiri perusahaan"
        className="p-2 border rounded-md focus:outline-none focus:ring focus:ring-blue-300 w-full text-sm resize-none"
      />
      <label className="block mb-1 font-medium text-gray-700 text-sm">
        Cerita Perjalanan Perusahaan
      </label>
      <textarea
        rows="4"
        placeholder="Ceritakan bagaimana perusahaan ini berdiri dan berkembang..."
        className="p-2 border rounded-md focus:outline-none focus:ring focus:ring-blue-300 w-full text-sm resize-none"
      ></textarea>

      <label className="block mb-1 font-medium text-gray-700 text-sm">
        Tonggak Pencapaian Penting (opsional)
      </label>
      <input
        type="text"
        placeholder="Contoh: Meraih ISO 9001 pada tahun 2010"
        className="p-2 border rounded-md focus:outline-none focus:ring focus:ring-blue-300 w-full text-sm resize-none"
      />

      <div className="flex justify-end mt-3">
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
export const FormLayanan = ({ onCancel }) => (
  <div className="px-6 py-4 w-full">
    <h3 className="mb-2 font-semibold text-gray-800">
      Form Tambahkan Layanan / Produk
    </h3>
    <form className="w-full">
      {/* Nama Layanan / Produk */}
      <div className="mb-3">
        <label className="block mb-1 font-medium text-gray-700 text-sm">
          Nama Layanan / Produk
        </label>
        <input
          type="text"
          placeholder="Contoh: Konsultasi IT, Aplikasi CRM"
          className="p-2 border rounded-md w-full text-sm"
        />
      </div>

      {/* Deskripsi */}
      <div className="mb-3">
        <label className="block mb-1 font-medium text-gray-700 text-sm">
          Deskripsi
        </label>
        <textarea
          rows="4"
          placeholder="Jelaskan fitur utama atau manfaat produk/layanan..."
          className="p-2 border rounded-md w-full text-sm resize-none"
        ></textarea>
      </div>

      {/* Kategori (opsional) */}
      <div className="mb-3">
        <label className="block mb-1 font-medium text-gray-700 text-sm">
          Kategori (opsional)
        </label>
        <input
          type="text"
          placeholder="Contoh: Software, Konsultan, Jasa Logistik"
          className="p-2 border rounded-md w-full text-sm"
        />
      </div>

      {/* Tautan atau URL (opsional) */}
      <div className="mb-3">
        <label className="block mb-1 font-medium text-gray-700 text-sm">
          Tautan (jika ada)
        </label>
        <input
          type="url"
          placeholder="https://produk-perusahaan.com"
          className="p-2 border rounded-md w-full text-sm"
        />
      </div>

      {/* Tombol */}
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
export const FormKeunggulan = ({ onCancel }) => (
  <div className="px-6 py-4 w-full">
    <h3 className="mb-2 font-semibold text-gray-800">
      Form Tambahkan Keunggulan Perusahaan
    </h3>
    <form className="w-full">
      {/* Judul Keunggulan */}
      <div className="mb-3">
        <label className="block mb-1 font-medium text-gray-700 text-sm">
          Judul Keunggulan
        </label>
        <input
          type="text"
          placeholder="Contoh: Tim Profesional, Teknologi Terbaru"
          className="p-2 border rounded-md w-full text-sm"
        />
      </div>

      {/* Deskripsi Keunggulan */}
      <div className="mb-3">
        <label className="block mb-1 font-medium text-gray-700 text-sm">
          Deskripsi
        </label>
        <textarea
          rows="4"
          placeholder="Jelaskan mengapa ini menjadi keunggulan, misalnya pengalaman tim, teknologi unik, harga bersaing, dsb."
          className="p-2 border rounded-md w-full text-sm resize-none"
        ></textarea>
      </div>

      {/* Ikon / Simbol (opsional) */}
      <div className="mb-3">
        <label className="block mb-1 font-medium text-gray-700 text-sm">
          Ikon atau Simbol (opsional)
        </label>
        <input
          type="text"
          placeholder="Contoh: 🚀, 💼, 🛡️"
          className="p-2 border rounded-md w-full text-sm"
        />
      </div>

      {/* Tombol */}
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
