export default function StatusBadge({ value, variant }) {
  const key = (value || "").toLowerCase().replace(/\s+/g, "-");
  const kind = variant || key;
  return <span className={`badge badge-${kind}`}>{value}</span>;
}
