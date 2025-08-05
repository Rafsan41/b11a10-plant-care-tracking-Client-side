import React from "react";
import Hero from "../../Componants/Hero/Hero";
import PopularPlants from "../../Componants/PopularPlants/PopularPlants";
import BasicCare from "../../Componants/BasicCare/BasicCare";
import Community from "../../Componants/Community/Community";
import { NavLink } from "react-router";

const Home = () => {
  return (
    <div className="flex flex-col gap-10">
      {/* Hero Section */}
      <Hero />

      {/* Popular Plants Section */}
      <PopularPlants />

      {/* Basic Care Section */}
      <div>
        <BasicCare />

        {/* Read More Button */}
        <div className="flex justify-center">
          <NavLink to="/blog">
            <button className="my-6 bg-green-400 px-6 py-3 rounded-md text-lg sm:text-xl font-semibold hover:bg-green-500 transition w-full sm:w-auto">
              Read More
            </button>
          </NavLink>
        </div>

        {/* Explore Plants Button */}
        <div className="w-full flex justify-center">
          <NavLink to="/allplants">
            <button className="btn btn-primary px-6 py-3 text-lg sm:text-xl rounded-md w-full sm:w-auto">
              Explore Plant Species & Benefits
            </button>
          </NavLink>
        </div>
      </div>

      {/* Community Section */}
      <Community />
    </div>
  );
};

export default Home;
