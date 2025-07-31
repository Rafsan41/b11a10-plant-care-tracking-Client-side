import React, { useContext } from "react";
import { IoMdAddCircle } from "react-icons/io";
import { NavLink, useNavigate } from "react-router";
import { IoIosLogIn } from "react-icons/io";
import { IoIosLogOut } from "react-icons/io";
import { GiMonsteraLeaf } from "react-icons/gi";
import { FaUserCircle } from "react-icons/fa";
import { RiLoginCircleLine } from "react-icons/ri";
import Swal from "sweetalert2";
import { AuthContext } from "../../Contex/AuthProvider";
import { WiDaySunny } from "react-icons/wi";
import { MdOutlineDarkMode } from "react-icons/md";

const NavBar = ({ theme, setTheme }) => {
  const { user, logOut } = useContext(AuthContext);
  const navigate = useNavigate();

  const links = (
    <>
      <NavLink
        to="/"
        className={({ isActive }) =>
          `hover:text-orange-600 ${
            isActive ? "text-green-600 font-bold" : "text-black"
          }`
        }
      >
        Home
      </NavLink>
      <NavLink
        to="/blog"
        className={({ isActive }) =>
          `hover:text-orange-600 ${
            isActive ? "text-green-600 font-bold" : "text-black"
          }`
        }
      >
        Blog
      </NavLink>
      <NavLink
        to="/about"
        className={({ isActive }) =>
          `hover:text-orange-600 ${
            isActive ? "text-green-600 font-bold" : "text-black"
          }`
        }
      >
        About
      </NavLink>
      {user ? (
        <NavLink
          to="/allplants"
          className={({ isActive }) =>
            `hover:text-orange-600 ${
              isActive ? "text-green-600 font-bold" : "text-black"
            }`
          }
        >
          All Plant
        </NavLink>
      ) : null}
      {user ? (
        <NavLink
          to="/myplants"
          className={({ isActive }) =>
            `hover:text-orange-600 ${
              isActive ? "text-green-600 font-bold" : "text-black"
            }`
          }
        >
          My Plants
        </NavLink>
      ) : null}
    </>
  );

  const handleLogOut = () => {
    logOut()
      .then(() => {
        Swal.fire({
          position: "top-end",
          icon: "success",
          title: "You have been Log Out Successfully ",
          showConfirmButton: false,
          timer: 2000,
        });
        navigate("/");
      })
      .catch((error) => {
        console.error(error.message);
      });
  };

  return (
    <div>
      <div>
        <div className="navbar bg-transparent shadow-sm px-10">
          <div className="navbar-start w-[150px]">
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
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 6h16M4 12h8m-8 6h16"
                  />
                </svg>
              </div>
              <ul
                tabIndex={0}
                className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 shadow text-2xl text-center p-10 gap-3"
              >
                {links}
              </ul>
            </div>
            <div className="text-2xl font-bold flex justify-center items-center gap-2">
              <div>
                <GiMonsteraLeaf size="30" color="green" />
              </div>
              <div>LeafGo</div>
            </div>
          </div>
          <div className="navbar-center hidden lg:flex">
            <ul className="menu menu-horizontal gap-10 pl-20 text-xl font-semibold">
              {links}
            </ul>
          </div>
          <div className="navbar-end flex justify-end items-center w-full">
            <div className="flex items-center gap-2">
              <div className="px-5 hidden lg:block font-semibold text-xl">
                <div>{user ? user?.email : <p>Guest</p>}</div>
              </div>
              <div
                className="rounded-full w-10 h-10 flex justify-end items-center tooltip tooltip-bottom"
                data-tip={user?.displayName}
              >
                {user ? (
                  <NavLink to="/userProfile">
                    <img
                      className="rounded-full border w-10 h-10"
                      src={user?.photoURL}
                      alt=""
                    />
                  </NavLink>
                ) : (
                  <FaUserCircle size={40} />
                )}
              </div>
              {user ? (
                <button className="btn bg-green-600 text-white">
                  <IoMdAddCircle size="20" className="text-white" />
                  <NavLink
                    className="text-white text-xl font-semibold"
                    to="/addplants"
                  >
                    <div className="lg:block hidden">Add a Plant</div>
                  </NavLink>
                </button>
              ) : null}
              <button
                onClick={() => setTheme(!theme)}
                className="btn btn-ghost"
              >
                {theme ? (
                  <MdOutlineDarkMode size="25" />
                ) : (
                  <WiDaySunny size="25" />
                )}
              </button>
              {user ? (
                <button onClick={handleLogOut} className="btn btn-accent">
                  <IoIosLogOut size="20" />
                  <span className="lg:block hidden">Sign Out</span>
                </button>
              ) : (
                <div className="flex items-center gap-2">
                  <button className="btn btn-accent flex items-center gap-1">
                    <IoIosLogIn size="20" />
                    <NavLink to="/logIn" className="lg:block hidden">
                      Log In
                    </NavLink>
                  </button>
                  <button className="btn btn-info flex items-center gap-1">
                    <RiLoginCircleLine size="20" />
                    <NavLink to="/registation" className="lg:block hidden">
                      Register
                    </NavLink>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NavBar;
