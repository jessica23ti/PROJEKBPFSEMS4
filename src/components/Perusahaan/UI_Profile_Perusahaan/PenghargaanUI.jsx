import React from "react";
import { MdDelete } from "react-icons/md";
import { AiOutlineEdit } from "react-icons/ai";
import { useState } from "react";
import Modal from "react-modal";
import { toast } from "react-toastify";
import Swal from "sweetalert2";

import { deleteDataById } from "../../../../model/userModel";
import { FormPenghargaanEdit } from "../FormInti/FormEdit";
export default function PenghargaanUI({ data = [] }) {
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState(null); //tambahkan ini untuk simpan data edit

  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: "Yakin ingin menghapus data ini?",
      text: "Data yang dihapus tidak bisa dikembalikan!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Ya, hapus!",
      cancelButtonText: "Batal",
    });

    if (result.isConfirmed) {
      const success = await deleteDataById("Penghargaan", id);
      if (success) {
        Swal.fire({
          title: "Terhapus!",
          text: "Data berhasil dihapus.",
          icon: "success",
          timer: 1500,
          showConfirmButton: false,
        });
        setTimeout(() => {
          window.location.reload(); // Reload page
        }, 1600);
      } else {
        Swal.fire({
          title: "Gagal",
          text: "Terjadi kesalahan saat menghapus data.",
          icon: "error",
        });
      }
    }
  };
  const handleEdit = (item) => {
    console.log("ITEM YANG DI-EDIT:", item);

    setFormData({
      id: item.id || "",
      Nama_Penghargaan: item.Nama_Penghargaan || "",
      Kategori_Penghargaan: item.Kategori_Penghargaan || "",
      Penyelenggara: item.Penyelenggara || "",
      Tahun: item.Tahun || "",
      URL: item.URL || "",
      image_penghargaan: item.image_penghargaan || "",
    });
    console.log(formData);
    setIsOpen(true); // buka modal form edit
  };

  return (
    <>
      {/* Work Experiences */}
      <section className="space-y-6 bg-white shadow p-4 rounded-lg">
        <h2 className="mb-2 font-semibold text-lg">Penghargaan Perusahaan </h2>
        {/* Experience 1 */}
        {data.length === 0 ? (
          <p className="text-gray-500 italic">
            Belum ada Penghargaan yang ditambahkan.
          </p>
        ) : (
          data.map((item, index) => (
            <>
              <div className="flex justify-between items-center gap-4 py-4 border-b">
                <div className="flex flex-grow gap-4">
                  <img
                    className="flex flex-shrink-0 justify-center items-center bg-yellow-500 rounded-full w-20 h-20 font-bold text-white text-lg select-none"
                    src={item?.image_penghargaan}
                    alt="Penghargaan"
                  />
                  <div className="flex-grow">
                    <h3 className="font-semibold text-md">
                      {item?.Nama_Penghargaan}
                    </h3>
                    <p className="text-gray-600 text-sm">
                      {item?.Kategori_Penghargaan} || {item?.Tahun}
                    </p>
                    <p className="text-gray-600 text-sm">
                      {item?.Penyelenggara}
                    </p>
                    <p className="mt-1 text-gray-500 text-xs">
                      Penghargaan URL:{" "}
                      <span className="text-blue-500 underline cursor-pointer">
                        <a
                          href={item?.URL}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {item?.Nama_Penghargaan}
                        </a>
                      </span>
                    </p>
                    <p className="mt-1 text-gray-700 text-sm">
                      {item?.Deskripsi_Penghargaan}
                    </p>
                  </div>
                </div>

                <div className="flex gap-2">
                  <button
                    className="text-blue-500 hover:text-blue-700 text-xl"
                    onClick={() => handleEdit(item)}
                  >
                    <AiOutlineEdit />
                  </button>
                  <button
                    className="text-red-500 hover:text-red-700 text-xl"
                    onClick={() => handleDelete(item.id)}
                  >
                    <MdDelete />
                  </button>
                </div>
              </div>
            </>
          ))
        )}
      </section>
      {/* Modal Form */}
      <Modal
        isOpen={isOpen}
        onRequestClose={() => setIsOpen(false)}
        className="outline-none"
        overlayClassName="fixed inset-0 bg-black/50 flex items-center justify-center"
      >
        <div className="bg-white shadow-lg rounded-lg w-full min-w-[500px] max-w-2xl max-h-[620px] overflow-y-auto">
          <div className="flex justify-between items-center p-4 border-b">
            <h1 className="font-semibold text-lg">Edit Layanan Perusahaan</h1>
            <button className="text-2xl" onClick={() => setIsOpen(false)}>
              &times;
            </button>
          </div>

          <FormPenghargaanEdit
            onCancel={() => setIsOpen(false)}
            onSaved={() => {
              toast.success("Data berhasil diperbarui!");
              setIsOpen(false);
              // bisa panggil fetchData() jika ingin reload data
            }}
            Data={formData}
          />
        </div>
      </Modal>
    </>
  );
}
