const Report = require("../models/Report");
const { reports: seedReports } = require("../models/seedData");

async function listReports() {
  const count = await Report.countDocuments();
  if (count === 0) await Report.insertMany(seedReports);
  return Report.find().sort({ createdAt: -1 });
}

function createReport({ name, type = "PDF", updated = "Just now", author = "" }) {
  return Report.create({ name, type, updated, author });
}

function removeReport(id) {
  return Report.findByIdAndDelete(id);
}

module.exports = { listReports, createReport, removeReport };
