const winston = require("winston");

// Last error handler: log the details, return a generic message to the client
module.exports = function (err, req, res, next) {
  if (err.type === "entity.too.large") return res.status(413).send("Request body too large.");
  if (err.type === "entity.parse.failed") return res.status(400).send("Invalid JSON.");
  winston.error(err.message, err);
  res.status(500).send("something failed");
};
