const { expect } = require('chai');
const http = require('http');
const app = require('../server');
const { calculateReadingTime } = require('../utils/readingStats');

describe('Reading Time Backend Tests', function () {
  // --- Calculation Function Tests ---
  describe('calculateReadingTime()', function () {
    it('should return correct rounded-up minutes for valid input', function () {
      expect(calculateReadingTime(450, 200)).to.equal(3);
    });

    it('should return 0 when word count is 0 (edge case)', function () {
      expect(calculateReadingTime(0, 200)).to.equal(0);
    });

    it('should throw a RangeError for negative word count (invalid)', function () {
      expect(() => calculateReadingTime(-50, 200)).to.throw(RangeError);
    });
  });

  // --- REST API Endpoint Tests ---
  describe('GET /api/reading-time', function () {
    let server;
    let baseUrl;

    before(function (done) {
      server = http.createServer(app);
      server.listen(0, function () {
        const { port } = server.address();
        baseUrl = `http://127.0.0.1:${port}`;
        done();
      });
    });

    after(function (done) {
      server.close(done);
    });

    it('should return 200 and calculated minutes for valid query params', async function () {
      const res = await fetch(`${baseUrl}/api/reading-time?words=1000&wpm=250`);
      const body = await res.json();
      expect(res.status).to.equal(200);
      expect(body).to.deep.equal({ words: 1000, wpm: 250, minutes: 4 });
    });

    it('should return 400 when words parameter is missing (invalid)', async function () {
      const res = await fetch(`${baseUrl}/api/reading-time`);
      const body = await res.json();
      expect(res.status).to.equal(400);
      expect(body).to.have.property('error');
    });

    it('should return 400 when wpm is 0 (edge case)', async function () {
      const res = await fetch(`${baseUrl}/api/reading-time?words=500&wpm=0`);
      const body = await res.json();
      expect(res.status).to.equal(400);
      expect(body).to.have.property('error');
    });
  });
});
