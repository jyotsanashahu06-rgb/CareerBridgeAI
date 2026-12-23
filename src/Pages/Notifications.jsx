import {
  Bell,
  BellRing,
  BriefcaseBusiness,
  CheckCircle2,
  Clock3,
  FileCheck2,
  Trash2,
} from "lucide-react";

import { useApp } from "../Context/useApp";

export default function Notifications() {
  const {
    notifications,
    markNotificationsRead,
  } = useApp();

  return (
    <div>
      <div className="page-heading">
        <div>
          <span className="eyebrow">STAY UPDATED</span>
          <h1>Notifications</h1>
          <p>
            Important updates about your placement journey.
          </p>
        </div>

        <button
          className="secondary-button"
          onClick={markNotificationsRead}
        >
          <CheckCircle2 size={15} />
          Mark all as read
        </button>
      </div>

      <section className="notifications-panel">
        {notifications.map((notification) => (
          <div
            className={`notification-row ${
              !notification.read ? "unread" : ""
            }`}
            key={notification.id}
          >
            <div
              className={`notification-icon ${notification.type}`}
            >
              {notification.type === "drive" && (
                <BriefcaseBusiness size={18} />
              )}

              {notification.type === "application" && (
                <FileCheck2 size={18} />
              )}

              {notification.type === "test" && (
                <Clock3 size={18} />
              )}

              {notification.type === "interview" && (
                <BellRing size={18} />
              )}
            </div>

            <div className="notification-content">
              <strong>{notification.title}</strong>
              <p>{notification.message}</p>

              <span>
                <Clock3 size={12} />
                {notification.time}
              </span>
            </div>

            {!notification.read && (
              <div className="unread-dot"></div>
            )}

            <button className="notification-delete">
              <Trash2 size={15} />
            </button>
          </div>
        ))}

        {notifications.length === 0 && (
          <div className="empty-state">
            <Bell size={30} />
            <h3>No notifications</h3>
            <p>You're all caught up.</p>
          </div>
        )}
      </section>
    </div>
  );
}