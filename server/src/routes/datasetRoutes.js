const express = require("express");
const upload = require("../middleware/uploadMiddleware");
const { asyncHandler } = require("../utils/helpers");
const { requireAuth } = require("../middleware/authMiddleware");
const { listDatasets, uploadDataset, deleteDataset } = require("../controllers/datasetController");

const router = express.Router();

router.use(requireAuth);
router.get("/", asyncHandler(listDatasets));
router.post("/upload", upload.single("file"), asyncHandler(uploadDataset));
router.delete("/:id", asyncHandler(deleteDataset));

module.exports = router;
