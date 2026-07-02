import React, { useContext } from "react";
import { Navigate } from "react-router-dom";
import AuthContext from "../../Contexts/AuthContext/AuthContext";

const ProtectedRoutes = ({ role, children }) => {
  const { isLoggedIn, user } = useContext(AuthContext);

  if (!isLoggedIn) {
    return <Navigate to="/login" replace />;
  }

  if (user && role && role !== user.role) {
    return <Navigate to="/unauthorized" replace />;
  }

  return children;
};

export default ProtectedRoutes;
