import React from "react";
import Hero from "../../Componants/Hero/Hero";
import PopularPlants from "../../Componants/PopularPlants/PopularPlants";
import BasicCare from "./../../Componants/BasicCare/BasicCare";
import Community from "./../../Componants/Community/Community";
import { NavLink } from "react-router";

const Home = () => {
  return (
    <div>
      <div>
        <div>
          <div>
            <Hero />
          </div>
          <div>
            <PopularPlants></PopularPlants>
          </div>
          <div>
            <BasicCare></BasicCare>
            <div className="flex justify-center">
              <button className="my-10 text-center bg-green-400 w-[10%] text-2xl font-semibold rounded- p-5">
                <NavLink to="/blog"> read more</NavLink>
              </button>
            </div>
            <div className=" w-full flex justify-center">
              <div className="lex justify-center btn btn-primary w-[500px] h-16 text-2xl">
                <NavLink to="/allplants">
                  {" "}
                  Explore Plants spicies and Benifits
                </NavLink>
              </div>
            </div>
          </div>
          <div>
            <Community></Community>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
