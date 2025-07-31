import React, { useState } from "react";
import { Outlet } from "react-router";
import NavBar from "./../Componants/NavBar/NavBar";
import Footer from "../Componants/Footer/Footer";

const Layout = () => {
  const [theme, setTheme] = useState(true);

  return (
    <div
      data-theme={theme ? "light" : "dark"}
      className="min-h-screen flex flex-col"
    >
      <NavBar theme={theme} setTheme={setTheme} />
      <main className="flex-1">
        <Outlet />
      </main>
      <footer>
        <Footer />
      </footer>
    </div>
  );
};

export default Layout;
