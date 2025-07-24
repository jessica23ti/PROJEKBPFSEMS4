import React, { useState } from "react";
import "./ChatInterface.css"; // Pastikan untuk membuat style CSS jika diperlukan

export default function Chat() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);

  const handleSendMessage = () => {
    if (message.trim()) {
      setMessages([...messages, message]);
      setMessage("");
    }
  };

  return (
    <div className="chat-interface">
      <div className="chat-header">
        <h1>Pesan</h1>
      </div>
      <div className="chat-body">
        {messages.length === 0 ? (
          <div className="no-messages">
            <h2>Belum ada pesan</h2>
            <p>
              Hubungi orang dan mulai percakapan untuk memajukan karier Anda
            </p>
            <button>Kirim pesan</button>
          </div>
        ) : (
          <div className="messages">
            {messages.map((msg, index) => (
              <div key={index} className="message">
                {msg}
              </div>
            ))}
          </div>
        )}
      </div>
      <div className="chat-input">
        <input
          type="text"
          placeholder="Tulis pesan..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
        <button onClick={handleSendMessage}>Kirim</button>
      </div>
    </div>
  );
}
