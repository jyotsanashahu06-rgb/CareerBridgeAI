export default function StatCard({
  icon,
  title,
  value,
  change,
  color = "purple",
}) {
  return (
    <div className="stat-card">
      <div className={`stat-icon ${color}`}>
        {icon}
      </div>

      <div className="stat-content">
        <span>{title}</span>
        <strong>{value}</strong>

        {change && (
          <small className="positive-change">
            {change}
          </small>
        )}
      </div>
    </div>
  );
}