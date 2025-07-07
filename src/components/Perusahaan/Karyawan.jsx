import React from "react";

export default function Karyawan() {
  return (
    <div>
      {/* Interests */}
      <section className="bg-white shadow p-4 rounded-lg">
        <h2 className="mb-2 font-semibold text-lg">Karyawan</h2>

        <div className="gap-4 grid grid-cols-1 sm:grid-cols-2">
          {/* Interest 1 */}
          <div className="flex items-center gap-4 bg-gray-100 p-3 rounded-md">
            <img
              src="https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/1fac6b19-964c-4688-a6af-d83a5272d56d.png"
              alt="Company interest image showing Lorem ipsum dolor sit"
              className="flex-shrink-0 rounded-md w-20 h-16 object-cover"
              onError={(e) => {
                e.target.src =
                  "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/200f4ef2-87cb-48e9-8f28-b0debc5048af.png";
              }}
            />
            <div className="flex flex-col">
              <span className="mb-1 font-semibold text-gray-900 text-sm">
                Lorem ipsum dolor sit
              </span>
              <span className="mb-1 text-gray-600 text-xs">
                10,258 followers
              </span>
              <button className="bg-white hover:bg-gray-200 px-3 py-1 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-700 text-xs transition">
                Tracking
              </button>
            </div>
          </div>

          {/* Interest 2 */}
          <div className="flex items-center gap-4 bg-gray-100 p-3 rounded-md">
            <img
              src="https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/7d840139-ac30-482b-bc84-1cb0d7a8fb43.png"
              alt="Company interest image showing Lorem ipsum dolor sit"
              className="flex-shrink-0 rounded-md w-20 h-16 object-cover"
              onError={(e) => {
                e.target.src =
                  "https://placehold.co/80x60?text=No+Image&bg=cccccc&fg=666666";
              }}
            />
            <div className="flex flex-col">
              <span className="mb-1 font-semibold text-gray-900 text-sm">
                Lorem ipsum dolor sit
              </span>
              <span className="mb-1 text-gray-600 text-xs">
                10,258 followers
              </span>
              <button className="bg-white hover:bg-gray-200 px-3 py-1 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-700 text-xs transition">
                Tracking
              </button>
            </div>
          </div>
        </div>
        <button
          type="button"
          className="flex items-center space-x-1 mt-3 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium text-blue-600 hover:underline"
        >
          <span>Lihat Semua</span>
        </button>
      </section>
    </div>
  );
}
