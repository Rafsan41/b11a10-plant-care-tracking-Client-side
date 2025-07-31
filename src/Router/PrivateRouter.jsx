import React, { useContext } from "react";
import { Navigate, useLocation } from "react-router";
import AuthProvider, { AuthContext } from "../Contex/AuthProvider";
import Loading from "../Componants/Loading/Loading";

const PrivateRoutes = ({ children }) => {
  const { user, loading } = useContext(AuthContext);
  const location = useLocation();

  if (loading) {
    return <Loading></Loading>;
  }

  if (user && (user.email || user.providerData[0].email)) {
    return children;
  }

  return <Navigate state={location.pathname} to="/logIn"></Navigate>;
};

export default PrivateRoutes;
