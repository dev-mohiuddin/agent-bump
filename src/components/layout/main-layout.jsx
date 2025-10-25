import React from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "./sidebar";
import Header from "./header";

function MainLayout() {
  return (
    <div className="w-full h-screen flex overflow-hidden">
      <Sidebar />
      <div className="flex-1 bg-color4 dark:bg-black h-screen overflow-auto">
        <Header />
        <div className="h-[calc(100vh-56px)] w-full overflow-auto">
          <Outlet />
        </div>
      </div>
    </div>
  );
}

export default MainLayout;
