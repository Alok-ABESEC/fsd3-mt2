import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import ItemForm from "../components/ItemForm";
import StatusBadge from "../components/StatusBadge";
import {
  ITEM_STATUSES,
  deleteItem,
  getItemById,
  updateItem,
} from "../services/item.service";

const formatDate = (dateValue) => {
  if (!dateValue) return "—";
  return new Date(dateValue).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
};

const formatDateTime = (dateValue) => {
  if (!dateValue) return "—";
  return new Date(dateValue).toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

export default function ItemDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState(location.state?.notice || "");
  const [updatingStatus, setUpdatingStatus] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const [isSavingEdit, setIsSavingEdit] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const [reloadTick, setReloadTick] = useState(0);

  const loadItem = () => {
    setLoading(true);
    setError("");
    setReloadTick((t) => t + 1);
  };

  useEffect(() => {
    let active = true;
    getItemById(id)
      .then((data) => {
        if (active) {
          setItem(data);
          setError("");
        }
      })
      .catch((err) => {
        if (active) setError(err.message || "Could not load item details.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [id, reloadTick]);

  const handleStatusChange = async (newStatus) => {
    if (!item || item.status === newStatus) return;

    try {
      setUpdatingStatus(newStatus);
      setError("");
      setNotice("");
      const updated = await updateItem(item._id, { status: newStatus });
      setItem(updated);
      setNotice(`Item status updated to ${updated.status}.`);
    } catch (err) {
      setError(err.message || "Failed to update status.");
    } finally {
      setUpdatingStatus("");
    }
  };

  const handleEditSubmit = async (payload) => {
    try {
      setIsSavingEdit(true);
      setError("");
      setNotice("");
      const updated = await updateItem(item._id, payload);
      setItem(updated);
      setIsEditing(false);
      setNotice("Item details updated successfully.");
    } finally {
      setIsSavingEdit(false);
    }
  };

  const handleDelete = async () => {
    if (!item) return;
    const confirmed = window.confirm(
      `Are you sure you want to delete the report for "${item.itemName}"?`,
    );
    if (!confirmed) return;

    try {
      setIsDeleting(true);
      setError("");
      await deleteItem(item._id);
      navigate("/items", {
        state: { notice: `Deleted report "${item.itemName}".` },
      });
    } catch (err) {
      setError(err.message || "Failed to delete item report.");
      setIsDeleting(false);
    }
  };

  if (loading) {
    return (
      <section className="page page-narrow">
        <div className="card state-box">
          <div className="spinner" aria-hidden="true" />
          <p>Loading item details...</p>
        </div>
      </section>
    );
  }

  if (error && !item) {
    return (
      <section className="page page-narrow">
        <Link to="/items" className="back-link">
          &larr; Back to Browse Items
        </Link>
        <div className="alert alert-error" role="alert">
          <span>{error}</span>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={loadItem}
          >
            Retry
          </button>
        </div>
      </section>
    );
  }

  if (!item) return null;

  return (
    <section className="page page-narrow">
      <div className="page-header">
        <div>
          <Link to="/items" className="back-link">
            &larr; Back to Browse Items
          </Link>
          <div className="details-title-row">
            <h1 className="page-title">{item.itemName}</h1>
          </div>
          <div className="badge-group">
            <StatusBadge value={item.reportType} />
            <span className="chip">{item.category}</span>
            <StatusBadge value={item.status} />
          </div>
        </div>

        <div className="header-actions">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => setIsEditing((prev) => !prev)}
          >
            {isEditing ? "Close Editor" : "Edit Details"}
          </button>
          <button
            type="button"
            className="btn btn-danger"
            onClick={handleDelete}
            disabled={isDeleting}
          >
            {isDeleting ? "Deleting..." : "Delete Report"}
          </button>
        </div>
      </div>

      {notice && (
        <div className="alert alert-success" role="status">
          <span>{notice}</span>
          <button
            type="button"
            className="alert-dismiss"
            onClick={() => setNotice("")}
            aria-label="Dismiss message"
          >
            &times;
          </button>
        </div>
      )}

      {error && (
        <div className="alert alert-error" role="alert">
          <span>{error}</span>
        </div>
      )}

      {isEditing ? (
        <ItemForm
          initialValues={item}
          onSubmit={handleEditSubmit}
          submitLabel="Save Changes"
          isSubmitting={isSavingEdit}
          onCancel={() => setIsEditing(false)}
        />
      ) : (
        <div className="details-layout">
          <article className="card details-card">
            <h2>Description</h2>
            <p className="details-description">{item.description}</p>

            <div className="details-divider" />

            <h2>Report Information</h2>
            <dl className="details-grid">
              <div>
                <dt>Report Type</dt>
                <dd>{item.reportType}</dd>
              </div>
              <div>
                <dt>Category</dt>
                <dd>{item.category}</dd>
              </div>
              <div>
                <dt>Campus Location</dt>
                <dd>{item.location}</dd>
              </div>
              <div>
                <dt>Report Date</dt>
                <dd>{formatDate(item.reportDate)}</dd>
              </div>
              <div>
                <dt>Reported By</dt>
                <dd>{item.studentName}</dd>
              </div>
              <div>
                <dt>Roll Number</dt>
                <dd>{item.rollNumber}</dd>
              </div>
              <div className="details-span">
                <dt>Contact Email</dt>
                <dd>
                  <a href={`mailto:${item.contactEmail}`} className="text-link">
                    {item.contactEmail}
                  </a>
                </dd>
              </div>
              <div>
                <dt>Created At</dt>
                <dd>{formatDateTime(item.createdAt)}</dd>
              </div>
              <div>
                <dt>Last Updated</dt>
                <dd>{formatDateTime(item.updatedAt)}</dd>
              </div>
            </dl>
          </article>

          <aside className="card status-card">
            <h2>Status Management</h2>
            <p className="status-card-note">
              Current status: <StatusBadge value={item.status} />
            </p>
            <p className="status-card-desc">
              Update this report when an item is claimed by a student or
              successfully returned to its owner.
            </p>

            <div className="status-buttons">
              {ITEM_STATUSES.map((statusOption) => {
                const isCurrent = item.status === statusOption;
                const isBusy = updatingStatus === statusOption;
                return (
                  <button
                    key={statusOption}
                    type="button"
                    className={`btn ${
                      isCurrent
                        ? "btn-primary"
                        : statusOption === "Returned"
                          ? "btn-success-outline"
                          : "btn-secondary"
                    }`}
                    disabled={isCurrent || Boolean(updatingStatus)}
                    onClick={() => handleStatusChange(statusOption)}
                  >
                    {isBusy
                      ? `Updating to ${statusOption}...`
                      : isCurrent
                        ? `Current: ${statusOption}`
                        : `Mark as ${statusOption}`}
                  </button>
                );
              })}
            </div>
          </aside>
        </div>
      )}
    </section>
  );
}
