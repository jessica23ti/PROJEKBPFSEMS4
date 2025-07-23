import { MdDelete } from "react-icons/md";
import { AiOutlineEdit } from "react-icons/ai";
import { useState } from "react";
import Modal from "react-modal";
import { FormPendidikan } from "../FormInti/FormTentang";
import { toast } from "react-toastify";
import { deleteData, getCurrentUserId } from "../../../../model/userModel";
export default function Sejarah_Perusahaan({ data }) {
  const handleDelete = async () => {
    try {
      const user_id = await getCurrentUserId();
      const deleted = await deleteData("Sejarah_Perusahaan", { user_id });
      console.log("Data berhasil dihapus:", deleted);
    } catch (error) {
      console.error("Gagal menghapus:", error.message);
    }
  };
  const [isOpen, setIsOpen] = useState(false);
  return (
    <>
      <section className="bg-white shadow p-4 rounded-lg">
        <span className="flex justify-between">
          <h2 className="mb-2 font-semibold text-lg">Sejarah Perusahaan </h2>
          <div className="flex justify-between gap-2">
            <button
              type="button"
              className="bg-blue-200 hover:bg-blue-300 text-shadow-white px-4 rounded-md font-semibold text-xl transition"
              aria-label="More actions"
              onClick={() => {
                setIsOpen(true);
              }}
            >
              <AiOutlineEdit />
            </button>
            <button
              type="button"
              className="bg-red-300 hover:bg-red-500 text-shadow-white px-4 rounded-md font-semibold text-xl transition"
              aria-label="More actions"
              onClick={() => {
                handleDelete();
              }}
            >
              <MdDelete />
            </button>
          </div>
        </span>

        <div className="mt-2 p-2 rounded-lg">
          <h2 className="font-semibold text-gray-700 text-lg">Pendidikan</h2>
          <p className="mb-2 text-gray-600">
            Tunjukkan kualifikasi Anda dan dapatkan peluang hingga 2X lipat
            untuk menerina InMail dari perekrut
          </p>
          <div className="flex items-center mb-4">
            <img className="mr-4 border rounded-xl w-fit" src="" alt="test" />
            <div>
              <p className="text-gray-800">Sekolah</p>
              <p className="text-gray-600">Gelat, Bidang studi</p>
              <p className="text-gray-400">2019 - 2023</p>
            </div>
          </div>
          <button className="bg-blue-500 px-4 py-2 rounded-md text-white">
            Tambah pendidikan
          </button>
        </div>
      </section>
      {/* Modal  */}
      <Modal
        isOpen={isOpen}
        onRequestClose={() => setIsOpen(false)}
        className="outline-none"
        overlayClassName="fixed inset-0 bg-black/50 flex items-center justify-center"
      >
        <div className="bg-white shadow-lg rounded-lg w-full min-w-[500px] max-w-2xl max-h-[600px] overflow-y-auto">
          {/* Header */}
          <div className="flex justify-between items-center p-4 border-b">
            <h1 className="font-semibold text-lg">
              Edit Sejarah_Perusahaan Anda
            </h1>
            <button
              className="font-light text-2xl"
              onClick={() => setIsOpen(false)}
            >
              &times;
            </button>
          </div>
          <FormPendidikan
            onCancel={() => setIsOpen(false)}
            onSaved={() => {
              toast.success("Data berhasil disimpan!");
            }}
          />
        </div>
      </Modal>
    </>
  );
}
