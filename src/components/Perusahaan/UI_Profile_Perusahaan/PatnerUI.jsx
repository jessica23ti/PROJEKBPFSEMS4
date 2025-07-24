import { MdDelete } from "react-icons/md";
import { AiOutlineEdit } from "react-icons/ai";
import { useState } from "react";
import Modal from "react-modal";
import { toast } from "react-toastify";

import { deleteData, getCurrentUserId } from "../../../../model/userModel";
import { FormLayananEdit } from "../FormInti/FormEdit";

export default function PatnerUI({ data = [] }) {
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState(null); //tambahkan ini untuk simpan data edit
  const [showMoreSkills, setShowMoreSkills] = useState(false);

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
      <section className="space-y-3 bg-white shadow p-4 rounded-lg">
        <h2 className="mb-2 font-semibold text-lg">Mitra Kerja </h2>
        {data.length === 0 ? (
          <p className="text-gray-500 italic">
            Belum ada Mitra Kerja yang ditambahkan.
          </p>
        ) : (
          data.map((item, index) => (
            <ul className="space-y-1 max-w-xl text-gray-700 text-sm list-disc list-inside">
              {data.slice(0, 3).map((item, index) => (
                <li key={index}>{item?.nama_patner}</li>
              ))}

              {showMoreSkills &&
                data
                  .slice(3)
                  .map((item, index) => (
                    <li key={index + 3}>{item?.nama_patner}</li>
                  ))}
            </ul>
          ))
        )}

        <button
          type="button"
          onClick={() => setShowMoreSkills(!showMoreSkills)}
          className="flex items-center space-x-1 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium text-blue-600 hover:underline"
          aria-expanded={showMoreSkills}
        >
          <span>{showMoreSkills ? "Show less skills" : "Show all skills"}</span>
        </button>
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
