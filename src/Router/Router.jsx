import { createBrowserRouter } from "react-router";
import MainLayout from "../Layouts/MainLayout";
import Home from "../Pages/Home/Home";
import Login from "../Pages/Login/Login";
import SignUp from "../Pages/SignUp/SignUp";
import ErrorPage from "../Pages/ErrorPage";

export const router= createBrowserRouter([
{    
    path:'/',
    errorElement:<ErrorPage/>,
    Component:MainLayout,
    children:[
       {
        index:true,
        Component:Home
       }
    ]
    },
    {path:'login', Component:Login },
    {path:'signup', Component:SignUp }
])