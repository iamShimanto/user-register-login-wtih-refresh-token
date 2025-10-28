import React from "react";
import { Navigate, Outlet } from "react-router";
import Cookies from "js-cookie";

const Layout = () => {
  const savedUser = Cookies.get("token");

  if (!savedUser) {
    return <Navigate to={"/login"} />;
  }

  return (
    <>
      <Outlet />
    </>
  );
};

export default Layout;
