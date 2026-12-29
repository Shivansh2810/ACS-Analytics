const express = require("express");
const { asyncHandler } = require("../utils/helpers");
const { analyze, forecast } = require("../controllers/analyticsController");

const router = express.Router();

router.post("/analyze", asyncHandler(analyze));
router.post("/forecast", asyncHandler(forecast));

module.exports = router;
