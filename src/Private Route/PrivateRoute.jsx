import React, { Children, useContext } from "react";
import { Navigate } from "react-router-dom";
import AuthContext from "../Context/AuthContext";

const PrivateRoute = ({ children }) => {
  const { user } = useContext(AuthContext);

  if (user && user?.email) {
    return children;
  }
  return (
    <div className="bg-black text-5xl text-center font-bold text-white min-h-80 pt-10">
      Log In First{" "}
    </div>
  );
};

export default PrivateRoute;
