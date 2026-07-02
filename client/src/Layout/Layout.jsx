import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "./../Components/Navbar/Navbar";
import Footer from "./../Components/Footer/Footer";
import Alert from "./../Components/Alert/Alert";

const Layout = () => {
  return (
    <>
      <Navbar />
      <Alert />
      <Outlet />
      <Footer />
    </>
  );
};

export default Layout;
