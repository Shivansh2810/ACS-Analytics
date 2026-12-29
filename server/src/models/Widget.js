const mongoose = require("mongoose");


const widgetSchema = new mongoose.Schema(
  {
    type: { type: String, required: true, enum: ["kpi", "bar", "line", "area", "pie", "table"] },
    title: { type: String, required: true },
    dimension: { type: String, default: null },
    measure: { type: String, default: null },
    agg: { type: String, enum: ["sum", "avg", "min", "max", "count"], default: "sum" },
    limit: { type: Number, default: 10 },
    width: { type: Number, default: 4 },
    height: { type: Number, default: 2 },
  },
  { timestamps: true }
);

module.exports = widgetSchema;
