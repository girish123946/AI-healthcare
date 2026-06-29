import { Outlet } from "react-router-dom";

import Sidebar from "../components/Sidebar/Sidebar";
import ProgressCard from "../components/ProgressCard/ProgressCard";

import "./MainLayout.scss";

function MainLayout() {
  return (
    <div className="main-layout">
      <div className="sidebar-section">
        <Sidebar />

        <div className="progress-wrapper">
          <ProgressCard />
        </div>
      </div>

      <div className="content-section">
        <Outlet />
      </div>
    </div>
  );
}

export default MainLayout;