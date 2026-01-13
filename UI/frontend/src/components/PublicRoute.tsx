import React from "react";
import { Navigate, Outlet } from "react-router-dom";

const PublicRoute: React.FC = () => {
  const token = localStorage.getItem("accessToken"); 
  return token ? <Navigate to="/home" replace /> : <Outlet />;
};

export default PublicRoute;
