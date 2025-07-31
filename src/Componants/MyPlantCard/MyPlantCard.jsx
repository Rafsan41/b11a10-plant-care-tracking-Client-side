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
    heralthStatus,
    lastWateredDate,
    NextWaterDate,
  } = MySingleplant;
  return (
    <div className="bg-green-700 m-5 rounded-2xl">
      <div className=" my-5 container mx-auto   ">
        <div className="flex flex-col items-center md:flex-row md:max-w-[500px] ">
          <img
            className="object-cover  mx-10 my-5 bg-gray-100 lg:w-[200px] lg:h-[200px]  w-[300px] h-[300px]  md:h-[200px] md:w-[200px] rounded-2xl"
            src={plantPhotoUrl}
            alt="img"
          />
          <div className="flex flex-col justify-between  w-[330px] leading-normal">
            <h5 className="mb-2 text-2xl font-bold tracking-tight text-white ">
              {plantName}
            </h5>
            <div className="mb-3 font-normal text-white dark:text-white lg:w-full  flex justify-between lg:justify-between">
              <div>
                <div>{addDate}</div>
                <div className="flex justify-start items-center gap-2">
                  Health Condition:
                  <div>
                    <MdOutlineHealthAndSafety />
                  </div>
                  <div>{heralthStatus}</div>
                </div>
                <div>
                  <div>last watered : {lastWateredDate}</div>
                  <div>Next waterd : {NextWaterDate}</div>
                </div>
              </div>
              <div>
                {" "}
                <button
                  className=" hover:text-green-400 m-4 tooltip"
                  data-tip="Update"
                >
                  <NavLink to={`/updatePlantDetails/${_id}`}>
                    <IoMdAddCircle size={20} />
                  </NavLink>
                </button>
                <div className="hover:text-red-500  m-4  tooltip-bottom">
                  <button
                    className="tooltip tooltip-bottom"
                    data-tip="delete"
                    onClick={() => handelPlantDelete(_id)}
                  >
                    <MdDeleteForever size={20} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MyPlantCard;
