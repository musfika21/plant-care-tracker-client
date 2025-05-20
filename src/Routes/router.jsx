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

const Router = createBrowserRouter([
    {
        path: "/",
        Component: MainLayout,
        children: [
            {
                index: true,
                Component: Home,
            },
            {
                path: "/login",
                Component: Login,
            },
            {
                path: "/register",
                Component: Register,
            },
            {
                path: "/add-Plant",
                Component: AddPlant,
            },
            {
                path: "my-Plants",
                Component: MyPlants,
            },
            {
                path: '/all-Plants',
                Component: AllPlants
            },
            {
                path: "/update-Plant",
                Component: UpdatePlant,
            },
            {
                path: "/*",
                Component: ErrorPage,
            },
            {
                path: '/my-Profile',
                Component: Profile
            }
        ],
    },
]);

export default Router;
