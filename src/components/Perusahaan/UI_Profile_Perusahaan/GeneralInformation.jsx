import React from "react";
import { BiSearchAlt } from "react-icons/bi";
import { BsFillBarChartFill } from "react-icons/bs";
import { AiOutlineUsergroupAdd, AiFillEye } from "react-icons/ai";
export default function GeneralInformation() {
  return (
    <>
      {/* General Information */}
      <section className="bg-white shadow p-4 rounded-lg">
        <h2 className="mb-2 font-semibold text-lg">Disarankan Untuk Anda </h2>
        <span className="flex justify-baseline mb-2">
          <p className="mt-1 mr-2 text-gray-500">
            <AiFillEye />
          </p>
          <h4 className="mt-0 mb-2 font-semibold text-gray-500"> Pribadi</h4>
        </span>
        <div className="flex justify-between text-gray-600">
          <span className="flex justify-baseline">
            <p className="mt-1 mr-2 text-500 text-3xl">
              {" "}
              <AiOutlineUsergroupAdd />
            </p>
            <p className="mt-1 text-gray-700 text-sm">112 Kunjungan Profil</p>
          </span>
          <span className="flex justify-baseline">
            <p className="mt-1 mr-2 text-gray-400 text-3xl">
              {" "}
              <BsFillBarChartFill />{" "}
            </p>
            <p className="mt-1 text-gray-700 text-sm">0 Tanyangan Posting</p>
          </span>
          <span className="flex justify-baseline">
            <p className="mt-1 mr-2 text-gray-600 text-3xl">
              {" "}
              <BiSearchAlt />
            </p>
            <p className="mt-1 text-gray-600 text-sm">
              3 Tampilan dalam hasil pencarian
            </p>
          </span>
        </div>
      </section>
    </>
  );
}
