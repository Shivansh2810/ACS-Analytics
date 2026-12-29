const mongoose = require("mongoose");

const reportSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    type: { type: String, default: "PDF" },
    updated: { type: String, default: "Just now" },
    author: { type: String, default: "" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Report", reportSchema);
