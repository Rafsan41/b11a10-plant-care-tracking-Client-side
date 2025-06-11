import React from "react";
import { IoMdAddCircle } from "react-icons/io";
import { NavLink } from "react-router";
import { IoIosLogIn } from "react-icons/io";
import { IoIosLogOut } from "react-icons/io";
import { GiMonsteraLeaf } from "react-icons/gi";
const NavBar = () => {
  const links = (
    <>
      <NavLink to="/">Home</NavLink>
      <NavLink to="/blog">Blog </NavLink>
      <NavLink to="/allplants">All Plant</NavLink>
      <NavLink to="/myplants">My Plants</NavLink>
      <NavLink to="/about">About</NavLink>
    </>
  );

  return (
    <div>
      <div>
        <div className="navbar bg-transparent shadow-sm px-10">
          <div className="navbar-start">
            <div className="dropdown">
              <div
                tabIndex={0}
                role="button"
                className="btn btn-ghost lg:hidden"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  {" "}
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 6h16M4 12h8m-8 6h16"
                  />{" "}
                </svg>
              </div>
              <ul
                tabIndex={0}
                className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52  shadow text-2xl text-center p-10 gap-10"
              >
                {links}
              </ul>
            </div>
            <div className="text-2xl font-bold flex justify-center items-center gap-2">
              <div>
                {" "}
                <GiMonsteraLeaf size="30" />
              </div>
              <div> LeafGo</div>
            </div>
          </div>
          <div className="navbar-center hidden lg:flex">
            <ul className="menu menu-horizontal gap-20 text-xl font-semibold">
              {links}
            </ul>
          </div>
          <div className="lg:navbar-end flex justify-between lg:mr-[3%] ml-[5%] gap-2">
            <div className="">
              <button className="btn bg-green-600 text-white">
                <IoMdAddCircle size="20" className="text-white" />
                <NavLink
                  className="text-white text-xl font-semibold"
                  to="/addplants"
                >
                  {" "}
                  <div className="lg:block hidden">Add a Plant</div>
                </NavLink>
              </button>
            </div>

            <div className="lg:mx-[2%] ">
              <button className="btn text-xl ">
                <IoIosLogOut size="20" />
                <IoIosLogIn size="20" />
                <NavLink to="/logIn">
                  <div className="lg:block hidden">Log In</div>
                </NavLink>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NavBar;
