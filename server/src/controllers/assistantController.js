const { answerQuestion } = require("../services/assistantService");

function ask(req, res) {
  const { dataset, question } = req.body || {};
  if (!question || typeof question !== "string") {
    res.status(400);
    throw new Error("Request body must include a 'question' string.");
  }
  res.json(answerQuestion(dataset ?? null, question));
}

module.exports = { ask };
