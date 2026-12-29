const express = require("express");
const { asyncHandler } = require("../utils/helpers");
const { ask } = require("../controllers/assistantController");

const router = express.Router();

router.post("/ask", asyncHandler(ask));

module.exports = router;
