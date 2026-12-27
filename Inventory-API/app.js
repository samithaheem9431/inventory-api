
const express = require('express');
const app = express();

app.use(express.json());

// Q1(a): Health endpoint
app.get('/health', (req, res) => {
    res.status(200).json({
        status: 'running'
    });
});

// Q1(b): Stock endpoint
app.post('/stock', (req, res) => {
    const { quantity, sold } = req.body || {};

    if (
        !Number.isInteger(quantity) ||
        !Number.isInteger(sold) ||
        quantity < 0 ||
        sold < 0 ||
        sold > quantity
    ) {
        return res.status(400).json({
            error: 'Invalid input'
        });
    }

    res.status(200).json({
        remaining: quantity - sold
    });
});

module.exports = app;
