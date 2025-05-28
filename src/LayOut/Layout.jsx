import React, { useState } from "react";
import { Outlet } from "react-router";
import NavBar from "./../Componants/NavBar/NavBar";
import Footer from "../Componants/Footer/Footer";
import { WiDaySunny } from "react-icons/wi";
import { MdOutlineDarkMode } from "react-icons/md";

const Layout = () => {
  const [theme, settheme] = useState(true);
  return (
    <div data-theme={theme ? "light" : "dark"}>
      <div>
        <div>
          <a
            onClick={() => {
              settheme(!theme);
            }}
            className="btn btn-ghost flex justify-end absolute top-3 lg:left-[95%] left-[90%]"
          >
            {theme ? <MdOutlineDarkMode size="25" /> : <WiDaySunny size="25" />}
          </a>
          <NavBar />
        </div>
        <div>
          <Outlet />
        </div>
        <div>
          <Footer></Footer>
        </div>
      </div>
    </div>
  );
};

export default Layout;
