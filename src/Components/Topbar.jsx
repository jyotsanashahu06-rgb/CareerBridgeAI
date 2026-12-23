import {
  Bell,
  ChevronDown,
  Search,
} from "lucide-react";

import { useLocation, useNavigate } from "react-router-dom";
import { useApp } from "../Context/useApp";

export default function Topbar() {
  const { user, unreadNotifications } = useApp();
  const navigate = useNavigate();
  const location = useLocation();

  const getTitle = () => {
    if (location.pathname === "/" || location.pathname === "/dashboard") {
      return "Dashboard";
    }
    if (location.pathname.includes("companies")) return "Companies";
    if (location.pathname.includes("aptitude")) return "Aptitude Tests";
    if (location.pathname.includes("drives")) return "Placement Drives";
    if (location.pathname.includes("applications")) return "My Applications";
    if (location.pathname.includes("notifications")) return "Notifications";
    if (location.pathname.includes("profile")) return "Profile";
    if (location.pathname.includes("settings")) return "Settings";

    return "CareerBridge AI";
  };

  return (
    <header className="topbar">
      <div className="mobile-title">
        <strong>{getTitle()}</strong>
      </div>

      <div className="top-search">
        <Search size={17} />
        <input placeholder="Search anything..." />
      </div>

      <div className="top-actions">
        <button
          className="icon-button"
          onClick={() => navigate("/notifications")}
        >
          <Bell size={18} />

          {unreadNotifications > 0 && (
            <span className="bell-dot"></span>
          )}
        </button>

        <div
          className="profile-mini"
          onClick={() => navigate("/profile")}
        >
          <div className="avatar">
            {user?.name?.charAt(0)}
          </div>

          <div className="mini-info">
            <strong>{user?.name}</strong>
            <span>Student</span>
          </div>

          <ChevronDown size={15} />
        </div>
      </div>
    </header>
  );
}