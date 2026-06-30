import {
  PersonOutline,
  BadgeOutlined,
  MedicalServicesOutlined,
  ShieldOutlined,
  FolderOutlined,
  CheckCircleOutline,
} from "@mui/icons-material";

import { NavLink } from "react-router-dom";

import "./Sidebar.scss";

const menuItems = [
  {
    title: "Personal Information",
    icon: <PersonOutline />,
    path: "/",
  },
  {
    title: "Additional Information",
    icon: <BadgeOutlined />,
    path: "/additional-information",
  },
  {
    title: "Medical History",
    icon: <MedicalServicesOutlined />,
    path: "/medical-history",
  },
  {
    title: "Insurance Information",
    icon: <ShieldOutlined />,
    path: "/insurance-information",
  },
  {
    title: "Health Records",
    icon: <FolderOutlined />,
    path: "/health-records",
  },
  {
    title: "Review & Complete",
    icon: <CheckCircleOutline />,
    path: "/review-complete",
  },
];

function Sidebar() {
  return (
    <div className="sidebar">

      <div className="sidebar__logo">
        <div className="sidebar__logo-icon">+</div>

        <div>
          <h2>MediConnect</h2>
          <p>Healthcare Portal</p>
        </div>
      </div>

      <div className="sidebar__menu">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              isActive ? "menu-item active" : "menu-item"
            }
          >
            <span>{item.icon}</span>

            <span>{item.title}</span>
          </NavLink>
        ))}
      </div>

      <div className="sidebar__support">
        <h4>Need Help?</h4>

        <p>
          Contact our support team if you need any assistance
          while completing your profile.
        </p>

        <button>Contact Support</button>
      </div>

    </div>
  );
}

export default Sidebar;