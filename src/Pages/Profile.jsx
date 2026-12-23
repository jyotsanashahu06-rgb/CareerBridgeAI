import {
  CheckCircle2,
  Edit3,
  Mail,
  MapPin,
  Phone,
  Plus,
  UserRound,
} from "lucide-react";

import { useApp } from "../Context/useApp";

export default function Profile() {
  const { user } = useApp();

  return (
    <div>
      <div className="page-heading">
        <div>
          <span className="eyebrow">YOUR PROFILE</span>
          <h1>Profile</h1>
          <p>
            Keep your career profile updated and complete.
          </p>
        </div>

        <button className="primary-button">
          <Edit3 size={15} />
          Edit Profile
        </button>
      </div>

      <div className="profile-layout">
        <section className="profile-main">
          <div className="profile-cover">
            <div className="profile-avatar-large">
              {user?.name?.charAt(0)}
            </div>
          </div>

          <div className="profile-info">
            <h2>{user?.name}</h2>

            <p>
              {user?.course} • {user?.location}
            </p>

            <div className="profile-contact">
              <span>
                <Mail size={14} />
                {user?.email}
              </span>

              <span>
                <Phone size={14} />
                {user?.phone}
              </span>

              <span>
                <MapPin size={14} />
                {user?.location}
              </span>
            </div>
          </div>

          <div className="profile-section">
            <div className="section-heading">
              <h3>Personal Details</h3>
              <Edit3 size={15} />
            </div>

            <div className="detail-grid">
              <div>
                <span>Full Name</span>
                <strong>{user?.name}</strong>
              </div>

              <div>
                <span>Email</span>
                <strong>{user?.email}</strong>
              </div>

              <div>
                <span>Phone</span>
                <strong>{user?.phone}</strong>
              </div>

              <div>
                <span>Date of Birth</span>
                <strong>{user?.dob}</strong>
              </div>
            </div>
          </div>

          <div className="profile-section">
            <div className="section-heading">
              <h3>Education</h3>
              <Plus size={15} />
            </div>

            <div className="education-card">
              <div className="education-icon">
                <UserRound size={18} />
              </div>

              <div>
                <strong>BCA</strong>
                <p>
                  Rashtrasant Tukadoji Maharaj Nagpur
                  University
                </p>
                <span>2023 - 2026</span>
              </div>
            </div>
          </div>

          <div className="profile-section">
            <div className="section-heading">
              <h3>Skills</h3>
              <Plus size={15} />
            </div>

            <div className="profile-skills">
              {user?.skills?.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
          </div>
        </section>

        <aside className="profile-side">
          <div className="profile-completion">
            <div className="section-heading">
              <h3>Profile Completion</h3>
              <strong>84%</strong>
            </div>

            <div className="progress-track">
              <div
                className="progress-fill purple"
                style={{ width: "84%" }}
              ></div>
            </div>

            <ul>
              <li>
                <CheckCircle2 />
                Personal Details
              </li>

              <li>
                <CheckCircle2 />
                Education
              </li>

              <li>
                <CheckCircle2 />
                Skills
              </li>

              <li>
                <CheckCircle2 />
                Resume
              </li>
            </ul>
          </div>

          <div className="resume-card">
            <div className="resume-icon">
              📄
            </div>

            <div>
              <strong>Resume.pdf</strong>
              <span>Uploaded recently</span>
            </div>

            <button className="secondary-button">
              View
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
}