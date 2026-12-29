const jwt = require("jsonwebtoken");
const { jwtKeys } = require("../startup/config");

// Allow the request only with a valid admin token in the "x-auth-token" header
module.exports.adminOnly = function (req, res, next) {
  const token = req.header("x-auth-token");
  if (!token) return res.status(401).send("Access denied. No token provided.");
  try {
    req.admin = jwt.verify(token, jwtKeys().adminJwt, { algorithms: ["HS256"] });
    next();
  } catch (err) {
    res.status(401).send("Invalid token.");
  }
};
