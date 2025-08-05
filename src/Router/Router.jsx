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
import UserProfileInfo from "./../Componants/userProfile/UserProfileInfo";
import UpdateUserProfileInfo from "../Componants/userProfile/UpdateUserProfileInfo";
import PrivateRoutes from "./PrivateRouter";
import Loading from "../Componants/Loading/Loading";
import NotFound from "../Componants/NotFound/NotFound";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    hydrateFallbackElement: <Loading></Loading>,
    errorElement: <NotFound></NotFound>,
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
        loader: () =>
          fetch("https://plant-care-tracking-server.vercel.app/plants"),
        Component: AllPlants,
      },
      {
        path: "/myplants",
        loader: () =>
          fetch(`https://plant-care-tracking-server.vercel.app/plants`),
        element: (
          <PrivateRoutes>
            <MyPlants></MyPlants>
          </PrivateRoutes>
        ),
      },
      {
        path: "/plantDetails/:_id",
        loader: () =>
          fetch(`https://plant-care-tracking-server.vercel.app/plants`),
        element: (
          <PrivateRoutes>
            <PlantDetails></PlantDetails>
          </PrivateRoutes>
        ),
      },
      {
        path: "/addplants",
        element: (
          <PrivateRoutes>
            <AddPlants></AddPlants>
          </PrivateRoutes>
        ),
      },
      {
        path: "updatePlantDetails/:id",
        loader: ({ params }) =>
          fetch(
            `https://plant-care-tracking-server.vercel.app/plants/${params.id}`
          ),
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
        path: "/userProfile",
        loader: () => {
          const id = localStorage.getItem("loggedUserId");
          return fetch(
            `https://plant-care-tracking-server.vercel.app/users/${id}`
          );
        },
        Component: UserProfileInfo,
      },
      {
        path: "/users/:id",
        loader: ({ params }) =>
          fetch(
            `https://plant-care-tracking-server.vercel.app/users/${params.id}`
          ),
        Component: UpdateUserProfileInfo,
      },
      {
        path: "/about",
        Component: About,
      },
    ],
  },
]);
