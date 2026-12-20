function calculateReadingTime(wordCount, wordsPerMinute = 200) {
  if (typeof wordCount !== 'number' || typeof wordsPerMinute !== 'number') {
    throw new TypeError('Inputs must be numbers');
  }
  if (wordCount < 0 || wordsPerMinute <= 0) {
    throw new RangeError('Word count must be >= 0 and reading speed must be > 0');
  }
  if (wordCount === 0) return 0;
  return Math.ceil(wordCount / wordsPerMinute);
}

module.exports = { calculateReadingTime };
