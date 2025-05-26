import { createBrowserRouter } from "react-router";
import Layout from "../LayOut/Layout";
import Home from "../Pages/Home/Home";
import About from "../Pages/About/About";
import AllPlants from "../Pages/All Plants/AllPlants";
import MyPlants from "../Pages/My Plants/MyPlants";
import AddPlants from "../Pages/AddPlants/AddPlants";
import LogIn from "../Pages/Auth/LogIn/LogIn";
import Registation from "../Pages/Auth/Registation/Registation";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      {
        index: true,
        Component: Home,
      },
      {
        path: "/allplants",
        Component: AllPlants,
      },
      {
        path: "/myplants",
        Component: MyPlants,
      },
      {
        path: "/addplants",
        Component: AddPlants,
      },
      {
        path: "/logIn",
        Component: LogIn,
      },
      {
        path: "/registation",
        Component: Registation,
      },
      {
        path: "/about",
        Component: About,
      },
    ],
  },
]);
