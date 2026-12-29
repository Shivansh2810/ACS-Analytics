const mongoose = require("mongoose");

const datasetSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    name: { type: String, required: true },
    columns: { type: [String], default: [] },
    numericColumns: { type: [String], default: [] },
 
    rows: { type: [mongoose.Schema.Types.Mixed], default: [] },
    size: { type: Number, default: 0 },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Dataset", datasetSchema);
