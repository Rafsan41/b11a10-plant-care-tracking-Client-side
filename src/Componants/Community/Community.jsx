import React from "react";
import CountUp from "react-countup";

const Community = () => {
  return (
    <div>
      <div className=" my-10">
        <div className=" flex justify-evenly items-center">
          <div className="bg-green-gray text-center font-bold px-16 py-4 text-3xl shadow-sm">
            <span className="text-lg font-light">Active user </span>
            <br />
            <CountUp duration={8} end={500} />+
          </div>
          <div className="bg-green-gray text-center font-bold px-6 py-5 text-3xl shadow-sm">
            {" "}
            <span className="text-lg font-light">total reach </span>
            <br /> <CountUp duration={9} delay={5} end={1800} />+
          </div>
          <div className="bg-green-gray text-center font-bold px-6 py-5 text-3xl shadow-sm">
            {" "}
            <span className="text-lg font-light">total provide service </span>
            <br /> <CountUp duration={5} delay={3} end={1200} />+
          </div>
          <div className="bg-green-gray text-center font-bold px-6 py-5 text-3xl shadow-sm">
            <span className="text-lg font-light">community reachservice </span>
            <br /> <CountUp duration={8} delay={4} end={800} />+
          </div>
        </div>
      </div>
    </div>
  );
};

export default Community;
