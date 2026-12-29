import { useState } from "react";
import { ITEM_CATEGORIES, REPORT_TYPES } from "../services/item.service";

const getTodayInputValue = () => new Date().toISOString().split("T")[0];

const buildInitialState = (initialValues) => ({
  itemName: initialValues?.itemName || "",
  description: initialValues?.description || "",
  reportType: initialValues?.reportType || "Lost",
  category: initialValues?.category || "Electronics",
  location: initialValues?.location || "",
  reportDate: initialValues?.reportDate
    ? new Date(initialValues.reportDate).toISOString().split("T")[0]
    : getTodayInputValue(),
  studentName: initialValues?.studentName || "",
  rollNumber: initialValues?.rollNumber || "",
  contactEmail: initialValues?.contactEmail || "",
});

export default function ItemForm({
  onSubmit,
  initialValues = null,
  submitLabel = "Submit Report",
  isSubmitting = false,
  onCancel = null,
}) {
  const [formData, setFormData] = useState(() =>
    buildInitialState(initialValues),
  );
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (error) setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const trimmed = {
      itemName: formData.itemName.trim(),
      description: formData.description.trim(),
      reportType: formData.reportType,
      category: formData.category,
      location: formData.location.trim(),
      reportDate: formData.reportDate,
      studentName: formData.studentName.trim(),
      rollNumber: formData.rollNumber.trim(),
      contactEmail: formData.contactEmail.trim(),
    };

    if (
      !trimmed.itemName ||
      !trimmed.description ||
      !trimmed.location ||
      !trimmed.reportDate ||
      !trimmed.studentName ||
      !trimmed.rollNumber ||
      !trimmed.contactEmail
    ) {
      setError("Please fill in all required fields.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmed.contactEmail)) {
      setError("Please enter a valid contact email address.");
      return;
    }

    try {
      await onSubmit(trimmed);
    } catch (err) {
      setError(err.message || "Failed to save item report.");
    }
  };

  return (
    <form className="card form-card" onSubmit={handleSubmit} noValidate>
      {error && (
        <div className="alert alert-error" role="alert">
          {error}
        </div>
      )}

      <div className="form-section">
        <h3 className="form-section-title">Item Information</h3>
        <div className="form-grid">
          <div className="form-field form-field-full">
            <label>Report Type *</label>
            <div className="segmented-control" role="radiogroup" aria-label="Report Type">
              {REPORT_TYPES.map((type) => (
                <button
                  key={type}
                  type="button"
                  role="radio"
                  aria-checked={formData.reportType === type}
                  className={`segment-btn ${
                    formData.reportType === type
                      ? `segment-active-${type.toLowerCase()}`
                      : ""
                  }`}
                  onClick={() =>
                    setFormData((prev) => ({ ...prev, reportType: type }))
                  }
                >
                  {type === "Lost" ? "Lost Item" : "Found Item"}
                </button>
              ))}
            </div>
          </div>

          <div className="form-field form-field-full">
            <label htmlFor="itemName">Item Name *</label>
            <input
              id="itemName"
              name="itemName"
              type="text"
              placeholder="e.g. Black HP Laptop Charger"
              value={formData.itemName}
              onChange={handleChange}
              maxLength={120}
              required
            />
          </div>

          <div className="form-field">
            <label htmlFor="category">Category *</label>
            <select
              id="category"
              name="category"
              value={formData.category}
              onChange={handleChange}
              required
            >
              {ITEM_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div className="form-field">
            <label htmlFor="reportDate">Report Date *</label>
            <input
              id="reportDate"
              name="reportDate"
              type="date"
              value={formData.reportDate}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-field form-field-full">
            <label htmlFor="location">Campus Location *</label>
            <input
              id="location"
              name="location"
              type="text"
              placeholder="e.g. Central Library, 2nd Floor Reading Room"
              value={formData.location}
              onChange={handleChange}
              maxLength={200}
              required
            />
          </div>

          <div className="form-field form-field-full">
            <label htmlFor="description">Description *</label>
            <textarea
              id="description"
              name="description"
              rows="4"
              placeholder="Describe color, brand, identifying marks, or any helpful details..."
              value={formData.description}
              onChange={handleChange}
              maxLength={1000}
              required
            />
          </div>
        </div>
      </div>

      <div className="form-section">
        <h3 className="form-section-title">Reporter Contact Details</h3>
        <div className="form-grid">
          <div className="form-field">
            <label htmlFor="studentName">Student Name *</label>
            <input
              id="studentName"
              name="studentName"
              type="text"
              placeholder="Enter full name"
              value={formData.studentName}
              onChange={handleChange}
              maxLength={120}
              required
            />
          </div>

          <div className="form-field">
            <label htmlFor="rollNumber">Roll Number *</label>
            <input
              id="rollNumber"
              name="rollNumber"
              type="text"
              placeholder="e.g. 2300320100001"
              value={formData.rollNumber}
              onChange={handleChange}
              maxLength={50}
              required
            />
          </div>

          <div className="form-field form-field-full">
            <label htmlFor="contactEmail">Contact Email *</label>
            <input
              id="contactEmail"
              name="contactEmail"
              type="email"
              placeholder="student@college.edu"
              value={formData.contactEmail}
              onChange={handleChange}
              required
            />
          </div>
        </div>
      </div>

      <div className="form-actions">
        {onCancel && (
          <button
            type="button"
            className="btn btn-secondary"
            onClick={onCancel}
            disabled={isSubmitting}
          >
            Cancel
          </button>
        )}
        <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
          {isSubmitting ? "Saving..." : submitLabel}
        </button>
      </div>
    </form>
  );
}
