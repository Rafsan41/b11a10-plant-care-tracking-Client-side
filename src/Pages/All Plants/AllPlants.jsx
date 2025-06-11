import React from "react";
import PlantCrd from "../../Componants/PlantCard/PlantCrd";
import { useLoaderData } from "react-router";

const AllPlants = () => {
  const plants = useLoaderData();
  console.log(plants);

  const plantList = Array.isArray(plants) ? plants : [];
  return (
    <div className=" my-10 container  mx-auto">
      <div className=" grid grid-cols-3 gap-10 ">
        {plantList.length > 0 ? (
          plantList.map((plant) => <PlantCrd key={plant._id} plant={plant} />)
        ) : (
          <p>No plants available.</p> // Fallback UI
        )}
      </div>
    </div>
  );
};

export default AllPlants;
