import mongoose from "mongoose";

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

const itemSchema = new mongoose.Schema(
  {
    itemName: {
      type: String,
      required: [true, "Item name is required"],
      trim: true,
      maxlength: [120, "Item name cannot exceed 120 characters"],
    },
    description: {
      type: String,
      required: [true, "Description is required"],
      trim: true,
      maxlength: [1000, "Description cannot exceed 1000 characters"],
    },
    reportType: {
      type: String,
      required: [true, "Report type is required"],
      enum: {
        values: REPORT_TYPES,
        message: "Report type must be either Lost or Found",
      },
    },
    category: {
      type: String,
      required: [true, "Category is required"],
      enum: {
        values: ITEM_CATEGORIES,
        message: "Category must be a valid option",
      },
    },
    location: {
      type: String,
      required: [true, "Location is required"],
      trim: true,
      maxlength: [200, "Location cannot exceed 200 characters"],
    },
    reportDate: {
      type: Date,
      required: [true, "Report date is required"],
      default: Date.now,
    },
    studentName: {
      type: String,
      required: [true, "Student name is required"],
      trim: true,
      maxlength: [120, "Student name cannot exceed 120 characters"],
    },
    rollNumber: {
      type: String,
      required: [true, "Roll number is required"],
      trim: true,
      maxlength: [50, "Roll number cannot exceed 50 characters"],
    },
    contactEmail: {
      type: String,
      required: [true, "Contact email is required"],
      trim: true,
      lowercase: true,
      match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Please provide a valid email address"],
    },
    status: {
      type: String,
      enum: {
        values: ITEM_STATUSES,
        message: "Status must be Open, Claimed, or Returned",
      },
      default: "Open",
    },
  },
  {
    timestamps: true,
    collection: "items",
  },
);

itemSchema.index({ reportType: 1, category: 1, status: 1 });
itemSchema.index({ itemName: "text" });

const Item = mongoose.model("Item", itemSchema);

export default Item;
