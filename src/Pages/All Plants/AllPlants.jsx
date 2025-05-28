import React from "react";
import PlantCrd from "../../Componants/PlantCard/PlantCrd";
import { useLoaderData } from "react-router";

const AllPlants = () => {
  const plants = useLoaderData();
  console.log(plants);
  return (
    <div>
      <div>
        {plants.map((plant) => (
          <PlantCrd key={plant._id} plant={plant} />
        ))}
      </div>
    </div>
  );
};

export default AllPlants;
