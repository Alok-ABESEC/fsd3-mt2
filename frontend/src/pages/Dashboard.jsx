import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import StatusBadge from "../components/StatusBadge";
import { getDashboardStats } from "../services/dashboard.service";

const formatDate = (dateValue) => {
  if (!dateValue) return "—";
  return new Date(dateValue).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [reloadTick, setReloadTick] = useState(0);

  const loadDashboard = () => {
    setLoading(true);
    setError("");
    setReloadTick((t) => t + 1);
  };

  useEffect(() => {
    let active = true;
    getDashboardStats()
      .then((data) => {
        if (active) setStats(data);
      })
      .catch((err) => {
        if (active) setError(err.message || "Could not load dashboard data.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [reloadTick]);

  const statCards = stats
    ? [
        {
          label: "Total Reports",
          value: stats.totalItems ?? 0,
          hint: "All submitted lost & found reports",
          tone: "neutral",
        },
        {
          label: "Lost Items",
          value: stats.lostItems ?? 0,
          hint: "Items reported missing on campus",
          tone: "lost",
        },
        {
          label: "Found Items",
          value: stats.foundItems ?? 0,
          hint: "Items turned in or reported found",
          tone: "found",
        },
        {
          label: "Open Reports",
          value: stats.openReports ?? 0,
          hint: "Awaiting owner match or pickup",
          tone: "open",
        },
        {
          label: "Returned Items",
          value: stats.returnedItems ?? 0,
          hint: `${stats.claimedItems ?? 0} currently claimed`,
          tone: "returned",
        },
      ]
    : [];

  return (
    <section className="page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Campus Dashboard</h1>
          <p className="page-subtitle">
            Track lost and found activity across campus in real time.
          </p>
        </div>
        <div className="header-actions">
          <Link to="/items" className="btn btn-secondary">
            Browse All Items
          </Link>
          <Link to="/report" className="btn btn-primary">
            + Report Item
          </Link>
        </div>
      </div>

      {loading && (
        <div className="card state-box">
          <div className="spinner" aria-hidden="true" />
          <p>Loading dashboard statistics...</p>
        </div>
      )}

      {!loading && error && (
        <div className="alert alert-error" role="alert">
          <span>{error}</span>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={loadDashboard}
          >
            Retry
          </button>
        </div>
      )}

      {!loading && !error && stats && (
        <>
          <div className="stats-grid">
            {statCards.map((card) => (
              <div key={card.label} className={`card stat-card stat-${card.tone}`}>
                <span className="stat-label">{card.label}</span>
                <strong className="stat-value">{card.value}</strong>
                <span className="stat-hint">{card.hint}</span>
              </div>
            ))}
          </div>

          <section className="card recent-section">
            <div className="section-header">
              <div>
                <h2>Recent Reports</h2>
                <p>Latest items submitted by students.</p>
              </div>
              <Link to="/items" className="text-link">
                View all &rarr;
              </Link>
            </div>

            {stats.recentItems?.length > 0 ? (
              <div className="table-wrap">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Item</th>
                      <th>Type</th>
                      <th>Category</th>
                      <th>Location</th>
                      <th>Date</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {stats.recentItems.map((item) => (
                      <tr key={item._id}>
                        <td>
                          <Link to={`/items/${item._id}`} className="table-link">
                            {item.itemName}
                          </Link>
                        </td>
                        <td>
                          <StatusBadge value={item.reportType} />
                        </td>
                        <td>{item.category}</td>
                        <td>{item.location}</td>
                        <td>{formatDate(item.reportDate)}</td>
                        <td>
                          <StatusBadge value={item.status} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="empty-inline">
                <p>No item reports submitted yet.</p>
                <Link to="/report" className="btn btn-primary btn-sm">
                  Submit First Report
                </Link>
              </div>
            )}
          </section>
        </>
      )}
    </section>
  );
}
