const mongoose = require("mongoose");

const alertSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    metric: { type: String, required: true },
    condition: { type: String, required: true },
    status: { type: String, enum: ["active", "paused"], default: "active" },
    triggered: { type: Number, default: 0 },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Alert", alertSchema);
