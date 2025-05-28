import React from "react";
import { NavLink } from "react-router";

const PlantCrd = ({ plant }) => {
  const { _id, plantName, description } = plant;
  return (
    <div>
      {" "}
      <div>
        <div className="card bg-base-100 w-96 shadow-sm">
          <figure className="px-10 pt-10">
            <img
              src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp"
              alt="Shoes"
              className="rounded-xl"
            />
          </figure>
          <div className="card-body items-center text-center">
            <h2 className="card-title">{plantName}</h2>
            <p>{description}</p>
            <div className="card-actions">
              <button className="btn btn-primary">
                <NavLink to={`/plantDetails/${_id}`}>More Details</NavLink>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlantCrd;
