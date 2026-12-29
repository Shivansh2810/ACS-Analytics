const fs = require("node:fs/promises");
const { parseDataset } = require("../utils/csvParser");
const Dataset = require("../models/Dataset");

async function listDatasets(req, res) {
  const datasets = await Dataset.find({ userId: req.user.id }).sort({ createdAt: -1 });
  res.json(datasets);
}

async function uploadDataset(req, res) {
  if (!req.file) {
    res.status(400);
    throw new Error("No file uploaded. Attach a file under the 'file' field.");
  }

  const text = await fs.readFile(req.file.path, "utf-8");
  const { columns, rows, numericColumns } = parseDataset(text, req.file.originalname);

  const dataset = await Dataset.create({
    userId: req.user.id,
    name: req.file.originalname,
    columns,
    rows,
    numericColumns,
    size: req.file.size,
  });

  res.status(201).json(dataset);
}

// DELETE /api/datasets/:id  (requires auth)
async function deleteDataset(req, res) {
  const deleted = await Dataset.findOneAndDelete({ _id: req.params.id, userId: req.user.id });
  if (!deleted) {
    res.status(404);
    throw new Error("Dataset not found.");
  }
  res.status(204).end();
}

module.exports = { listDatasets, uploadDataset, deleteDataset };
