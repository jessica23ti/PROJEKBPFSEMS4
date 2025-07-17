import { BiLinkAlt } from "react-icons/bi";
import { SlCalender } from "react-icons/sl";
import { BsFillEmojiHeartEyesFill } from "react-icons/bs";
import { BiImageAdd } from "react-icons/bi";
import React, { useState, useRef } from "react";
import Modal from "react-modal";
import EmojiPicker from "emoji-picker-react";
import "../../../public/aktivitas.css";
import JadwalAcara from "./JadwalAcara";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
export default function Aktivitas({
  modalAktivitas,
  setModalAktivitas,
  activeForm,
  setActiveForm,
}) {
  const fileInputRef = useRef(null);
  const navigate = useNavigate(); //deklarasi navigate
  const [textAreaValue, setTextAreaValue] = useState("");
  const [preview, setPreview] = useState(null);
  const [showPicker, setShowPicker] = useState(false);
  const [showLinkInput, setShowLinkInput] = useState(false);
  const [linkURL, setLinkURL] = useState("");
  const [linkText, setLinkText] = useState("");

  const handleEmojiClick = (emojiData) => {
    setTextAreaValue((prev) => prev + emojiData.emoji);
    setShowPicker(false);
  };

  const insertLink = () => {
    if (linkURL && linkText) {
      const textWithLink = `${linkText} (Link: ${linkURL})`;
      setTextAreaValue((prev) => prev + textWithLink + "\n");
      setLinkURL("");
      setLinkText("");
      setShowLinkInput(false);
    }
  };

  const handleCloseModal = () => {
    setModalAktivitas(false);
    setActiveForm(null);
  };

  const handleOpenJadwalAcara = () => {
    setActiveForm("jadwalAcara");
  };

  return (
    <div>
      <Modal
        isOpen={modalAktivitas}
        onRequestClose={handleCloseModal}
        className="outline-none"
        overlayClassName="fixed inset-0 bg-black/50 flex items-center justify-center"
        shouldCloseOnOverlayClick={true}
        shouldCloseOnEsc={true}
      >
        {activeForm === "AktivitasModal" && (
          <section className="px-7 modal" role="dialog" aria-modal="true">
            <header className="modal-header">
              <div className="user-info">
                <img
                  src="https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/1b0c8bf1-b8a6-460a-8fff-7b77b186b5ff.png"
                  alt="Profile"
                  className="user-image"
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src =
                      "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/fd5c59d4-c7ee-4ee5-8f6a-1f063531efbd.png";
                  }}
                />
                <div className="user-texts">
                  <div className="user-name">Jessica Nathania</div>
                </div>
              </div>
              <button
                className="close-btn"
                onClick={handleCloseModal}
                aria-label="Close modal"
              >
                ×
              </button>
            </header>
            <br />
            <div className="flex">
              <textarea
                value={textAreaValue}
                onChange={(e) => setTextAreaValue(e.target.value)}
                placeholder="What do you want to talk about?"
                className="p-2 border rounded-md focus:outline-none w-full min-h-[120px]"
                style={{ whiteSpace: "pre-wrap" }}
                aria-label="Message input"
              />

              <div className="ml-4 p-2 border rounded-md w-1/3">
                <h3 className="font-bold">Preview:</h3>
                <div
                  className="preview-content"
                  dangerouslySetInnerHTML={{
                    __html: textAreaValue.replace(
                      /\((Link: )(.+?)\)/g,
                      `<a href="$2" target="_blank" rel="noopener noreferrer" style="color:#1a0dab;text-decoration:underline">$1$2</a>`
                    ),
                  }}
                />
              </div>
            </div>

            {preview && (
              <div className="mt-2">
                <img src={preview} alt="Preview" className="max-h-40" />
              </div>
            )}

            <input
              type="file"
              style={{ display: "none" }}
              ref={fileInputRef}
              onChange={(e) => {
                const file = e.target.files[0];
                if (file) setPreview(URL.createObjectURL(file));
              }}
            />

            <nav className="flex gap-2 mt-3 toolbar">
              <button
                onClick={() => setShowLinkInput(true)}
                aria-label="Insert Link"
              >
                <BiLinkAlt />
              </button>
              <button
                onClick={() => setShowPicker((prev) => !prev)}
                aria-label="Insert Emoji"
              >
                <BsFillEmojiHeartEyesFill />
              </button>
              <button
                onClick={() => fileInputRef.current.click()}
                aria-label="Add Image"
              >
                <BiImageAdd className="text-2xl" />
              </button>
              <button
                onClick={handleOpenJadwalAcara}
                aria-label="Add Calendar Event"
              >
                <SlCalender />
              </button>
            </nav>

            {showLinkInput && (
              <div className="bg-white shadow mt-2 p-2 border rounded-md w-[250px] text-sm">
                <input
                  type="text"
                  placeholder="URL (https://...)"
                  value={linkURL}
                  onChange={(e) => setLinkURL(e.target.value)}
                  className="mb-1 p-1 border rounded w-full"
                  aria-label="Link URL"
                />
                <input
                  type="text"
                  placeholder="Link Text"
                  value={linkText}
                  onChange={(e) => setLinkText(e.target.value)}
                  className="mb-1 p-1 border rounded w-full"
                  aria-label="Link Text"
                />
                <div className="flex justify-end gap-2">
                  <button
                    onClick={insertLink}
                    className="text-blue-600"
                    aria-label="Insert link"
                  >
                    Insert
                  </button>
                  <button
                    onClick={() => setShowLinkInput(false)}
                    className="text-gray-600"
                    aria-label="Cancel link insertion"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}

            {showPicker && (
              <div className="z-10 absolute mt-2">
                <EmojiPicker onEmojiClick={handleEmojiClick} />
              </div>
            )}

            <footer className="mt-4 post-footer">
              <button
                className="post-button"
                onClick={() => {
                  console.log("Kirim ke DB:", textAreaValue);
                  // TODO: kirim ke backend sesuai kebutuhan
                }}
                aria-label="Post message"
              >
                Posting
              </button>
            </footer>
          </section>
        )}

        {activeForm === "jadwalAcara" && (
          <JadwalAcara
            handleCloseModal={handleCloseModal}
            setActiveForm={setActiveForm}
            onSaved={() => {
              toast.success("Data berhasil disimpan!");
              handleCloseModal();
              navigate("/DashboardPerusahaan/profile");
            }}
          />
        )}
      </Modal>
    </div>
  );
}
