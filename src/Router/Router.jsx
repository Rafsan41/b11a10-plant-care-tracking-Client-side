import { createBrowserRouter } from "react-router";
import Layout from "../LayOut/Layout";
import Home from "../Pages/Home/Home";
import About from "../Pages/About/About";
import AllPlants from "../Pages/All Plants/AllPlants";
import MyPlants from "../Pages/My Plants/MyPlants";
import AddPlants from "../Pages/AddPlants/AddPlants";
import LogIn from "../Pages/Auth/LogIn/LogIn";
import Registation from "../Pages/Auth/Registation/Registation";
import PlantDetails from "../Componants/PlantDetails/PlantDetails";
import Blog from "../Pages/Blog/Blog";
import UpdatePlants from "../Pages/UpdatePlants/UpdatePlants";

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
        path: "/blog",
        Component: Blog,
      },
      {
        path: "/allplants",
        loader: () => fetch("http://localhost:5000/plants"),
        Component: AllPlants,
      },
      {
        path: "/myplants",
        loader: () => fetch(`http://localhost:5000/plants`),
        Component: MyPlants,
      },
      {
        path: "/plantDetails/:_id",
        loader: () => fetch(`http://localhost:5000/plants`),
        Component: PlantDetails,
      },
      {
        path: "/addplants",
        Component: AddPlants,
      },
      {
        path: "updatePlantDetails/:id",
        loader: ({ params }) =>
          fetch(`http://localhost:5000/plants/${params.id}`),
        Component: UpdatePlants,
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
