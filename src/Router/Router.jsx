import { createBrowserRouter } from "react-router";
import MainLayout from "../Layouts/MainLayout";
import Home from "../Pages/Home/Home";
import Login from "../Pages/Login/Login";
import SignUp from "../Pages/SignUp/SignUp";
import ErrorPage from "../Pages/ErrorPage";
import MakeAnnouncement from "../Pages/Make Announcements/Announcement";
import Announcements from "../Pages/All Announcements/Announcements";

export const router= createBrowserRouter([
{    
    path:'/',
    Component:MainLayout,
    errorElement:<ErrorPage/>,
    children:[
       {
        path:'/',
        Component:Home
       },
       {
        path:'Announcements',
        Component:Announcements
       }
 
    ]
    },
    {path:'login', Component:Login },
    {path:'signup', Component:SignUp }
])