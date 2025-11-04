import React, { useEffect, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Sidebar from "../Sidebar";
import Header from "../header";

const MainLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const closeSidebar = () => {
    setSidebarOpen(false);
  };


  return (
    <div className="flex h-full">
      <Sidebar isOpen={sidebarOpen} onClose={closeSidebar} />
      <div className="flex-1 overflow-auto">
        <div className="sticky top-0 z-20">
          <Header onToggleSidebar={toggleSidebar} isSidebarOpen={sidebarOpen} />
        </div>
        <main className="bg-background">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default MainLayout;
