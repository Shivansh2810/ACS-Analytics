const express = require("express");

const bootstrapRoutes = require("./bootstrapRoutes");
const datasetRoutes = require("./datasetRoutes");
const analyticsRoutes = require("./analyticsRoutes");
const dashboardRoutes = require("./dashboardRoutes");
const reportRoutes = require("./reportRoutes");
const alertRoutes = require("./alertRoutes");
const assistantRoutes = require("./assistantRoutes");
const authRoutes = require("./authRoutes");

const router = express.Router();

router.get("/health", (req, res) => res.json({ status: "ok", timestamp: Date.now() }));

router.use("/bootstrap", bootstrapRoutes);
router.use("/datasets", datasetRoutes);
router.use("/analytics", analyticsRoutes);
router.use("/dashboards", dashboardRoutes);
router.use("/reports", reportRoutes);
router.use("/alerts", alertRoutes);
router.use("/assistant", assistantRoutes);
router.use("/auth", authRoutes);

module.exports = router;
