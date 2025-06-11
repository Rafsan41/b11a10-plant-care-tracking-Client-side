import React from "react";
import { useEffect } from "react";
import { useState } from "react";
import { useLoaderData, useNavigate, useParams } from "react-router";
import { addToStoredDB, getmyplantList } from "../../Utility/LocalStorage";

import { Bounce } from "react-toastify";
import Swal from "sweetalert2";

const PlantDetails = () => {
  const { _id } = useParams(); //
  const [plant, setplant] = useState({});
  const plantData = useLoaderData();
  const navigate = useNavigate();

  useEffect(() => {
    const singlePlants = plantData.find(
      (singlePlant) => singlePlant._id === _id
    );
    console.log(singlePlants, "singleplant");
    setplant(singlePlants);
  }, [_id, plantData]);

  const {
    plantName,
    plantCategory,
    description,
    careLevel,
    addDate,
    scientificName,
    wateringFrequency,

    NextWaterDate,
  } = plant;

  const handelCheckOut = (_id) => {
    const myPlantList = getmyplantList();
    if (myPlantList.includes(_id)) {
      Swal.fire({
        position: "top-end",
        icon: "success",
        title: "Your plant already  added for checkout",
        showConfirmButton: false,
        timer: 1500,
      });
      navigate(`/myplants`);
      return;
    }
    addToStoredDB(_id);
    navigate(`/myplants`);
  };

  return (
    <div className="">
      <div className=" pt-30 px-30 flex">
        <div className="w-4/12 mr-20">
          <img
            className="object-cover w-[400px] h-[400px] bg-gray-100 rounded-2xl"
            src="https://www.leafgo.com/images/aloevera.jpg"
            alt="img"
          />
        </div>
        <div className="w-full ">
          <div className="text-5xl my-10">
            {plantName} <span className="text-xl">{scientificName}</span>{" "}
          </div>
          <div className="text-xl ">
            <div className="">Added at {addDate}</div> <br />
            <div>Plant Type : {plantCategory}</div> <br />
            Watering Frequency : {wateringFrequency}
            <div className="text-2xl mt-5">Care level : {careLevel}</div>
          </div>
          <div className="text-2xl font-semibold mt-10">{description}</div>

          <div></div>
        </div>
      </div>
      <div className=" flex justify-center items-center py-20">
        <button onClick={() => handelCheckOut(_id)} className="btn btn-primary">
          {" "}
          Check Out for maintainence
        </button>
      </div>
    </div>
  );
};

export default PlantDetails;
