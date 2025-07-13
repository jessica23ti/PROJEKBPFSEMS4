import React from "react";
import { useState } from "react";
export const FormLegalitas = ({ onCancel }) => {
  return (
    <div className="px-6 py-4 w-full">
      <h3 className="mb-2 font-semibold text-gray-800">
        Form Tambah Legalitas Perusahaan
      </h3>
      <form className="w-full">
        <div className="mb-3">
          <label className="block mb-1 font-medium text-gray-700 text-sm">
            Jenis Legalitas
          </label>
          <input
            type="text"
            placeholder="Contoh: NIB, SIUP, TDP"
            className="p-2 border rounded-md w-full text-sm"
          />
        </div>
        <div className="mb-3">
          <label className="block mb-1 font-medium text-gray-700 text-sm">
            Nomor Legalitas
          </label>
          <input
            type="text"
            placeholder="Contoh: 1234567890"
            className="p-2 border rounded-md w-full text-sm"
          />
        </div>
        <div className="mb-3">
          <label className="block mb-1 font-medium text-gray-700 text-sm">
            Tanggal Diterbitkan
          </label>
          <input type="date" className="p-2 border rounded-md w-full text-sm" />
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
};

export const FormStrukturOrganisasi = ({ onCancel }) => {
  const [divisiList, setDivisiList] = useState([{ nama: "", jumlah: "" }]);
  const [fileDiagram, setFileDiagram] = useState(null);

  const handleDivisiChange = (index, field, value) => {
    const updated = [...divisiList];
    updated[index][field] = value;
    setDivisiList(updated);
  };

  const handleAddDivisi = () => {
    setDivisiList([...divisiList, { nama: "", jumlah: "" }]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log({ divisiList, fileDiagram });
  };

  return (
    <div className="px-6 py-4 w-full max-h-[600px] overflow-y-auto">
      <h3 className="mb-2 font-semibold text-gray-800">Struktur Organisasi</h3>
      <form className="w-full" onSubmit={handleSubmit}>
        {/* Scrollable divisi list */}
        <div className="pr-1 max-h-[300px] overflow-y-auto">
          {divisiList.map((divisi, index) => (
            <div
              key={index}
              className="space-y-2 bg-gray-50 mb-4 p-3 border rounded-md"
            >
              <input
                type="text"
                className="p-2 border rounded w-full text-sm"
                placeholder={`Nama Divisi #${index + 1}`}
                value={divisi.nama}
                onChange={(e) =>
                  handleDivisiChange(index, "nama", e.target.value)
                }
              />
              <input
                type="number"
                className="p-2 border rounded w-full text-sm"
                placeholder="Jumlah anggota (opsional)"
                value={divisi.jumlah}
                onChange={(e) =>
                  handleDivisiChange(index, "jumlah", e.target.value)
                }
              />
            </div>
          ))}
        </div>

        <button
          type="button"
          className="mb-4 px-4 py-1 border border-blue-500 rounded-md text-blue-500"
          onClick={handleAddDivisi}
        >
          + Tambah Divisi
        </button>

        <div className="mb-4">
          <label className="block mb-1 font-medium text-sm">
            Upload Diagram Organisasi (opsional)
          </label>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setFileDiagram(e.target.files[0])}
            className="text-sm"
          />
        </div>

        <div className="flex justify-end">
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
};
