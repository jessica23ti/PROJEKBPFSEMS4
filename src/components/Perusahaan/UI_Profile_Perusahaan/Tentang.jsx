import { MdDelete } from "react-icons/md";
import { AiOutlineEdit } from "react-icons/ai";
import React, { useState } from "react";
import Modal from "react-modal";
import { FormTentang } from "../FormInti/FormTentang";
import { toast } from "react-toastify";
import { deleteData, getCurrentUserId } from "../../../../model/userModel";
export default function Tentang({ data }) {
  const handleDelete = async () => {
    try {
      const user_id = await getCurrentUserId();
      const deleted = await deleteData("Desk_profile_perusahaan", { user_id });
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
          <h1 className="mb-2 font-semibold text-lg">Tentang </h1>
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

        <p className="mb-4 text-gray-700 text-sm">{data?.Bidang}</p>
        <span className="flex justify-between">
          {" "}
          <p className="mb-4 text-gray-700 text-sm">
            {data?.Deskripsi_Perusahaan}
          </p>
        </span>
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
            <h1 className="font-semibold text-lg">Edit Profile Anda</h1>
            <button
              className="font-light text-2xl"
              onClick={() => setIsOpen(false)}
            >
              &times;
            </button>
          </div>
          <FormTentang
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
