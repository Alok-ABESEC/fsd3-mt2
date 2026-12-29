import Item from "../models/Item.js";

// GET /api/dashboard
export const getDashboardStats = async (_req, res, next) => {
  try {
    const [
      totalItems,
      lostItems,
      foundItems,
      openReports,
      claimedItems,
      returnedItems,
      recentItems,
    ] = await Promise.all([
      Item.countDocuments(),
      Item.countDocuments({ reportType: "Lost" }),
      Item.countDocuments({ reportType: "Found" }),
      Item.countDocuments({ status: "Open" }),
      Item.countDocuments({ status: "Claimed" }),
      Item.countDocuments({ status: "Returned" }),
      Item.find().sort({ createdAt: -1 }).limit(5),
    ]);

    res.status(200).json({
      totalItems,
      lostItems,
      foundItems,
      openReports,
      claimedItems,
      returnedItems,
      recentItems,
    });
  } catch (err) {
    next(err);
  }
};
