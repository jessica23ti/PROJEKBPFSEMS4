import React from "react";
const peopleYouMayKnow = [
  {
    id: 1,
    name: "Karl Mill",
    info: "User Information",
    img: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/6d7928c3-7031-4cc0-87e2-ec65eaad5efe.png",
  },
  {
    id: 2,
    name: "Tom Karen",
    info: "User Information",
    img: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/2f0f7892-b590-417c-aafa-36d137338205.png",
  },
  {
    id: 3,
    name: "Mila Teren",
    info: "User Information",
    img: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/f884b2f5-5799-4f61-85a2-2a41fab7e0ce.png",
  },
];
export default function FollowersPerusahaan() {
  return (
    <div>
      {/* People you may know */}
      <section className="bg-white shadow p-4 rounded-lg">
        <h3 className="mb-3 font-semibold text-lg">People you may know</h3>
        <ul className="space-y-4 max-h-64 overflow-y-auto">
          {peopleYouMayKnow.map((person) => (
            <li key={person.id} className="flex justify-between items-center">
              <div className="flex items-center gap-3">
                <img
                  src={person.img}
                  alt={`${person.name} profile picture`}
                  className="flex-shrink-0 rounded-full w-10 h-10 object-cover"
                  onError={(e) => {
                    e.target.src =
                      "https://placehold.co/40x40?text=No+Img&bg=cccccc&fg=666666";
                  }}
                />
                <div>
                  <p className="font-semibold text-sm">{person.name}</p>
                  <p className="text-gray-600 text-xs">{person.info}</p>
                </div>
              </div>
              <button
                type="button"
                className="flex items-center gap-1 bg-white hover:bg-gray-100 px-2 py-1 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-700 text-xs transition"
                aria-label={`Set up a contact with ${person.name}`}
              >
                <span className="text-sm material-icons">person_add</span> To
                set up a contact
              </button>
            </li>
          ))}
        </ul>
        <button
          type="button"
          className="flex items-center space-x-1 mt-3 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium text-blue-600 hover:underline"
        >
          <span>Expand</span>
          <span className="text-base material-icons">expand_more</span>
        </button>
      </section>
    </div>
  );
}
