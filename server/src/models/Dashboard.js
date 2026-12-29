const mongoose = require("mongoose");
const widgetSchema = require("./Widget");

const dashboardSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    name: { type: String, required: true },
    widgets: { type: [widgetSchema], default: [] },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Dashboard", dashboardSchema);
