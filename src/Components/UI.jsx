import { CheckCircle2 } from "lucide-react";

export function ProgressBar({ value, label, color = "purple" }) {
  return (
    <div className="progress-item">
      <div className="progress-header">
        <span>{label}</span>
        <strong>{value}%</strong>
      </div>

      <div className="progress-track">
        <div
          className={`progress-fill ${color}`}
          style={{ width: `${value}%` }}
        ></div>
      </div>
    </div>
  );
}

export function EmptyState({
  title = "Nothing here yet",
  text = "Your activity will appear here.",
}) {
  return (
    <div className="empty-state">
      <div className="empty-icon">
        <CheckCircle2 />
      </div>

      <h3>{title}</h3>
      <p>{text}</p>
    </div>
  );
}