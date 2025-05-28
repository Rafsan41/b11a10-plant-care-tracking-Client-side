import React from "react";
import { useEffect } from "react";
import { useState } from "react";
import { useLoaderData, useNavigate, useParams } from "react-router";
import { addToStoredDB, getmyplantList } from "../../Utility/LocalStorage";
import { toast } from "react-toastify";
import { Bounce } from "react-toastify";

const PlantDetails = () => {
  const { _id } = useParams(); //
  const [plant, setplant] = useState([{}]);
  const plantData = useLoaderData();
  const navigate = useNavigate();

  useEffect(() => {
    const singlePlants = plantData.find(
      (singlePlant) => singlePlant.id === _id
    );
    console.log(singlePlants, "singleplant");
    setplant(singlePlants);
  }, [_id, plantData]);

  const { plantName, plantCategory } = plant;

  const handelCheckOut = (_id) => {
    const myPlantList = getmyplantList();
    if (myPlantList.includes(_id)) {
      toast.error("Your Checkout Already Placed!!", {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "light",
        transition: Bounce,
      });
      return;
    }
    addToStoredDB(_id);
    navigate(`/myplants`);
  };

  return (
    <div>
      plantDetails <br /> <br /> {plantName} <br /> <br /> {plantCategory}{" "}
      <br /> <br />
      <button onClick={() => handelCheckOut(_id)} className="btn btn-primary">
        {" "}
        Check Out for maintainence
      </button>
    </div>
  );
};

export default PlantDetails;
