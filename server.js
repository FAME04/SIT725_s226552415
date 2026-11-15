
const express = require('express');

const app = express();
const PORT = 3000;

app.use(express.static('public'));

app.get('/hello', (req, res) => {
    res.send('Hello! Express server is working.');
});

app.get('/add', (req, res) => {
    const num1 = Number(req.query.num1);
    const num2 = Number(req.query.num2);

    if (
        req.query.num1 === undefined ||
        req.query.num2 === undefined ||
        !Number.isFinite(num1) ||
        !Number.isFinite(num2)
    ) {
        return res.status(400).json({
            error: 'Please provide two valid numbers.'
        });
    }

    const result = num1 + num2;

    res.json({
        num1: num1,
        num2: num2,
        result: result
    });
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
