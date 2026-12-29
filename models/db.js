//*****Modules*****
const mongoose = require('mongoose');
const dbDebugger = require('debug')('app:db');
const uri = require("../startup/config").connectionString();

// Reject query selectors such as {"$ne": null} coming from user input (NoSQL injection)
mongoose.set('sanitizeFilter', true);
mongoose.set('strictQuery', true);

//Opening connection, debugged with app:db
module.exports.connect = () => {
    return mongoose.connect(uri)
    .then(() => dbDebugger('DB connected...'))
    .catch((err) => dbDebugger('DB connection failed!!:\n', err));
}

//Closing connection, debugged with app:db
module.exports.close = () => {
    return mongoose.connection.close()
    .then(() => dbDebugger('DB closed...'))
    .catch((err) => dbDebugger('DB clossing failed!!:\n', err));
}
