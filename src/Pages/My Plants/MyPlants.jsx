import React from "react";
import { useState } from "react";
import { useEffect } from "react";
import { useLoaderData } from "react-router";
import { Bounce, toast } from "react-toastify";
import { getmyplantList, handelCancelfromDB } from "../../Utility/LocalStorage";
import MyPlantCard from "../../Componants/MyPlantCard/MyPlantCard";

const MyPlants = () => {
  const [onePlant, setonePlant] = useState([{}]);
  const plantsData = useLoaderData();

  useEffect(() => {
    const listedPlantData = getmyplantList();
    const myPlantlist = plantsData.filter((plant) =>
      listedPlantData.includes(plant.id)
    );
    setonePlant(myPlantlist);
  }, [plantsData]);

  const handelPlantDelete = (_id) => {
    const plantUpdateList = onePlant.filter((plant) => plant.id !== _id);
    setonePlant(plantUpdateList);
    handelCancelfromDB(_id);
    toast.error("Your plant delete Already!!!", {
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
  };
  return (
    <div>
      <div>
        {onePlant.map((listedOnePlantDetail) => (
          <MyPlantCard
            key={listedOnePlantDetail._id}
            handelPlantDelete={handelPlantDelete}
            listedOnePlantDetail={listedOnePlantDetail}
          />
        ))}
      </div>
    </div>
  );
};

export default MyPlants;


