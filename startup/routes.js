// Import Modules
const express = require("express");
const morgan = require("morgan");
const helmet = require("helmet");
const { rateLimit } = require("express-rate-limit");

// Import Middlewares
const error = require("../middlewares/error");

// Import Routes
const stationRoute = require('../routes/stations');
const linesRoute = require('../routes/lines');

module.exports = function (app) {
    // Security headers and no "X-Powered-By: Express"
    app.disable("x-powered-by");
    app.use(helmet());

    // Basic rate limit for the API: 100 requests per 15 minutes per IP
    app.use("/api", rateLimit({ windowMs: 15 * 60 * 1000, limit: 100, standardHeaders: true, legacyHeaders: false }));

    // Parse bodies with a small size limit
    app.use(express.json({ limit: "10kb" }));
    app.use(express.urlencoded({ extended: false, limit: "10kb" }));

    // Request logging in development mode only
    if (app.get('env') === 'development') {
        app.use(morgan("tiny"));
    }

    // Apply Routes
    app.use("/api/user", stationRoute);
    app.use("/api/user", linesRoute);

    // Unknown routes, then the error handler (must be last)
    app.use((req, res) => res.status(404).send("Not found."));
    app.use(error);
};
