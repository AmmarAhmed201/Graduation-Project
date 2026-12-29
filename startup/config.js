const config = require("config");

// Read a required secret from the environment and fail fast if it is missing.
function requiredEnv(name) {
  const value = process.env[name];
  if (!value) {
    throw new Error(`FATAL ERROR: ${name} is not defined in the environment.`);
  }
  return value;
}

// Determine JWT keys from the environment file
module.exports.jwtKeys = function () {
  return {
    passengerJwt: requiredEnv("JWTPASSENGER"),
    driverJwt: requiredEnv("JWTDRIVER"),
    adminJwt: requiredEnv("JWTADMIN"),
  };
};

// Port: PORT environment variable first, then the configuration file
module.exports.port = function () {
  const port = process.env.PORT || config.get("port");
  if (!port) {
    throw new Error("FATAL ERROR: port is not defined.");
  }
  return port;
};

// Connection string from the environment file
module.exports.connectionString = function () {
  return requiredEnv("URI");
};
