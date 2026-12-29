const express = require("express");
const { asyncHandler } = require("../utils/helpers");
const { requireAuth } = require("../middleware/authMiddleware");
const {
  listDashboards,
  getDashboard,
  createDashboard,
  deleteDashboard,
  addWidget,
  updateWidget,
  removeWidget,
} = require("../controllers/dashboardController");

const router = express.Router();

router.use(requireAuth);
router.get("/", asyncHandler(listDashboards));
router.post("/", asyncHandler(createDashboard));
router.get("/:id", asyncHandler(getDashboard));
router.delete("/:id", asyncHandler(deleteDashboard));
router.post("/:id/widgets", asyncHandler(addWidget));
router.patch("/:id/widgets/:widgetId", asyncHandler(updateWidget));
router.delete("/:id/widgets/:widgetId", asyncHandler(removeWidget));

module.exports = router;
