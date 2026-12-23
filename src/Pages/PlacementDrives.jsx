import {
  CalendarDays,
  Clock3,
  MapPin,
  UserPlus,
} from "lucide-react";

import { placementDrives } from "../Data/data";

export default function PlacementDrives() {
  return (
    <div>
      <div className="page-heading">
        <div>
          <span className="eyebrow">CAMPUS OPPORTUNITIES</span>
          <h1>Upcoming Placement Drives</h1>
          <p>
            Stay updated with upcoming hiring drives.
          </p>
        </div>
      </div>

      <div className="drive-card-grid">
        {placementDrives.map((drive) => (
          <article className="placement-card" key={drive.id}>
            <div className="placement-company">
              <div className="company-logo">
                {drive.company.charAt(0)}
              </div>

              <div>
                <h3>{drive.company}</h3>
                <p>{drive.role}</p>
              </div>
            </div>

            <div className="placement-details">
              <span>
                <CalendarDays size={15} />
                {drive.date}
              </span>

              <span>
                <Clock3 size={15} />
                {drive.time}
              </span>

              <span>
                <MapPin size={15} />
                {drive.location}
              </span>
            </div>

            <div className="placement-footer">
              <span>
                Eligibility: <strong>{drive.eligibility}</strong>
              </span>

              <button className="primary-button">
                <UserPlus size={14} />
                Register
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}