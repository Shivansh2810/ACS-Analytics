const seedData = require("../models/seedData");

function getBootstrap(req, res) {
  const miniSparkSeries = Array.from({ length: 4 }, (_, seed) => seedData.miniSpark(seed));

  res.json({
    revenueTrend: seedData.revenueTrend,
    salesByCategory: seedData.salesByCategory,
    customerSegments: seedData.customerSegments,
    aiInsights: seedData.aiInsights,
    datasets: seedData.datasets,
    teamMembers: seedData.teamMembers,
    alerts: seedData.alerts,
    reports: seedData.reports,
    suggestedPrompts: seedData.suggestedPrompts,
    miniSparkSeries,
  });
}

module.exports = { getBootstrap };
