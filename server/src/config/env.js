require("dotenv").config();

module.exports = {
  port: process.env.PORT || 5000,
  nodeEnv: process.env.NODE_ENV || "development",
  clientOrigin: process.env.CLIENT_ORIGIN || "http://localhost:5173",
  maxUploadSizeBytes: 10 * 1024 * 1024, // 10 MB
  mongoUri: process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/insightai",
  jwtSecret: process.env.JWT_SECRET || "dev_insecure_secret_change_me",
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || "7d",
};
