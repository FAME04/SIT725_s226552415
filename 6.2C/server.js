const express = require('express');
const { calculateReadingTime } = require('./utils/readingStats');

const app = express();
app.use(express.json());

app.get('/api/reading-time', (req, res) => {
  const words = Number(req.query.words);
  const wpm = req.query.wpm !== undefined ? Number(req.query.wpm) : 200;

  if (req.query.words === undefined || Number.isNaN(words) || Number.isNaN(wpm)) {
    return res.status(400).json({ error: 'Valid numeric query parameters are required.' });
  }

  try {
    const minutes = calculateReadingTime(words, wpm);
    return res.status(200).json({ words, wpm, minutes });
  } catch (err) {
    return res.status(400).json({ error: err.message });
  }
});

if (require.main === module) {
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
}

module.exports = app;
