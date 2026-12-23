import {
  ArrowRight,
  Award,
  BarChart3,
  BellRing,
  BriefcaseBusiness,
  Building2,
  CheckCircle2,
  ClipboardCheck,
  FileText,
  Target,
} from "lucide-react";

import { useNavigate } from "react-router-dom";
import { useApp } from "../Context/useApp";
import { placementDrives } from "../Data/data";
import StatCard from "../Components/StatCard";
import { ProgressBar } from "../Components/UI";

export default function Dashboard() {
  const { user, applications } = useApp();
  const navigate = useNavigate();

  return (
    <div className="dashboard-page">
      <div className="page-heading">
        <div>
          <span className="eyebrow">YOUR CAREER OVERVIEW</span>

          <h1>
            Good Morning, {user?.name?.split(" ")[0]}! 👋
          </h1>

          <p>
            Your hard work today builds your success tomorrow.
          </p>
        </div>

        <button
          className="secondary-button"
          onClick={() => navigate("/profile")}
        >
          View Profile
        </button>
      </div>

      <div className="stats-grid">
        <StatCard
          icon={<FileText />}
          title="Total Applications"
          value={applications.length || "5"}
          change="+2 this week"
          color="blue"
        />

        <StatCard
          icon={<ClipboardCheck />}
          title="Aptitude Score"
          value="78%"
          change="+12% from last test"
          color="purple"
        />

        <StatCard
          icon={<Building2 />}
          title="Eligible Companies"
          value="12"
          change="+3 new"
          color="green"
        />

        <StatCard
          icon={<BriefcaseBusiness />}
          title="Upcoming Drives"
          value="3"
          change="Next: 25 Sep 2025"
          color="orange"
        />
      </div>

      <div className="dashboard-grid">
        <section className="panel readiness-panel">
          <div className="panel-header">
            <div>
              <h2>Your Career Readiness</h2>
              <p>Based on your current progress</p>
            </div>

            <Target size={20} />
          </div>

          <div className="readiness-content">
            <div className="readiness-circle">
              <div>
                <strong>65%</strong>
                <span>Ready</span>
              </div>
            </div>

            <div className="readiness-bars">
              <ProgressBar
                label="Aptitude Preparation"
                value={70}
                color="purple"
              />

              <ProgressBar
                label="Technical Skills"
                value={60}
                color="blue"
              />

              <ProgressBar
                label="Communication"
                value={50}
                color="orange"
              />

              <ProgressBar
                label="Overall Readiness"
                value={65}
                color="green"
              />
            </div>
          </div>
        </section>

        <section className="panel drives-panel">
          <div className="panel-header">
            <div>
              <h2>Upcoming Placement Drives</h2>
              <p>Companies looking for fresh talent</p>
            </div>

            <button
              className="link-button"
              onClick={() => navigate("/drives")}
            >
              View all
              <ArrowRight size={15} />
            </button>
          </div>

          <div className="drive-list">
            {placementDrives.slice(0, 3).map((drive) => (
              <div className="drive-row" key={drive.id}>
                <div className="drive-logo">
                  {drive.company.charAt(0)}
                </div>

                <div className="drive-info">
                  <strong>{drive.company}</strong>
                  <span>
                    {drive.role} • {drive.date}
                  </span>
                </div>

                <button
                  className="mini-apply"
                  onClick={() => navigate("/drives")}
                >
                  Apply
                </button>
              </div>
            ))}
          </div>
        </section>
      </div>

      <div className="dashboard-bottom">
        <section className="career-banner">
          <div className="banner-content">
            <span>
              <SparkleIcon />
              DAILY CAREER TIP
            </span>

            <h2>
              Small steps every day
              <br />
              lead to big results.
            </h2>

            <button onClick={() => navigate("/aptitude")}>
              Practice Now
              <ArrowRight size={15} />
            </button>
          </div>

          <div className="banner-art">
            <div className="art-orb"></div>
            <div className="art-person"></div>
            <div className="art-laptop"></div>
          </div>
        </section>

        <section className="panel activity-panel">
          <div className="panel-header">
            <div>
              <h2>Recent Activity</h2>
              <p>Your latest career actions</p>
            </div>

            <BellRing size={19} />
          </div>

          <div className="activity-list">
            <Activity
              icon={<CheckCircle2 />}
              text="Applied for TCS Backend Developer"
              time="2 days ago"
            />

            <Activity
              icon={<ClipboardCheck />}
              text="Completed Aptitude Test"
              time="3 days ago"
            />

            <Activity
              icon={<Award />}
              text="Profile updated"
              time="4 days ago"
            />
          </div>
        </section>
      </div>
    </div>
  );
}

function Activity({ icon, text, time }) {
  return (
    <div className="activity-row">
      <div className="activity-icon">
        {icon}
      </div>

      <span>{text}</span>

      <small>{time}</small>
    </div>
  );
}

function SparkleIcon() {
  return <BarChart3 size={14} />;
}