import { MdDelete } from "react-icons/md";
import { AiOutlineEdit } from "react-icons/ai";
import { useState } from "react";
import Modal from "react-modal";
import { FormLegalitas } from "../FormInti/FormLegalitas";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { deleteData, getCurrentUserId } from "../../../../model/userModel";
export default function LegalUI({ data }) {
  const [imgUrl, setImgUrl] = useState(null); // <-- simpan URL di sini
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);

  const handleDelete = async () => {
    try {
      const user_id = await getCurrentUserId();
      const deleted = await deleteData("Legalitas_Perusahaan", { user_id });
      console.log("Data berhasil dihapus:", deleted);
    } catch (error) {
      console.error("Gagal menghapus:", error.message);
    }
  };

  return (
    <>
      <section className="bg-white shadow p-4 rounded-lg">
        <span className="flex justify-between">
          <h1 className="mb-2 font-semibold text-lg">Legalitas Perusahaan</h1>
          <div className="flex justify-between">
            <button
              type="button"
              className="text-shadow-white px-2 rounded-md font-semibold text-xl transition"
              aria-label="More actions"
              onClick={() => {
                setIsOpen(true);
              }}
            >
              <AiOutlineEdit className="text-blue-600" />
            </button>
            <button
              type="button"
              className="text-shadow-white px-2 rounded-md font-semibold text-xl transition"
              aria-label="More actions"
              onClick={() => {
                handleDelete();
              }}
            >
              <MdDelete className="text-red-600" />
            </button>
          </div>
        </span>
        {data.length === 0 ? (
          <p className="text-gray-500 italic">
            Belum ada Data Legalitas yang ditambahkan.
          </p>
        ) : (
          <div className="mt-2p-2 rounded-lg">
            <h2 className="mb-2 font-semibold text-gray-700 text-lg">
              {data?.Legalitas}
            </h2>
            <div className="flex items-center mb-4">
              <img
                className="mr-4 border rounded-xl w-40 h-25 object-cover"
                src={data?.image_legalitas}
                alt="image_legalitas"
              />
              <div>
                <p className="mb-2 font-semibold text-gray-600">
                  {data?.Nomor_Legalitas} || {data?.Tanggal_diterbitkan}{" "}
                </p>
                <p className="mb-2 text-gray-600">
                  URL :{" "}
                  <a href={data?.URL} className="text-blue-600 underline">
                    {data?.Legalitas}{" "}
                  </a>
                </p>
              </div>
            </div>
          </div>
        )}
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
              Edit Sejarah Perusahaan Anda
            </h1>
            <button
              className="font-light text-2xl"
              onClick={() => setIsOpen(false)}
            >
              &times;
            </button>
          </div>
          <FormLegalitas
            onSaved={() => {
              toast.success("Data berhasil disimpan!");
              setTimeout(() => {
                window.location.reload(); // Reload page setelah toast
              }, 750); // Delay biar toast sempat tampil
              navigate("/DashboardPerusahaan/profile");
            }}
            onCancel={() => setIsOpen(false)}
          />
        </div>
      </Modal>
    </>
  );
}
