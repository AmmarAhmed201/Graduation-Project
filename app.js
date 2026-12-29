const express = require('express');
const app = express();

//**** Configuration Module
require('dotenv').config();
const configuration = require('./startup/config');

// Fail fast at startup if any secret is missing
configuration.jwtKeys();

//**** Data Base Module : connect() & close()
const db = require('./models/db');
require('./startup/routes')(app);

const port = configuration.port();
db.connect();

app.listen(port, () => console.log(`server start at port: ${port}`));
