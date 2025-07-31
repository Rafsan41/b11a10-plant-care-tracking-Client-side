import React from "react";
import { useLoaderData, NavLink } from "react-router";

const AllPlants = () => {
  const plants = useLoaderData();
  console.log(plants);

  const plantList = Array.isArray(plants) ? plants : [];

  return (
    <div className="my-10 container mx-auto">
      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-green-600 text-white">
            <th className="p-4 text-left">Photo</th>
            <th className="p-4 text-left">Plant Name</th>
            <th className="p-4 text-left">Category</th>
            <th className="p-4 text-left">Watering Frequency</th>
            <th className="p-4 text-left">Actions</th>
          </tr>
        </thead>
        <tbody>
          {plantList.length > 0 ? (
            plantList.map((plant) => (
              <tr key={plant._id} className="border-b">
                <td className="p-4">
                  <img
                    src={
                      plant.plantPhotoUrl || "https://via.placeholder.com/50"
                    }
                    alt={plant.plantName || "Plant"}
                    className="w-12 h-12 object-cover rounded-3xl"
                  />
                </td>
                <td className="p-4">{plant.plantName || "N/A"}</td>
                <td className="p-4">{plant.plantCategory || "N/A"}</td>
                <td className="p-4">{plant.wateringFrequency || "N/A"}</td>
                <td className="p-4">
                  <NavLink
                    to={`/plantDetails/${plant._id}`}
                    className="btn bg-yellow-600 text-white border-0"
                  >
                    More Details
                  </NavLink>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5" className="p-4 text-center">
                No plants available.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default AllPlants;
