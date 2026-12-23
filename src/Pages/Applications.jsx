import {
  ArrowRight,
  CalendarDays,
  Eye,
  FileText,
} from "lucide-react";

import { useNavigate } from "react-router-dom";
import { useApp } from "../Context/useApp";

export default function Applications() {
  const { applications } = useApp();
  const navigate = useNavigate();

  const defaultApplications = [
    {
      id: 101,
      company: "TCS",
      role: "Backend Developer",
      appliedDate: "12 Sep 2025",
      status: "Applied",
    },
    {
      id: 102,
      company: "Infosys",
      role: "System Engineer",
      appliedDate: "10 Sep 2025",
      status: "Assessment",
    },
    {
      id: 103,
      company: "Wipro",
      role: "Associate Developer",
      appliedDate: "08 Sep 2025",
      status: "Interview",
    },
    {
      id: 104,
      company: "Accenture",
      role: "Software Engineer",
      appliedDate: "05 Sep 2025",
      status: "Applied",
    },
    {
      id: 105,
      company: "Deloitte",
      role: "Analyst",
      appliedDate: "02 Sep 2025",
      status: "Offer Letter",
    },
  ];

  const data =
    applications.length > 0 ? applications : defaultApplications;

  return (
    <div>
      <div className="page-heading">
        <div>
          <span className="eyebrow">YOUR APPLICATIONS</span>
          <h1>My Applications</h1>
          <p>
            Track every opportunity from application to offer.
          </p>
        </div>

        <button
          className="primary-button"
          onClick={() => navigate("/companies")}
        >
          Explore Companies
          <ArrowRight size={15} />
        </button>
      </div>

      <section className="table-panel">
        <div className="table-tabs">
          <button className="active">All ({data.length})</button>
          <button>Applied</button>
          <button>Assessment</button>
          <button>Interview</button>
          <button>Offered</button>
        </div>

        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Company</th>
                <th>Role</th>
                <th>Applied Date</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {data.map((application) => (
                <tr key={application.id}>
                  <td>
                    <div className="table-company">
                      <div className="table-logo">
                        {application.company.charAt(0)}
                      </div>

                      <strong>{application.company}</strong>
                    </div>
                  </td>

                  <td>{application.role}</td>

                  <td>
                    <span className="date-cell">
                      <CalendarDays size={14} />
                      {application.appliedDate}
                    </span>
                  </td>

                  <td>
                    <StatusBadge status={application.status} />
                  </td>

                  <td>
                    <button className="table-action">
                      <Eye size={14} />
                      View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {data.length === 0 && (
          <div className="empty-state">
            <FileText size={30} />
            <h3>No applications yet</h3>
            <p>Apply to a company to see it here.</p>
          </div>
        )}
      </section>
    </div>
  );
}

function StatusBadge({ status }) {
  const className = status
    .toLowerCase()
    .replaceAll(" ", "-");

  return (
    <span className={`status-badge ${className}`}>
      {status}
    </span>
  );
}