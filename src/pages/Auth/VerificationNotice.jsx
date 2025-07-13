import { supabase } from "../../../supabaseClient";

export default function VerificationNotice({ email }) {
  return (
    <div className="flex justify-center items-center bg-slate-50 p-4 min-h-screen">
      <div className="bg-white shadow-xl p-8 rounded-2xl w-full max-w-lg text-center">
        {/* icon amplop */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="mx-auto mb-4 w-16 h-16 text-indigo-600"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M3.75 5.25h16.5m-16.5 0A2.25 2.25 0 0 0 1.5 7.5v9A2.25 2.25 0 0 0 3.75 18.75h16.5A2.25 2.25 0 0 0 22.5 16.5v-9a2.25 2.25 0 0 0-2.25-2.25m-16.5 0 8.25 7.5 8.25-7.5"
          />
        </svg>

        <h1 className="mb-2 font-semibold text-gray-800 text-2xl">
          Verifikasi Email Dikirim!
        </h1>
        <p className="mb-6 text-gray-600">
          Kami telah mengirim tautan verifikasi ke&nbsp;
          <span className="font-medium text-gray-800">{email}</span>. <br />
          Silakan buka email tersebut dan klik “Verify Email” untuk mengaktifkan
          akun Anda.
        </p>
        <div className="flex sm:flex-row flex-col justify-center gap-3">
          {/* tombol ke Gmail */}
          <a
            href="https://mail.google.com/mail/u/0/#inbox"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-indigo-600 hover:bg-indigo-700 px-4 py-2 rounded-md font-semibold text-white transition"
          >
            Buka Gmail
          </a>
        </div>  

        <p className="text-gray-500 text-sm">
          Tidak menerima email? Periksa folder <em>spam</em> atau&nbsp;
          <button
            className="text-indigo-600 hover:underline"
            onClick={async () => {
              await supabase.auth.resend({
                type: "signup",
                email,
              });
              alert("Email verifikasi dikirim ulang!");
            }}
          >
            kirim ulang verifikasi
          </button>
          .
        </p>
      </div>
    </div>
  );
}
