import React from "react";
import { createBrowserRouter } from "react-router";
import Home from "../Pages/Home";
import MainLayout from "../Layout/MainLayout";
import Login from "../Pages/Login";
import Register from "../Pages/Register";
import AddPlant from "../Pages/AddPlant";
import MyPlants from "../Pages/MyPlants";
import UpdatePlant from "../Pages/UpdatePlant";
import ErrorPage from "../Pages/ErrorPage";
import Profile from "../Pages/Profile";
import AllPlants from "../Pages/AllPlants";
import DetailsPlant from "../Pages/DetailsPlant";
import Loader from "../components/Loader";
import PrivateRoutes from "./PrivateRoutes";
import ResetPassword from "../Pages/ResetPassword";


const Router = createBrowserRouter([
    {
        path: "/",
        Component: MainLayout,
        children: [
            {
                index: true,
                Component: Home,
                loader: () => fetch('https://plant-care-tracker-server-navy.vercel.app/plants'),
                hydrateFallbackElement: <Loader />
            },
            {
                path: "/login",
                Component: Login,
            },
            {
                path: "/reset-Password",
                Component: ResetPassword
            },
            {
                path: "/register",
                Component: Register,
            },
            {
                path: "/add-Plant",
                element: <PrivateRoutes><AddPlant></AddPlant></PrivateRoutes>,
            },
            {
                path: "my-Plants",
                element: <PrivateRoutes><MyPlants></MyPlants></PrivateRoutes>,
            },
            {
                path: '/all-Plants',
                Component: AllPlants,
                loader: () => fetch('https://plant-care-tracker-server-navy.vercel.app/plants'),
                hydrateFallbackElement: <Loader />
            },
            {
                path: "/update-Plant/:id",
                loader: ({ params }) => fetch(`https://plant-care-tracker-server-navy.vercel.app/plants/${params.id}`),
                hydrateFallbackElement: <Loader />,
                element: <PrivateRoutes><UpdatePlant></UpdatePlant></PrivateRoutes>
            },
            {
                path: '/plant-Details/:id',
                loader: ({ params }) => fetch(`https://plant-care-tracker-server-navy.vercel.app/plants/${params.id}`),
                hydrateFallbackElement: <Loader />,
                element: <PrivateRoutes><DetailsPlant></DetailsPlant></PrivateRoutes>
            },
            {
                path: "/*",
                Component: ErrorPage,
            }
        ],
    },
]);

export default Router;
