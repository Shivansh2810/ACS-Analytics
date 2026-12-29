const express = require("express");
const { asyncHandler } = require("../utils/helpers");
const { requireAuth } = require("../middleware/authMiddleware");
const { signup, login, me } = require("../controllers/authController");

const router = express.Router();

router.post("/signup", asyncHandler(signup));
router.post("/login", asyncHandler(login));
router.get("/me", requireAuth, asyncHandler(me));

module.exports = router;
