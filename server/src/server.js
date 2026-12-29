const app = require("./app");
const { connectDB } = require("./config/db");
const { port } = require("./config/env");

connectDB()
  .then(() => {
    app.listen(port, () => {
      console.log(`InsightAI API server running on http://localhost:${port}`);
    });
  })
  .catch((err) => {
    console.error("Failed to connect to MongoDB:", err.message);
    console.error("Check MONGODB_URI in your .env file and make sure MongoDB is running.");
    process.exit(1);
  });
