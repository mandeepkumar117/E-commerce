import React from "react";
import Header from "./component/Header";
import { Outlet } from "react-router-dom";
import TopMenu from "./component/TopMenu";

const Layout = () => {
  return (
    <>
      <div style={{ position: "fixed", top: "0", zIndex: "50", width: "100%" }}>
        <Header />
        <TopMenu/>
      </div>
      <Outlet />
    </>
  );
};

export default Layout;
