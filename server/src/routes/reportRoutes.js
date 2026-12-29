const express = require("express");
const { asyncHandler } = require("../utils/helpers");
const { listReports, createReport, deleteReport } = require("../controllers/reportController");

const router = express.Router();

router.get("/", asyncHandler(listReports));
router.post("/", asyncHandler(createReport));
router.delete("/:id", asyncHandler(deleteReport));

module.exports = router;
