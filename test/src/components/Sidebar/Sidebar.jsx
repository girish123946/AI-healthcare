import { NavLink } from "react-router-dom";

import {
  PersonOutline,
  BadgeOutlined,
  MedicalServicesOutlined,
  ShieldOutlined,
  FolderOutlined,
  CheckCircleOutline,
} from "@mui/icons-material";

import "./Sidebar.scss";

const menuItems = [
  {
    title: "Personal Information",
    path: "/",
    icon: <PersonOutline />,
  },
  {
    title: "Additional Information",
    path: "/additional-info",
    icon: <BadgeOutlined />,
  },
  {
    title: "Medical History",
    path: "/medical-history",
    icon: <MedicalServicesOutlined />,
  },
  {
    title: "Insurance Information",
    path: "/insurance-information",
    icon: <ShieldOutlined />,
  },
  {
    title: "Health Records",
    path: "/health-records",
    icon: <FolderOutlined />,
  },
  {
    title: "Review & Complete",
    path: "/review-complete",
    icon: <CheckCircleOutline />,
  },
];

function Sidebar() {
  return (
    <div className="sidebar">
      <div className="logo">
        MediConnect
      </div>

      <div className="menu">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              isActive
                ? "menu-item active"
                : "menu-item"
            }
          >
            {item.icon}
            <span>{item.title}</span>
          </NavLink>
        ))}
      </div>
    </div>
  );
}

export default Sidebar;