import { MdDelete } from "react-icons/md";
import { AiOutlineEdit } from "react-icons/ai";
import { useState } from "react";
import Modal from "react-modal";
import { toast } from "react-toastify";
import { deleteDataById } from "../../../../model/userModel";
import { FormLayananEdit } from "../FormInti/FormEdit";
import Swal from "sweetalert2";

export default function LayananUI({ data = [] }) {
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
      const success = await deleteDataById("Layanan", id);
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
    setFormData({
      id: item.id, // atau item._id sesuai struktur datamu
      Layanan: item.Layanan,
      Deskripsi_Layanan: item.Deskripsi_Layanan,
      URL: item.URL,
    });
    console.log(formData);
    setIsOpen(true); // buka modal form edit
  };

  return (
    <>
      <section className="bg-white shadow p-4 rounded-lg">
        <div className="flex justify-between mb-4">
          <h1 className="font-semibold text-lg">Layanan Perusahaan</h1>
        </div>

        {data.length === 0 ? (
          <p className="text-gray-500 italic">
            Belum ada layanan yang ditambahkan.
          </p>
        ) : (
          data.map((item, index) => (
            <div
              key={index}
              className="flex justify-between items-start gap-4 py-4 border-b"
            >
              <div>
                <h3 className="font-bold text-lg">{item.Layanan}</h3>
                <p className="text-gray-700">{item.Deskripsi_Layanan}</p>
                <p className="text-blue-800">
                  Link Website :{" "}
                  <a className="underline" href={item.URL}>
                    {item.Layanan}
                  </a>
                </p>
              </div>
              <div className="flex justify-end">
                <div>
                  {" "}
                  <button
                    className="text-blue-500 hover:text-blue-700 text-xl"
                    onClick={() => handleEdit(item)}
                  >
                    <AiOutlineEdit />
                  </button>
                </div>
                <div>
                  <button
                    className="text-red-500 hover:text-red-700 text-xl"
                    onClick={() => handleDelete(item.id)}
                  >
                    <MdDelete />
                  </button>
                </div>
              </div>
            </div>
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
        <div className="bg-white shadow-lg rounded-lg w-full min-w-[500px] max-w-2xl max-h-[600px] overflow-y-auto">
          <div className="flex justify-between items-center p-4 border-b">
            <h1 className="font-semibold text-lg">Edit Layanan Perusahaan</h1>
            <button className="text-2xl" onClick={() => setIsOpen(false)}>
              &times;
            </button>
          </div>

          <FormLayananEdit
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
