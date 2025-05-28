import React from "react";

const MyPlantCard = ({ handelPlantDelete, listedOnePlantDetail }) => {
  const { _id, plantName, addDate, heralthStatus } = listedOnePlantDetail;
  return (
    <div>
      <div className="mx-20">
        <a
          href="#"
          className="flex flex-col items-center  border border-gray-200 rounded-lg shadow-sm md:flex-row md:max-w-[500px]   "
        >
          <img
            className="object-cover w-full rounded-t-lg h-96 md:h-auto md:w-48 md:rounded-none md:rounded-s-lg"
            src="/docs/images/blog/image-4.jpg"
            alt=""
          />
          <div className="flex flex-col justify-between p-2 w-96 leading-normal">
            <h5 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 ">
              {plantName}
            </h5>
            <div className="mb-3 font-normal text-gray-700 dark:text-gray-400 lg:w-full  flex justify-between lg:justify-between">
              <div>
                <div>{addDate}</div>
                <div>{heralthStatus}</div>
              </div>
              <div>
                {" "}
                <div>update status</div>
                <div>
                  <button onClick={() => handelPlantDelete(_id)}>
                    delete plan
                  </button>
                  t
                </div>
              </div>
            </div>
          </div>
        </a>
      </div>
    </div>
  );
};

export default MyPlantCard;
