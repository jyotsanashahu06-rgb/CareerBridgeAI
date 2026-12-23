import {
  ArrowUpRight,
  MapPin,
  WalletCards,
} from "lucide-react";

import { useApp } from "../Context/useApp";

export default function CompanyCard({ company }) {
  const { applications, applyToCompany } = useApp();

  const applied = applications.some(
    (item) => item.companyId === company.id
  );

  const handleApply = () => {
    if (!applied) {
      applyToCompany(company);
    }
  };

  return (
    <article className="company-card">
      <div className="company-top">
        <div
          className="company-logo"
          style={{ "--logo-color": company.color }}
        >
          {company.name.charAt(0)}
        </div>

        <button className="small-icon-button">
          <ArrowUpRight size={16} />
        </button>
      </div>

      <h3>{company.name}</h3>

      <p className="company-role">{company.role}</p>

      <div className="company-meta">
        <span>
          <MapPin size={13} />
          {company.location}
        </span>

        <span>
          <WalletCards size={13} />
          {company.package}
        </span>
      </div>

      <div className="skill-tags">
        {company.skills.map((skill) => (
          <span key={skill}>{skill}</span>
        ))}
      </div>

      <div className="eligibility">
        Eligibility: <strong>{company.eligibility}</strong>
      </div>

      <button
        className={`primary-button full-button ${
          applied ? "applied-button" : ""
        }`}
        onClick={handleApply}
      >
        {applied ? "Applied ✓" : "Apply Now"}
      </button>
    </article>
  );
}