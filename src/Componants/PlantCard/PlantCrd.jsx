import React from "react";
import { NavLink } from "react-router";

const PlantCrd = ({ plant }) => {
  const {
    _id,
    plantName,

    plantCategory,

    careLevel,

    wateringFrequency,
  } = plant;
  return (
    <div>
      {" "}
      <div className=" ">
        <div className="card  w-[360px] h-[500px]  shadow-lg bg-green-600">
          <figure className="px-5 pt-10">
            <img
              src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp"
              alt="Shoes"
              className="rounded-3xl  object-cover w-[350px] h-[310px]"
            />
          </figure>
          <div className="card-body items-center text-center  text-xl">
            <h2 className="card-title text-2xl font-black">{plantName}</h2>
            <p>{plantCategory}</p>
            <p> Caring Needs Level : {careLevel}</p>
            <p>{wateringFrequency}</p>
            <div className="card-actions">
              <button className="btn bg-yellow-600 border-0 ">
                <NavLink to={`/plantDetails/${_id}`}> More Details</NavLink>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlantCrd;
