import {
  Bell,
  ChevronRight,
  LockKeyhole,
  Mail,
  Moon,
  ShieldCheck,
  Sun,
  UserRound,
} from "lucide-react";

import { useApp } from "../Context/useApp";

export default function Settings() {
  const { theme, toggleTheme } = useApp();

  return (
    <div>
      <div className="page-heading">
        <div>
          <span className="eyebrow">PREFERENCES</span>
          <h1>Settings</h1>
          <p>
            Manage your account and application preferences.
          </p>
        </div>
      </div>

      <div className="settings-grid">
        <section className="settings-panel">
          <h2>Appearance</h2>

          <div className="setting-row">
            <div className="setting-icon">
              {theme === "light" ? (
                <Sun size={18} />
              ) : (
                <Moon size={18} />
              )}
            </div>

            <div className="setting-content">
              <strong>Theme</strong>
              <span>
                {theme === "light"
                  ? "Light Mode"
                  : "Dark Mode"}
              </span>
            </div>

            <button
              className="theme-switch"
              onClick={toggleTheme}
            >
              <span
                className={
                  theme === "dark" ? "move-right" : ""
                }
              ></span>
            </button>
          </div>
        </section>

        <section className="settings-panel">
          <h2>Notifications</h2>

          <SettingToggle
            icon={<Mail />}
            title="Email Notifications"
            subtitle="Receive important career updates"
            active
          />

          <SettingToggle
            icon={<Bell />}
            title="Drive Reminders"
            subtitle="Get reminders for placement drives"
            active
          />

          <SettingToggle
            icon={<ShieldCheck />}
            title="Application Updates"
            subtitle="Track changes in your applications"
            active
          />
        </section>

        <section className="settings-panel">
          <h2>Account</h2>

          <SettingLink
            icon={<UserRound />}
            title="Change Profile"
          />

          <SettingLink
            icon={<LockKeyhole />}
            title="Change Password"
          />
        </section>
      </div>
    </div>
  );
}

function SettingToggle({
  icon,
  title,
  subtitle,
  active,
}) {
  return (
    <div className="setting-row">
      <div className="setting-icon">{icon}</div>

      <div className="setting-content">
        <strong>{title}</strong>
        <span>{subtitle}</span>
      </div>

      <button className={`theme-switch ${active ? "on" : ""}`}>
        <span></span>
      </button>
    </div>
  );
}

function SettingLink({ icon, title }) {
  return (
    <button className="setting-link">
      <div className="setting-icon">{icon}</div>

      <div className="setting-content">
        <strong>{title}</strong>
      </div>

      <ChevronRight size={17} />
    </button>
  );
}