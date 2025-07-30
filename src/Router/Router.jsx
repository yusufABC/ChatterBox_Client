import { createBrowserRouter } from "react-router";
import MainLayout from "../Layouts/MainLayout";
import Home from "../Pages/Home/Home";
import Login from "../Pages/Login/Login";
import SignUp from "../Pages/SignUp/SignUp";
import ErrorPage from "../Pages/ErrorPage";
import Announcements from "../Pages/All Announcements/Announcements";
import AddPost from "../Pages/Add post/AddPost";
import PrivateRoutes from "../Routes/PrivateRoutes";
import MyProfile from "../Pages/My porofile/MyProfile";
import DashboardLayout from "../Layouts/DashboardLayout";
import Statistics from "../Pages/Dashboard/Common/Statistics";
import ManageUsers from "../Pages/Dashboard/Admin/ManageUsers";
import MakeAnnouncement from "../Pages/Dashboard/Admin/MakeAnnouncement";
import MyPost from "../Pages/MyPost/MyPost";
import CommentsPage from "../Pages/Comments page/CommentsPage";
import AdminReportsPage from "../Pages/Dashboard/Admin/AdminReportPage";
import AdminProfile from "../Pages/Dashboard/Admin/AdminProfile";
import DashboardRedirect from "../Pages/Dashboard/Common/DashboardRedirect";
import MemberShip from "../Pages/Membership/MemberShip";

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
       },

        {
           path:'MemberShip',

     element:<PrivateRoutes>
        <MemberShip/>
     </PrivateRoutes>
      
       },
                          {
        path:'MyProfile',

     element:<PrivateRoutes>
        <MyProfile></MyProfile>
     </PrivateRoutes>
      
       },

 
    ]
    },
    {path:'login', Component:Login },
    {path:'signup', Component:SignUp },

    {
        path:'/dashboard',
        element:<PrivateRoutes>
            <DashboardLayout/>
        </PrivateRoutes>,
        children:[
            {
        index: true,
        element: (
          <PrivateRoutes>
       <DashboardRedirect/>
          </PrivateRoutes>
        ),
            },
                   {
        path:'MyProfile',

     element:<PrivateRoutes>
        <MyProfile></MyProfile>
     </PrivateRoutes>
      
       },
        {
        path: 'manage-users',
        element: (
          <PrivateRoutes>
            <ManageUsers />
          </PrivateRoutes>
        ),
    },
        {
        path: 'makeAnnouncement',
        element: (
          <PrivateRoutes>
            <MakeAnnouncement/>
          </PrivateRoutes>
        ),
    },
         {
        path:'AddPost',
       element:(
        <PrivateRoutes>
          <AddPost/>
        </PrivateRoutes>
       )
       },
         {
        path:'MyPost',
       element:(
        <PrivateRoutes>
          <MyPost/>
        </PrivateRoutes>
       )
       },
         {
        path:'MyPost/CommentsPage/:postId',
       element:(
        <PrivateRoutes>
          <CommentsPage/>
        </PrivateRoutes>
       )
       },
         {
        path:'AdminReport',
       element:(
        <PrivateRoutes>
          <AdminReportsPage/>
        </PrivateRoutes>
       )
       },
         {
        path:'AdminProfile',
       element:(
        <PrivateRoutes>
          <AdminProfile/>
        </PrivateRoutes>
       )
       },
        ]
    }
])