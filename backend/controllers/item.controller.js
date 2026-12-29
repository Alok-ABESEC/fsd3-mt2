import mongoose from "mongoose";
import Item, {
  ITEM_CATEGORIES,
  ITEM_STATUSES,
  REPORT_TYPES,
} from "../models/Item.js";

const ALLOWED_UPDATE_FIELDS = [
  "itemName",
  "description",
  "reportType",
  "category",
  "location",
  "reportDate",
  "studentName",
  "rollNumber",
  "contactEmail",
  "status",
];

const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const formatValidationError = (err) => {
  if (err.name === "ValidationError") {
    const messages = Object.values(err.errors).map((e) => e.message);
    return { status: 400, message: messages.join(". "), errors: messages };
  }
  if (err.name === "CastError") {
    return { status: 400, message: "Invalid data format provided" };
  }
  return null;
};

// POST /api/items
export const createItem = async (req, res, next) => {
  try {
    const {
      itemName,
      description,
      reportType,
      category,
      location,
      reportDate,
      studentName,
      rollNumber,
      contactEmail,
    } = req.body || {};

    const item = await Item.create({
      itemName,
      description,
      reportType,
      category,
      location,
      reportDate: reportDate ? new Date(reportDate) : new Date(),
      studentName,
      rollNumber,
      contactEmail,
      status: "Open", // Always start as Open per requirements
    });

    res.status(201).json(item);
  } catch (err) {
    const formatted = formatValidationError(err);
    if (formatted) {
      return res.status(formatted.status).json(formatted);
    }
    next(err);
  }
};

// GET /api/items
export const getItems = async (req, res, next) => {
  try {
    const { search, reportType, category, status } = req.query;
    const filter = {};

    if (typeof search === "string" && search.trim()) {
      filter.itemName = {
        $regex: escapeRegex(search.trim()),
        $options: "i",
      };
    }

    if (typeof reportType === "string" && reportType.trim()) {
      if (!REPORT_TYPES.includes(reportType)) {
        return res
          .status(400)
          .json({ message: "Invalid reportType filter value" });
      }
      filter.reportType = reportType;
    }

    if (typeof category === "string" && category.trim()) {
      if (!ITEM_CATEGORIES.includes(category)) {
        return res
          .status(400)
          .json({ message: "Invalid category filter value" });
      }
      filter.category = category;
    }

    if (typeof status === "string" && status.trim()) {
      if (!ITEM_STATUSES.includes(status)) {
        return res
          .status(400)
          .json({ message: "Invalid status filter value" });
      }
      filter.status = status;
    }

    const items = await Item.find(filter).sort({ createdAt: -1 });
    res.status(200).json(items);
  } catch (err) {
    next(err);
  }
};

// GET /api/items/:id
export const getItemById = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ message: "Invalid item report ID" });
    }

    const item = await Item.findById(id);

    if (!item) {
      return res.status(404).json({ message: "Item report not found" });
    }

    res.status(200).json(item);
  } catch (err) {
    next(err);
  }
};

// PUT /api/items/:id
export const updateItem = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ message: "Invalid item report ID" });
    }

    const updates = {};
    for (const field of ALLOWED_UPDATE_FIELDS) {
      if (Object.prototype.hasOwnProperty.call(req.body || {}, field)) {
        updates[field] =
          field === "reportDate" && req.body[field]
            ? new Date(req.body[field])
            : req.body[field];
      }
    }

    if (Object.keys(updates).length === 0) {
      return res
        .status(400)
        .json({ message: "No valid fields provided for update" });
    }

    const updatedItem = await Item.findByIdAndUpdate(id, updates, {
      returnDocument: "after",
      runValidators: true,
    });

    if (!updatedItem) {
      return res.status(404).json({ message: "Item report not found" });
    }

    res.status(200).json(updatedItem);
  } catch (err) {
    const formatted = formatValidationError(err);
    if (formatted) {
      return res.status(formatted.status).json(formatted);
    }
    next(err);
  }
};

// DELETE /api/items/:id
export const deleteItem = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ message: "Invalid item report ID" });
    }

    const deletedItem = await Item.findByIdAndDelete(id);

    if (!deletedItem) {
      return res.status(404).json({ message: "Item report not found" });
    }

    res.status(200).json({
      message: "Item report deleted successfully",
      id: deletedItem._id,
    });
  } catch (err) {
    next(err);
  }
};
