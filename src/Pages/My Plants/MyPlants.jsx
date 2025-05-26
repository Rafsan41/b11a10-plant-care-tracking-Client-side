import React from "react";

const MyPlants = () => {
  return (
    <div>
      <div>
        <div className="mx-20">
          <ul className="list bg-base-100 rounded-box shadow-md">
            <li className="p-4 pb-2 text-xs opacity-60 tracking-wide">
              Most played songs this week
            </li>

            <li className="list-row">
              <div className="text-4xl font-thin opacity-30 tabular-nums">
                01
              </div>
              <div className="flex justify-start items-center gap-5">
                <div>
                  <img
                    className="size-30 rounded-box"
                    src="https://img.daisyui.com/images/profile/demo/1@94.webp"
                  />
                </div>
                <div className="list-col-grow ">
                  <div className="text-3xl">Monstera deliciosa</div>
                  <div className="text-lg uppercase font-semibold opacity-60">
                    Added At: 12-03-2025
                  </div>
                </div>
              </div>
              <button className="btn btn-success">Check Maintainence</button>
            </li>

            <li className="list-row">
              <div className="text-4xl font-thin opacity-30 tabular-nums">
                02
              </div>
              <div>
                <img
                  className="size-10 rounded-box"
                  src="https://img.daisyui.com/images/profile/demo/4@94.webp"
                />
              </div>
              <div className="list-col-grow">
                <div>Ellie Beilish</div>
                <div className="text-xs uppercase font-semibold opacity-60">
                  Bears of a fever
                </div>
              </div>
              <button className="btn btn-square btn-ghost">
                <svg
                  className="size-[1.2em]"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                >
                  <g
                    strokeLinejoin="round"
                    strokeLinecap="round"
                    strokeWidth="2"
                    fill="none"
                    stroke="currentColor"
                  >
                    <path d="M6 3L20 12 6 21 6 3z"></path>
                  </g>
                </svg>
              </button>
            </li>

            <li className="list-row">
              <div className="text-4xl font-thin opacity-30 tabular-nums">
                03
              </div>
              <div>
                <img
                  className="size-10 rounded-box"
                  src="https://img.daisyui.com/images/profile/demo/3@94.webp"
                />
              </div>
              <div className="list-col-grow">
                <div>Sabrino Gardener</div>
                <div className="text-xs uppercase font-semibold opacity-60">
                  Cappuccino
                </div>
              </div>
              <button className="btn btn-square btn-ghost">
                <svg
                  className="size-[1.2em]"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                >
                  <g
                    strokeLinejoin="round"
                    strokeLinecap="round"
                    strokeWidth="2"
                    fill="none"
                    stroke="currentColor"
                  >
                    <path d="M6 3L20 12 6 21 6 3z"></path>
                  </g>
                </svg>
              </button>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default MyPlants;
