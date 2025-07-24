import React from "react";
import "./Chat.css"; // Import CSS terpisah

const tags = [
  "Terfokus",
  "Pekerjaan",
  "Belum Dibaca",
  "Koneksi Saya",
  "InMail",
  "Diberi Bintang",
];

// Ikon-ikon
const IconSearch = () => (
  <svg height="16" width="16" fill="currentColor" viewBox="0 0 24 24">
    <path d="M10 2a8 8 0 015.293 13.707l4.146 4.146-1.414 1.414-4.146-4.146A8 8 0 1110 2zm0 2a6 6 0 100 12 6 6 0 000-12z"></path>
  </svg>
);

const IconChevronDown = () => (
  <svg height="16" width="16" fill="currentColor" viewBox="0 0 24 24">
    <path d="M7 10l5 5 5-5H7z" />
  </svg>
);

const IconMenuDots = () => (
  <svg height="18" width="18" fill="currentColor" viewBox="0 0 24 24">
    <circle cx="5" cy="12" r="2" />
    <circle cx="12" cy="12" r="2" />
    <circle cx="19" cy="12" r="2" />
  </svg>
);

const IconEdit = () => (
  <svg
    height="20"
    width="20"
    strokeWidth="2"
    stroke="currentColor"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    viewBox="0 0 24 24"
  >
    <path d="M12 20H21"></path>
    <path d="M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4L16.5 3.5z"></path>
  </svg>
);

const IconAttach = () => (
  <svg
    height="20"
    width="20"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    viewBox="0 0 24 24"
  >
    <path d="M21.44 11.05l-9.19 9.19a4.5 4.5 0 01-6.364-6.364L13.5 6.714a2.828 2.828 0 114 4l-8.486 8.486a1 1 0 010-1.414l7.778-7.778" />
  </svg>
);

const IconImage = () => (
  <svg
    height="20"
    width="20"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    viewBox="0 0 24 24"
  >
    <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
    <circle cx="8.5" cy="8.5" r="1.5" />
    <path d="M21 15l-5-5L5 21" />
  </svg>
);

const IconGIF = () => (
  <svg height="20" width="20" fill="currentColor" viewBox="0 0 24 24">
    <text
      x="3"
      y="18"
      fontWeight="bold"
      fontSize="14"
      fontFamily="Arial, sans-serif"
    >
      GIF
    </text>
  </svg>
);

const IconEmoji = () => (
  <svg
    height="20"
    width="20"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    viewBox="0 0 24 24"
  >
    <circle cx="12" cy="12" r="10" />
    <path d="M8 14s1.5 2 4 2 4-2 4-2" />
    <line x1="9" y1="9" x2="9.01" y2="9" />
    <line x1="15" y1="9" x2="15.01" y2="9" />
  </svg>
);

export default function Chat() {
  return (
    <div className="container" role="region" aria-label="Pesan area utama">
      {/* Sidebar */}
      <aside
        className="sidebar"
        role="region"
        aria-label="Sidebar filters dan input cari pesan"
      >
        <div className="sidebar-header">
          <span>Pesan</span>
          <div className="search-box">
            <IconSearch />
            <input
              aria-label="Cari pesan"
              type="text"
              placeholder="Cari pesan"
              className="search-input"
            />
          </div>
        </div>
        <div className="filters" role="list" aria-label="Filter pesan">
          {tags.map((tag) => (
            <button
              key={tag}
              aria-pressed={tag === "Terfokus"}
              className={`tag ${tag === "Terfokus" ? "active" : ""}`}
            >
              {tag === "Terfokus" ? (
                <>
                  {tag} <span className="chevron">{<IconChevronDown />}</span>
                </>
              ) : (
                tag
              )}
            </button>
          ))}
        </div>
      </aside>

      {/* Main Area */}
      <main className="main-area" role="main">
        {/* Bagian Kiri */}
        <div className="main-left">
          <img
            src="../../src/assets/133933419692517024.jpg"
            alt="Ilustrasi dua orang diskusi"
            onError={(e) => (e.currentTarget.style.display = "none")}
          />
          <strong>Belum ada pesan</strong>
          <p>Hubungi orang dan mulai percakapan untuk memajukan karier Anda</p>
          <button className="btn-send-message">Kirim pesan</button>
        </div>

        {/* Bagian Kanan */}
        <section className="main-right">
          <div className="content-header">
            <button aria-label="Opsi lainnya">
              <IconMenuDots />
            </button>
            <button aria-label="Tulis pesan baru">
              <IconEdit />
            </button>
          </div>

          <label htmlFor="new-message-input" className="new-message-label">
            Pesan baru
          </label>
          <input
            id="new-message-input"
            type="text"
            placeholder="Ketik satu nama atau lebih"
            className="new-message-input"
          />
          <textarea
            className="message-compose"
            placeholder="Tulis pesan..."
            rows="3"
          ></textarea>

          {/* Toolbar */}
          <div className="compose-toolbar">
            <button className="icon-btn" aria-label="Tambah gambar">
              <IconImage />
            </button>
            <button className="icon-btn" aria-label="Sisipkan lampiran">
              <IconAttach />
            </button>
            <button className="icon-btn" aria-label="Sisipkan GIF">
              <IconGIF />
            </button>
            <button className="icon-btn" aria-label="Sisipkan emoji">
              <IconEmoji />
            </button>
            <button className="send-button" type="button" disabled>
              Kirim
            </button>
            <button
              className="icon-btn message-compose-expand"
              aria-label="Perluas area penulisan pesan"
            >
              <IconChevronDown />
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}
