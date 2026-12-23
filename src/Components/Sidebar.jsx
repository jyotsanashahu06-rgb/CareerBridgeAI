import {
  Bell,
  BriefcaseBusiness,
  Building2,
  ClipboardCheck,
  FileText,
  LayoutDashboard,
  Moon,
  Settings,
  Sun,
  UserRound,
  LogOut,
  Sparkles,
} from "lucide-react";

import { NavLink, useNavigate } from "react-router-dom";
import { useApp } from "../Context/useApp";

const menuItems = [
  {
    label: "Dashboard",
    path: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    label: "Companies",
    path: "/companies",
    icon: Building2,
  },
  {
    label: "Aptitude Tests",
    path: "/aptitude",
    icon: ClipboardCheck,
  },
  {
    label: "Placement Drives",
    path: "/drives",
    icon: BriefcaseBusiness,
  },
  {
    label: "My Applications",
    path: "/applications",
    icon: FileText,
  },
  {
    label: "Notifications",
    path: "/notifications",
    icon: Bell,
  },
  {
    label: "Profile",
    path: "/profile",
    icon: UserRound,
  },
];

export default function Sidebar() {
  const { theme, toggleTheme, logout, unreadNotifications } = useApp();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-logo">
          <Sparkles size={18} />
        </div>

        <div>
          <h2>CareerBridge AI</h2>
          <span>Career Intelligence</span>
        </div>
      </div>

      <div className="menu-label">MAIN MENU</div>

      <nav className="sidebar-menu">
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/dashboard"}
              className={({ isActive }) =>
                `sidebar-link ${isActive ? "active" : ""}`
              }
            >
              <Icon size={17} />

              <span>{item.label}</span>

              {item.label === "Notifications" && unreadNotifications > 0 && (
                <b className="notification-count">
                  {unreadNotifications}
                </b>
              )}
            </NavLink>
          );
        })}
      </nav>

      <div className="sidebar-bottom">
        <NavLink
          to="/settings"
          className={({ isActive }) =>
            `sidebar-link ${isActive ? "active" : ""}`
          }
        >
          <Settings size={17} />
          <span>Settings</span>
        </NavLink>

        <button className="sidebar-link theme-btn" onClick={toggleTheme}>
          {theme === "light" ? <Moon size={17} /> : <Sun size={17} />}
          <span>
            {theme === "light" ? "Dark Mode" : "Light Mode"}
          </span>
        </button>

        <button className="sidebar-link logout-btn" onClick={handleLogout}>
          <LogOut size={17} />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
}