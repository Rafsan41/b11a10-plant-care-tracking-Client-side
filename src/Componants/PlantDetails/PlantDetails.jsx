import React, { useEffect, useState } from "react";
import { useLoaderData, useNavigate, useParams } from "react-router";
import { addToStoredDB, getmyplantList } from "../../Utility/LocalStorage";
import Swal from "sweetalert2";

const PlantDetails = () => {
  const { _id } = useParams();
  const [plant, setplant] = useState({});
  const plantData = useLoaderData();
  const navigate = useNavigate();

  useEffect(() => {
    const singlePlants = plantData.find(
      (singlePlant) => singlePlant._id === _id
    );
    setplant(singlePlants);
  }, [_id, plantData]);

  const {
    plantName,
    plantPhotoUrl,
    plantCategory,
    description,
    careLevel,
    addDate,
    scientificName,
    wateringFrequency,
  } = plant;

  const handelCheckOut = (_id) => {
    const myPlantList = getmyplantList();
    if (myPlantList.includes(_id)) {
      Swal.fire({
        position: "top-end",
        icon: "success",
        title: "Your plant already added for checkout",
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
    <div className="px-4 sm:px-6 lg:px-20 py-10">
      <div className="flex flex-col lg:flex-row lg:items-start gap-8">
        {/* Image Section */}
        <div className="lg:w-4/12 w-full flex justify-center">
          <img
            className="object-cover w-full max-w-[400px] h-auto sm:h-[350px] md:h-[400px] bg-gray-100 rounded-2xl"
            src={plantPhotoUrl}
            alt="img"
          />
        </div>

        {/* Details Section */}
        <div className="lg:w-8/12 w-full">
          <div className="text-3xl sm:text-4xl lg:text-5xl my-4">
            {plantName}{" "}
            <span className="text-lg sm:text-xl text-gray-600">
              {scientificName}
            </span>
          </div>
          <div className="text-lg sm:text-xl space-y-3">
            <div>Added at {addDate}</div>
            <div>Plant Type: {plantCategory}</div>
            <div>Watering Frequency: {wateringFrequency}</div>
            <div className="text-xl sm:text-2xl mt-5">
              Care level: {careLevel}
            </div>
          </div>
          <div className="text-lg sm:text-2xl font-semibold mt-6 leading-relaxed">
            {description}
          </div>
        </div>
      </div>

      {/* Checkout Button */}
      <div className="flex justify-center items-center py-10">
        <button
          onClick={() => handelCheckOut(_id)}
          className="btn btn-primary w-full sm:w-auto">
          Check Out for maintenance
        </button>
      </div>
    </div>
  );
};

export default PlantDetails;
