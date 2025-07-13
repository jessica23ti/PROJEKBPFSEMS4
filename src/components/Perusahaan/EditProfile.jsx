import React from "react";
import Modal from "react-modal";
export default function EditProfile({ modal2isOpen }) {
  return (
    <div>
      <Modal
        isOpen={modal2isOpen}
        onRequestClose={() => setIsOpen(false)}
        className="outline-none"
        overlayClassName="fixed inset-0 bg-black/50 flex items-center justify-center"
      >
        
      </Modal>
    </div>
  );
}
