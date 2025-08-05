import React from "react";
import { IoMdAddCircle } from "react-icons/io";
import { MdDeleteForever } from "react-icons/md";
import { MdOutlineHealthAndSafety } from "react-icons/md";
import { NavLink } from "react-router";

const MyPlantCard = ({ handelPlantDelete, MySingleplant }) => {
  const {
    _id,
    plantName,
    plantPhotoUrl,
    addDate,
    heralthStatus, // consider renaming to `healthStatus`
    lastWateredDate,
    NextWaterDate, // consider renaming to `nextWaterDate`
  } = MySingleplant;

  // small helper to format dates nicely (falls back to original if invalid)
  const fmt = (d) => {
    try {
      const dt = new Date(d);
      if (isNaN(dt)) return d || "—";
      return dt.toLocaleDateString();
    } catch {
      return d || "—";
    }
  };

  return (
    <article className="max-w-3xl mx-6 my-6 bg-white rounded-2xl shadow-md hover:shadow-lg transform hover:-translate-y-1 transition-all duration-200 border border-green-600/10 overflow-hidden">
      <div className="flex flex-col md:flex-row items-stretch">
        {/* Image */}
        <div className="flex-shrink-0 bg-gray-50 p-4 md:p-6 flex items-center justify-center">
          <img
            src={plantPhotoUrl}
            alt={plantName || "plant image"}
            className="w-40 h-40 md:w-52 md:h-52 object-cover rounded-xl shadow-sm"
          />
        </div>

        {/* Content */}
        <div className="flex-1 p-5 md:p-6 flex flex-col justify-between">
          {/* Header */}
          <div className="flex items-start justify-between gap-4">
            <div>
              <h3 className="text-2xl font-semibold text-green-800">
                {plantName}
              </h3>
              <p className="mt-1 text-sm text-gray-500">
                Added: {fmt(addDate)}
              </p>
            </div>

            {/* Health badge */}
            <div className="text-right">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-50 border border-green-100">
                <MdOutlineHealthAndSafety className="text-green-600" />
                <span className="text-sm font-medium text-green-700">
                  {heralthStatus || "Unknown"}
                </span>
              </div>
            </div>
          </div>

          {/* Info rows */}
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-gray-700">
            <div className="flex flex-col">
              <span className="text-xs text-gray-400">Last Watered</span>
              <span className="mt-1 font-medium">{fmt(lastWateredDate)}</span>
            </div>
            <div className="flex flex-col">
              <span className="text-xs text-gray-400">Next Water</span>
              <span className="mt-1 font-medium">{fmt(NextWaterDate)}</span>
            </div>
            {/* add more metadata rows here if needed */}
          </div>

          {/* Actions */}
          <div className="mt-5 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <NavLink
                to={`/updatePlantDetails/${_id}`}
                className="inline-flex items-center gap-2 px-3 py-2 rounded-full bg-green-600 text-white text-sm font-medium hover:bg-green-700 transition"
                aria-label="Update plant"
                title="Update">
                <IoMdAddCircle size={18} />
                <span className="hidden sm:inline">Update</span>
              </NavLink>

              <button
                onClick={() => handelPlantDelete(_id)}
                className="inline-flex items-center gap-2 px-3 py-2 rounded-full bg-red-50 text-red-600 border border-red-100 hover:bg-red-100 transition"
                aria-label="Delete plant"
                title="Delete">
                <MdDeleteForever size={18} />
                <span className="hidden sm:inline">Delete</span>
              </button>
            </div>

            {/* optional small note or icon */}
            <div className="text-xs text-gray-400">
              PlantCare • {heralthStatus || "—"}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
};

export default MyPlantCard;
