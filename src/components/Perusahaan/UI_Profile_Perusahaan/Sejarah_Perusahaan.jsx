import { MdDelete } from "react-icons/md";
import { AiOutlineEdit } from "react-icons/ai";
import { useState, useEffect } from "react";
import Modal from "react-modal";
import { FormPendidikan } from "../FormInti/FormTentang";
import { toast } from "react-toastify";

import {
  deleteData,
  getCurrentUserId,
  getProfileImageUrl,
} from "../../../../model/userModel";
export default function Sejarah_Perusahaan({ data }) {
  const [imgUrl, setImgUrl] = useState(null); // <-- simpan URL di sini
  const [isOpen, setIsOpen] = useState(false);

  const handleDelete = async () => {
    try {
      const user_id = await getCurrentUserId();
      const deleted = await deleteData("Sejarah_Perusahaan", { user_id });
      console.log("Data berhasil dihapus:", deleted);
    } catch (error) {
      console.error("Gagal menghapus:", error.message);
    }
  };
  useEffect(() => {
    const fetchImage = async () => {
      const user_id = await getCurrentUserId();
      const url = await getProfileImageUrl(user_id, "gambar-profiles");
      console.log(url);
      setImgUrl(url);
    };
    const setupRealtime = async () => {
      const userId = await getCurrentUserId();
      if (!userId) return;

      // Setiap tabel harus disubscribe hanya sekali
      profileSub = subscribeToTable("Profile_user", userId, fetchData);
    };
    fetchImage();
    setupRealtime();
  }, []);

  return (
    <>
      <section className="bg-white shadow p-4 rounded-lg">
        <span className="flex justify-between">
          <h1 className="mb-2 font-semibold text-lg">Sejarah Perusahaan </h1>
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

        <div className="mt-2p-2 rounded-lg">
          <h2 className="mb-2 font-semibold text-gray-700 text-lg">
            {data?.Pendiri}
          </h2>
          <div className="flex items-center mb-4">
            {imgUrl && (
              <img
                className="mr-4 border rounded-xl w-50 h-40 object-cover"
                src={imgUrl}
                alt="Profile"
              />
            )}
            <div>
              <p className="mb-2 text-gray-600">{data?.Sejarah_Perusahaan}</p>

              <p className="text-gray-400">{data?.Tahun_Berdiri}</p>
              <div className="flex justify-baseline gap-5 p-1">
                <div className="rounded-xl">
                  {" "}
                  <p className="text-gray-800">
                    <b>Pencapaian</b>{" "}
                  </p>
                  <p className="text-black">
                    {" "}
                    {data?.Pencapaian.map((item, index) => (
                      <p key={index}>
                        {index + 1}. {item}
                      </p>
                    ))}
                  </p>{" "}
                </div>
                <div className="rounded-xl">
                  {" "}
                  <p className="text-gray-800">
                    <b>Keunggulan </b>{" "}
                  </p>
                  <p className="text-black">
                    {" "}
                    {data?.Keunggulan.map((item, index) => (
                      <p key={index}>
                        {index + 1}. {item}
                      </p>
                    ))}
                  </p>
                </div>
              </div>
            </div>
          </div>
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
              Edit Sejarah Perusahaan Anda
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
              toast.success("Data berhasil diupdate!");
            }}
          />
        </div>
      </Modal>
    </>
  );
}
