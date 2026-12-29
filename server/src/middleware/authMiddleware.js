const jwt = require("jsonwebtoken");
const { jwtSecret } = require("../config/env");

function attachUser(req, res, next) {
  const header = req.headers.authorization;
  if (header?.startsWith("Bearer ")) {
    try {
      req.user = jwt.verify(header.slice(7), jwtSecret);
    } catch {
      // invalid/expired token - proceed unauthenticated
    }
  }
  next();
}

function requireAuth(req, res, next) {
  if (!req.user) {
    res.status(401);
    return next(new Error("Not authenticated. Please sign in."));
  }
  next();
}

module.exports = { attachUser, requireAuth };
