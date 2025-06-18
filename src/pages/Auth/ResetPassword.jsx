import React from "react";

export default function ResetPassword() {
  return (
    <>
        <div className="flex justify-center items-center bg-gradient-to-r from-white-50 via-indigo-400 to-white-100 px-4 sm:px-6 lg:px-8 py-12 min-h-screen -100">
        <div className="bg-white shadow-lg p-8 rounded-lg w-full max-w-md">
          <h2 className="font-bold text-2xl text-center">Reset Password</h2>
          <p className="text-gray-500 text-center">
            Enter your email to reset your password
          </p>

          <form className="mt-6">
            <div className="mb-4">
              <label className="block font-medium text-gray-700 text-sm">
                Email*
              </label>
              <input
                type="email"
                required
                className="block mt-1 px-3 py-2 border border-gray-300 rounded-md w-full"
                placeholder="mail@example.com"
              />
            </div>

            <button className="bg-blue-500 hover:bg-blue-600 py-2 rounded-md w-full font-bold text-white">
              Send Reset Link
            </button>
          </form>

          <p className="mt-4 text-center">
            Remembered your password?{" "}
            <a href="/login" className="text-blue-500">
              Sign In
            </a>
          </p>
        </div>
      </div>
    </>
  );
}
