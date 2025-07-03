import React from "react";
import { useState } from "react";
// untuk data sample ini nanti akan jes ganti dengan data dari table
// Sample data for the right sidebar lists
const otherMembers = [
  {
    id: 1,
    name: "Marie Clark",
    info: "User Information",
    img: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/4edf9cc2-c661-4984-9161-c10d6d4372f4.png",
  },
  {
    id: 2,
    name: "Tom Karen",
    info: "User Information",
    img: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/6b884b34-349f-46af-bcd3-e27bbefc049b.png",
  },
  {
    id: 3,
    name: "Marie Clark",
    info: "User Information",
    img: "https://placehold.co/40x40?text=MC&bg=bbb&fg=fff",
  },
  {
    id: 4,
    name: "Tom Karen",
    info: "User Information",
    img: "https://placehold.co/40x40?text=TK&bg=666&fg=fff",
  },
];
export default function PerusahaanSejenis() {
  const [showMorePeople, setShowMorePeople] = useState(false);

  return (
    <div>
      {/* Other members also viewed */}
      <section className="bg-white shadow p-4 rounded-lg">
        <h3 className="mb-3 font-semibold text-lg">
          Other members also viewed
        </h3>
        <ul className="space-y-4 max-h-80 overflow-y-auto">
          {(showMorePeople ? otherMembers : otherMembers.slice(0, 3)).map(
            (member, idx) => (
              <li key={member.id} className="flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <img
                    src={member.img}
                    alt={`${member.name} profile picture`}
                    className="flex-shrink-0 rounded-full w-10 h-10 object-cover"
                    onError={(e) => {
                      e.target.src =
                        "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/6c96bb53-6ace-4e30-9c4e-bead343347ad.png";
                    }}
                  />
                  <div>
                    <p className="font-semibold text-sm">{member.name}</p>
                    <p className="text-gray-600 text-xs">{member.info}</p>
                  </div>
                </div>
                <button
                  type="button"
                  className="flex items-center gap-1 bg-white hover:bg-gray-100 px-2 py-1 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-700 text-xs transition"
                  aria-label={`Send message or set up contact with ${member.name}`}
                >
                  {idx % 2 === 0 ? (
                    <>
                      <span className="text-sm material-icons">
                        mail_outline
                      </span>{" "}
                      send a message
                    </>
                  ) : (
                    <>
                      <span className="text-sm material-icons">person_add</span>{" "}
                      To set up a contact
                    </>
                  )}
                </button>
              </li>
            )
          )}
        </ul>
        <button
          type="button"
          className="flex items-center space-x-1 mt-3 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium text-blue-600 hover:underline"
          onClick={() => setShowMorePeople(!showMorePeople)}
          aria-expanded={showMorePeople}
        >
          <span>{showMorePeople ? "Collapse" : "Expand"}</span>
          <span className="text-base material-icons">
            {showMorePeople ? "expand_less" : "expand_more"}
          </span>
        </button>
      </section>
    </div>
  );
}
