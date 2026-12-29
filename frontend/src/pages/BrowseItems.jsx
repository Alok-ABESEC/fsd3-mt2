import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import ItemList from "../components/ItemList";
import {
  ITEM_CATEGORIES,
  ITEM_STATUSES,
  REPORT_TYPES,
  deleteItem,
  getItems,
} from "../services/item.service";

export default function BrowseItems() {
  const location = useLocation();
  const [items, setItems] = useState([]);
  const [searchInput, setSearchInput] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [reportType, setReportType] = useState("");
  const [category, setCategory] = useState("");
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState(location.state?.notice || "");
  const [deletingId, setDeletingId] = useState(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchInput);
    }, 250);
    return () => clearTimeout(timer);
  }, [searchInput]);

  const [reloadTick, setReloadTick] = useState(0);

  const fetchItems = () => {
    setLoading(true);
    setError("");
    setReloadTick((t) => t + 1);
  };

  useEffect(() => {
    let active = true;
    getItems({
      search: debouncedSearch,
      reportType,
      category,
      status,
    })
      .then((data) => {
        if (active) {
          setItems(Array.isArray(data) ? data : []);
          setError("");
        }
      })
      .catch((err) => {
        if (active) setError(err.message || "Failed to load item reports.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [debouncedSearch, reportType, category, status, reloadTick]);

  const handleDelete = async (item) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete the report for "${item.itemName}"?`,
    );
    if (!confirmed) return;

    try {
      setDeletingId(item._id);
      setError("");
      setNotice("");
      await deleteItem(item._id);
      setItems((prev) => prev.filter((entry) => entry._id !== item._id));
      setNotice(`Deleted report "${item.itemName}".`);
    } catch (err) {
      setError(err.message || "Failed to delete item report.");
    } finally {
      setDeletingId(null);
    }
  };

  const hasActiveFilters = Boolean(
    searchInput.trim() || reportType || category || status,
  );

  const clearFilters = () => {
    setSearchInput("");
    setDebouncedSearch("");
    setReportType("");
    setCategory("");
    setStatus("");
  };

  return (
    <section className="page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Browse Reported Items</h1>
          <p className="page-subtitle">
            Search by item name or filter reports by type, category, and status.
          </p>
        </div>
        <Link to="/report" className="btn btn-primary">
          + Report Item
        </Link>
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
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={fetchItems}
          >
            Retry
          </button>
        </div>
      )}

      <div className="card filter-bar">
        <div className="filter-field filter-search">
          <label htmlFor="search-items">Search by item name</label>
          <input
            id="search-items"
            type="search"
            placeholder="Search laptop, ID card, keys..."
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
          />
        </div>

        <div className="filter-field">
          <label htmlFor="filter-type">Type</label>
          <select
            id="filter-type"
            value={reportType}
            onChange={(e) => setReportType(e.target.value)}
          >
            <option value="">All Types</option>
            {REPORT_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-field">
          <label htmlFor="filter-category">Category</label>
          <select
            id="filter-category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="">All Categories</option>
            {ITEM_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-field">
          <label htmlFor="filter-status">Status</label>
          <select
            id="filter-status"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option value="">All Statuses</option>
            {ITEM_STATUSES.map((st) => (
              <option key={st} value={st}>
                {st}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="results-bar">
        <span>
          {loading
            ? "Loading reports..."
            : `Showing ${items.length} ${items.length === 1 ? "report" : "reports"}`}
        </span>
        {hasActiveFilters && (
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={clearFilters}
          >
            Clear Filters
          </button>
        )}
      </div>

      {loading ? (
        <div className="card state-box">
          <div className="spinner" aria-hidden="true" />
          <p>Fetching item reports...</p>
        </div>
      ) : (
        <ItemList
          items={items}
          onDelete={handleDelete}
          deletingId={deletingId}
        />
      )}
    </section>
  );
}
