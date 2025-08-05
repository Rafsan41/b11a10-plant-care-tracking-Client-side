import React from "react";
import CountUp from "react-countup";

const Community = () => {
  const stats = [
    { label: "Active users", value: 500, duration: 8 },
    { label: "Total reach", value: 1800, duration: 9, delay: 5 },
    { label: "Total provided services", value: 1200, duration: 5, delay: 3 },
    { label: "Community reach/service", value: 800, duration: 8, delay: 4 },
  ];

  return (
    <div className="my-10 px-4 md:px-8">
      <div className="flex flex-col md:flex-row flex-wrap justify-center items-center gap-6">
        {stats.map((stat, i) => (
          <div
            key={i}
            className="bg-green-gray text-center font-bold px-6 py-4 md:px-8 md:py-6 text-xl md:text-2xl lg:text-3xl shadow-sm w-full sm:w-[250px]">
            <span className="text-base md:text-lg font-light">
              {stat.label}
            </span>
            <br />
            <CountUp
              duration={stat.duration}
              delay={stat.delay || 0}
              end={stat.value}
            />
            +
          </div>
        ))}
      </div>
    </div>
  );
};

export default Community;
