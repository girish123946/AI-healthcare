import { Outlet } from "react-router-dom";
import Sidebar from "../../components/Sidebar/Sidebar";
import ProgressCard from "../../components/ProgressCard/ProgressCard";

import "./MainLayout.scss";

function MainLayout() {
  return (
    <div className="layout">
      {/* Left Sidebar */}
      <aside className="layout__sidebar">
        <Sidebar />

        <div className="layout__progress">
          <ProgressCard />
        </div>
      </aside>

      {/* Right Content */}
      <main className="layout__content">
        <Outlet />
      </main>
    </div>
  );
}

export default MainLayout;