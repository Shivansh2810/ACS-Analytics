const express = require("express");
const { asyncHandler } = require("../utils/helpers");
const { listAlerts, createAlert, updateAlert, deleteAlert } = require("../controllers/alertController");

const router = express.Router();

router.get("/", asyncHandler(listAlerts));
router.post("/", asyncHandler(createAlert));
router.patch("/:id", asyncHandler(updateAlert));
router.delete("/:id", asyncHandler(deleteAlert));

module.exports = router;
