import { MdDelete } from "react-icons/md";
import { AiOutlineEdit } from "react-icons/ai";
import { useState } from "react";
import Modal from "react-modal";
import { toast } from "react-toastify";

import { deleteData, getCurrentUserId } from "../../../../model/userModel";
import {
  FormLayananEdit,
} from "../FormInti/FormSorotanPerusahaan";

export default function LayananUI({ data = [] }) {
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState(null); //tambahkan ini untuk simpan data edit

  const handleDelete = async () => {
    try {
      const user_id = await getCurrentUserId();
      const deleted = await deleteData("Layanan_Perusahaan", { user_id });
      console.log("Data berhasil dihapus:", deleted);
      toast.success("Data berhasil dihapus!");
    } catch (error) {
      console.error("Gagal menghapus:", error.message);
      toast.error("Gagal menghapus data.");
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
          <div className="flex gap-2">
            {/* <button
              className="text-blue-500 hover:text-blue-700 text-xl"
              onClick={() => setIsOpen(true)}
            >
              <AiOutlinePlus className="text-2xl" />{" "}
            </button> */}
          </div>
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
                    onClick={handleDelete}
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
