const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api"
).replace(/\/$/, "");

export const REPORT_TYPES = ["Lost", "Found"];
export const ITEM_CATEGORIES = [
  "Electronics",
  "ID Card",
  "Books",
  "Bags",
  "Accessories",
  "Other",
];
export const ITEM_STATUSES = ["Open", "Claimed", "Returned"];

const parseResponse = async (response) => {
  let data = null;
  try {
    data = await response.json();
  } catch {
    data = null;
  }

  if (!response.ok) {
    const message =
      data?.message || `Request failed with status ${response.status}`;
    throw new Error(message);
  }

  return data;
};

export const getItems = async ({ search, reportType, category, status } = {}) => {
  const params = new URLSearchParams();
  if (search && search.trim()) params.set("search", search.trim());
  if (reportType) params.set("reportType", reportType);
  if (category) params.set("category", category);
  if (status) params.set("status", status);

  const query = params.toString();
  const url = `${API_BASE_URL}/items${query ? `?${query}` : ""}`;
  const response = await fetch(url);
  return parseResponse(response);
};

export const getItemById = async (id) => {
  const response = await fetch(`${API_BASE_URL}/items/${id}`);
  return parseResponse(response);
};

export const createItem = async (payload) => {
  const response = await fetch(`${API_BASE_URL}/items`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  return parseResponse(response);
};

export const updateItem = async (id, payload) => {
  const response = await fetch(`${API_BASE_URL}/items/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  return parseResponse(response);
};

export const deleteItem = async (id) => {
  const response = await fetch(`${API_BASE_URL}/items/${id}`, {
    method: "DELETE",
  });
  return parseResponse(response);
};
