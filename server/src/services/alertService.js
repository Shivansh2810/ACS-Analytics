const Alert = require("../models/Alert");
const { alerts: seedAlerts } = require("../models/seedData");

async function listAlerts() {
  const count = await Alert.countDocuments();
  if (count === 0) await Alert.insertMany(seedAlerts);
  return Alert.find().sort({ createdAt: -1 });
}

function createAlert({ name, metric, condition, status = "active", triggered = 0 }) {
  return Alert.create({ name, metric, condition, status, triggered });
}

function updateAlert(id, patch) {
  return Alert.findByIdAndUpdate(id, patch, { new: true });
}

function removeAlert(id) {
  return Alert.findByIdAndDelete(id);
}

module.exports = { listAlerts, createAlert, updateAlert, removeAlert };
