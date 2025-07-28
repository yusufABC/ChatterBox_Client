// DashboardRedirect.js
import { Navigate } from "react-router";
import UseAuth from "../../../Hooks/UseAuth";
import useRole from "../../../Hooks/useRole";
import LoadingSpinner from "../../../Shared/LoadingSpinner";

const DashboardRedirect = () => {
const [role,isRoleLoading]=useRole()

  if(isRoleLoading) return <LoadingSpinner/>
  if (role === "admin") {
    return <Navigate to="/dashboard/AdminProfile" replace />;
  }
  return <Navigate to="/dashboard/MyProfile" replace />;
};

export default DashboardRedirect;
