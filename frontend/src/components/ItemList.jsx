import { Link } from "react-router-dom";
import StatusBadge from "./StatusBadge";

const formatDate = (dateValue) => {
  if (!dateValue) return "—";
  return new Date(dateValue).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

export default function ItemList({ items, onDelete, deletingId = null }) {
  if (!items.length) {
    return (
      <div className="card empty-state">
        <h3>No item reports found</h3>
        <p>Try adjusting your search or filters, or submit a new report.</p>
        <Link to="/report" className="btn btn-primary">
          Report an Item
        </Link>
      </div>
    );
  }

  return (
    <div className="item-grid">
      {items.map((item) => (
        <article key={item._id} className="card item-card">
          <div className="item-card-top">
            <div className="badge-group">
              <StatusBadge value={item.reportType} />
              <span className="chip">{item.category}</span>
            </div>
            <StatusBadge value={item.status} />
          </div>

          <h3 className="item-card-title">
            <Link to={`/items/${item._id}`}>{item.itemName}</Link>
          </h3>

          <p className="item-card-desc">{item.description}</p>

          <dl className="item-meta">
            <div>
              <dt>Location</dt>
              <dd>{item.location}</dd>
            </div>
            <div>
              <dt>Date</dt>
              <dd>{formatDate(item.reportDate)}</dd>
            </div>
            <div>
              <dt>Reported By</dt>
              <dd>{item.studentName}</dd>
            </div>
          </dl>

          <div className="item-card-actions">
            <Link to={`/items/${item._id}`} className="btn btn-secondary btn-sm">
              View Details
            </Link>
            {onDelete && (
              <button
                type="button"
                className="btn btn-danger-ghost btn-sm"
                onClick={() => onDelete(item)}
                disabled={deletingId === item._id}
              >
                {deletingId === item._id ? "Deleting..." : "Delete"}
              </button>
            )}
          </div>
        </article>
      ))}
    </div>
  );
}
