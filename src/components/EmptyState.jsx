import { Link } from "react-router-dom";

function EmptyState({ icon = "✦", title, message, actionLabel, actionTo }) {
  return (
    <div className="empty-state">
      <div className="empty-state__icon" aria-hidden="true">{icon}</div>
      <h2>{title}</h2>
      <p>{message}</p>
      {actionTo && (
        <Link to={actionTo} className="hero-cta">
          {actionLabel}
        </Link>
      )}
    </div>
  );
}

export default EmptyState;