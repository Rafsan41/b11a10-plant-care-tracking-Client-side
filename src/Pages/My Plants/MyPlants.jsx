import React from "react";
import { useState } from "react";
import { useEffect } from "react";
import { useLoaderData } from "react-router";

import { getmyplantList, handelCancelfromDB } from "../../Utility/LocalStorage";
import MyPlantCard from "../../Componants/MyPlantCard/MyPlantCard";
import Swal from "sweetalert2";

const MyPlants = () => {
  const [onePlant, setonePlant] = useState([]);
  const plantsData = useLoaderData();

  useEffect(() => {
    const listedPlantData = getmyplantList();
    const myPlantlist = plantsData.filter((plant) =>
      listedPlantData.includes(plant._id)
    );
    setonePlant(myPlantlist);
  }, [plantsData]);

  const handelPlantDelete = (_id) => {
    console.log(_id);
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      console.log(result.isConfirmed);
      if (result.isConfirmed) {
        fetch(`https://plant-care-tracking-server.vercel.app/myplants/${_id}`, {
          method: "DELETE",
        })
          .then((res) => res.json())
          .then((data) => {
            console.log("after delete", data);
            if (data.deletedCount) {
              const plantUpdateList = onePlant.filter(
                (plant) => plant._id !== _id
              );
              setonePlant(plantUpdateList);
              handelCancelfromDB(_id);
            }
            Swal.fire({
              title: "Deleted!",
              text: "Your file has been deleted.",
              icon: "success",
            });
            //  remove the plant from state

            const remainingPlants = onePlant.filter(
              (mysplant) => mysplant._id !== _id
            );
            setonePlant(remainingPlants);
          });
      }
    });
  };
  return (
    <div className="  container mx-auto">
      <div className=" grid lg:grid-cols-2  grid-cols-1 container mx-auto lg:mx-auto py-20">
        {onePlant.map((MySingleplant) => (
          <MyPlantCard
            key={MySingleplant.id}
            handelPlantDelete={handelPlantDelete}
            MySingleplant={MySingleplant}
          />
        ))}
      </div>
    </div>
  );
};

export default MyPlants;
