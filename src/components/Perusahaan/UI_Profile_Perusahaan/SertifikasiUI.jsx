import { MdDelete } from "react-icons/md";
import { AiOutlineEdit } from "react-icons/ai";
import { useState } from "react";
import Swal from "sweetalert2";
import { deleteDataById } from "../../../../model/userModel";
import Modal from "react-modal";
import { toast } from "react-toastify";
import { FormSertifikasiEdit } from "../FormInti/FormEdit";
export default function SertifikasiUI({ data = [] }) {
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
      const success = await deleteDataById("Sertifikasi_Perusahaan", id);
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
      id: item.id || "",
      Nama_Sertifikasi: item.Nama_Sertifikasi || "",
      Lembaga_Penerbit: item.Lembaga_Penerbit || "",
      Tahun_Diterbitkan: item.Tahun_Diterbitkan || "",
      URL: item.URL || "",
      image_sertifikasi: item.image_sertifikasi || "",
    });
    setIsOpen(true); // buka modal form edit
  };

  return (
    <>
      {/* Work Experiences */}
      <section className="space-y-6 bg-white shadow p-4 rounded-lg">
        <h2 className="mb-2 font-semibold text-lg">Sertifikasi Perusahaan </h2>
        {/* Experience 1 */}
        {data.length === 0 ? (
          <p className="text-gray-500 italic">
            Belum ada Sertifikasi yang ditambahkan.
          </p>
        ) : (
          data.map((item, index) => (
            <div className="flex justify-between items-start py-4 border-b">
              <div className="flex flex-grow gap-4">
                <img
                  className="flex flex-shrink-0 justify-center items-center bg-yellow-500 rounded-full w-20 h-20 font-bold text-white text-lg select-none"
                  src={item?.image_sertifikasi}
                  alt="Sertifikasi"
                />
                <div className="flex-grow">
                  <h3 className="font-semibold text-md">
                    {item?.Nama_Sertifikasi}
                  </h3>
                  <p className="text-gray-600 text-sm">
                    {item?.Lembaga_Penerbit} || {item?.Tahun_Diterbitkan}
                  </p>
                  <p className="text-gray-600 text-sm">{item?.Penyelenggara}</p>
                  <p className="mt-1 text-gray-500 text-xs">
                    Sertifikasi URL:{" "}
                    <a
                      href={item?.URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-500 underline cursor-pointer"
                    >
                      {item?.Nama_Sertifikasi || "Lihat Sertifikat"}
                    </a>
                  </p>
                </div>
              </div>

              <div className="flex gap-2 ml-4">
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
            <h1 className="font-semibold text-lg">
              Edit Sertifikasi Perusahaan
            </h1>
            <button className="text-2xl" onClick={() => setIsOpen(false)}>
              &times;
            </button>
          </div>

          <FormSertifikasiEdit
            onCancel={() => setIsOpen(false)}
            onSaved={() => {
              toast.success("Data berhasil diperbarui!");
              setIsOpen(false);
            }}
            Data={formData}
          />
        </div>
      </Modal>
    </>
  );
}
