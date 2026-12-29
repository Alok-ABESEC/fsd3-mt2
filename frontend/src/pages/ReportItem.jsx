import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import ItemForm from "../components/ItemForm";
import { createItem } from "../services/item.service";

export default function ReportItem() {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleCreate = async (payload) => {
    try {
      setIsSubmitting(true);
      const created = await createItem(payload);
      navigate(`/items/${created._id}`, {
        state: { notice: "Item report submitted successfully with status Open." },
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="page page-narrow">
      <div className="page-header">
        <div>
          <Link to="/items" className="back-link">
            &larr; Back to Browse Items
          </Link>
          <h1 className="page-title">Report Lost or Found Item</h1>
          <p className="page-subtitle">
            Provide clear details so the owner or finder can contact you quickly.
            Every new report starts with status <strong>Open</strong>.
          </p>
        </div>
      </div>

      <ItemForm
        onSubmit={handleCreate}
        submitLabel="Submit Report"
        isSubmitting={isSubmitting}
      />
    </section>
  );
}
