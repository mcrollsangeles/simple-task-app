const express = require('express');
const app = express();
const bodyparser = require('body-parser');
const cors = require('cors');

const db = require('./database');
const routes = require('./routes');

// Middleware
app.use(cors());
app.use(bodyparser.json());

// Routes
app.use(routes);

// Global error handler
app.use((err, req, res, next) => {
    console.log(err);
    res.status(err.status || 500).json({ error: err.message || 'Something went wrong!' });
});

app.listen(3322, () => console.log('server started at 3322'));