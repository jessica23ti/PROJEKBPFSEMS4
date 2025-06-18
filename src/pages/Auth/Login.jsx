import React from "react";
import { BsFillExclamationDiamondFill } from "react-icons/bs";
import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  const [error, setError] = useState("");
  const [dataForm, setDataForm] = useState({
    email: "",
    password: "",
  });
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(false);

    await axios
      .post("https://dummyjson.com/user/login", {
        username: dataForm.email,
        password: dataForm.password,
      })
      .then((response) => {
        // Jika status bukan 200, tampilkan pesan error
        if (response.status !== 200) {
          setError(response.data.message);
          return;
        }
        // Redirect ke dashboard jika login sukses
        navigate("/DashboardPerusahaan");
      })
      .catch((err) => {
        if (err.response) {
          setError(err.response.data.message || "An error occurred");
        } else {
          setError(err.message || "An unknown error occurred");
        }
      })
      .finally(() => {});
  };
  const errorInfo = error ? (
    <div className="flex items-center bg-red-200 mb-5 p-5 rounded font-light text-gray-600 text-sm">
      <BsFillExclamationDiamondFill className="me-2 text-red-600 text-lg" />
      {error}
    </div>
  ) : null;

  const handleChange = (evt) => {
    const { name, value } = evt.target;
    setDataForm({ ...dataForm, [name]: value });
  };
  return (
    <>
      <div>
        <div className="flex justify-center items-center bg-gradient-to-r from-purple-500 to-blue-500 px-4 sm:px-6 lg:px-8 py-12 min-h-screen">
          <div className="bg-white shadow-lg p-10 rounded-3xl w-full max-w-md">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="text-center">
                <h3 className="font-extrabold text-gray-900 text-4xl">
                  Sign In
                </h3>
                <p className="mt-2 text-gray-600 text-sm">
                  Enter your email and password
                </p>
              </div>

              <button
                type="button"
                className="flex justify-center items-center bg-gray-200 hover:bg-gray-300 px-4 py-3 rounded-2xl w-full font-medium text-gray-800 text-sm"
              >
                <img
                  className="mr-2 h-5"
                  src="https://raw.githubusercontent.com/Loopple/loopple-public-assets/main/motion-tailwind/img/logos/logo-google.png"
                  alt="Google Logo"
                />
                Sign in with Google
              </button>

              <div className="flex items-center">
                <hr className="flex-grow border-gray-300" />
                <span className="mx-4 text-gray-500 text-sm">or</span>
                <hr className="flex-grow border-gray-300" />
              </div>

              <div>
                {errorInfo}

                <label
                  htmlFor="email"
                  className="block font-medium text-gray-700 text-sm"
                >
                  Email*
                </label>
                <input
                  id="email"
                  name="email"
                  type="text"
                  required
                  className="bg-gray-100 mt-1 px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 w-full"
                  placeholder="mail@example.com"
                  onChange={handleChange}
                />
              </div>

              <div>
                <label
                  htmlFor="password"
                  className="block font-medium text-gray-700 text-sm"
                >
                  Password*
                </label>
                <input
                  id="password"
                  name="password"
                  type="password"
                  required
                  onChange={handleChange}
                  className="bg-gray-100 mt-1 px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 w-full"
                  placeholder="Enter your password"
                />
              </div>

              <div className="flex justify-between items-center text-sm">
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    className="text-purple-600 form-checkbox"
                    defaultChecked
                  />
                  <span className="ml-2 text-gray-700">Keep me logged in</span>
                </label>
                <a href="#" className="text-blue-600 hover:underline">
                  Forgot password?
                </a>
              </div>

              <button
                type="submit"
                className="bg-gradient-to-r from-purple-600 hover:from-purple-700 to-blue-600 hover:to-blue-700 px-4 py-3 rounded-2xl w-full font-bold text-white text-sm transition duration-300"
              >
                Sign In
              </button>

              <p className="text-gray-600 text-sm text-center">
                Not registered yet?{" "}
                <a
                  href="#"
                  className="font-semibold text-blue-600 hover:underline"
                >
                  Create an Account
                </a>
              </p>
            </form>

            <div className="mt-6 text-gray-400 text-xs text-center">
              Tailwind CSS Component from{" "}
              <a
                href="https://www.loopple.com/theme/motion-landing-library?ref=tailwindcomponents"
                className="text-gray-500 hover:text-gray-700"
                target="_blank"
                rel="noopener noreferrer"
              >
                Motion Landing Library
              </a>{" "}
              by{" "}
              <a
                href="https://www.loopple.com"
                className="text-gray-500 hover:text-gray-700"
                target="_blank"
                rel="noopener noreferrer"
              >
                Loopple Builder
              </a>
              .
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
