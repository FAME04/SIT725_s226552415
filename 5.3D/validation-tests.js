/**
 * SIT725 – 5.3D Validation Tests (MANDATORY TEMPLATE)
 *
 * HOW TO RUN: (Node.js 18+ is required)
 *   1. Start MongoDB
 *   2. Start your server (npm start)
 *   3. node validation-tests.js
 *
 * DO NOT MODIFY:
 *   - Output format (TEST|, SUMMARY|, COVERAGE|)
 *   - test() function signature
 *   - Exit behaviour
 *   - coverageTracker object
 *   - Logging structure
 *
 * YOU MUST:
 *   - Modify makeValidBook() to satisfy your schema rules
 *   - Add sufficient tests to meet coverage requirements
 */

const BASE_URL = process.env.BASE_URL || "http://localhost:3000";
const API_BASE = "/api/books";

// =============================
// INTERNAL STATE (DO NOT MODIFY)
// =============================

const results = [];

const coverageTracker = {
  CREATE_FAIL: 0,
  UPDATE_FAIL: 0,
  TYPE: 0,
  REQUIRED: 0,
  BOUNDARY: 0,
  LENGTH: 0,
  TEMPORAL: 0,
  UNKNOWN_CREATE: 0,
  UNKNOWN_UPDATE: 0,
  IMMUTABLE: 0,
};

// =============================
// OUTPUTS FORMAT (DO NOT MODIFY)
// =============================

function logHeader(uniqueId) {
  console.log("SIT725_VALIDATION_TESTS");
  console.log(`BASE_URL=${BASE_URL}`);
  console.log(`API_BASE=${API_BASE}`);
  console.log(`INFO|Generated uniqueId=${uniqueId}`);
}

function logResult(r) {
  console.log(
    `TEST|${r.id}|${r.name}|${r.method}|${r.path}|expected=${r.expected}|actual=${r.actual}|pass=${r.pass ? "Y" : "N"}`
  );
}

function logSummary() {
  const failed = results.filter(r => !r.pass).length;
  console.log(
    `SUMMARY|pass=${failed === 0 ? "Y" : "N"}|failed=${failed}|total=${results.length}`
  );
  return failed === 0;
}

function logCoverage() {
  console.log(
    `COVERAGE|CREATE_FAIL=${coverageTracker.CREATE_FAIL}` +
    `|UPDATE_FAIL=${coverageTracker.UPDATE_FAIL}` +
    `|TYPE=${coverageTracker.TYPE}` +
    `|REQUIRED=${coverageTracker.REQUIRED}` +
    `|BOUNDARY=${coverageTracker.BOUNDARY}` +
    `|LENGTH=${coverageTracker.LENGTH}` +
    `|TEMPORAL=${coverageTracker.TEMPORAL}` +
    `|UNKNOWN_CREATE=${coverageTracker.UNKNOWN_CREATE}` +
    `|UNKNOWN_UPDATE=${coverageTracker.UNKNOWN_UPDATE}` +
    `|IMMUTABLE=${coverageTracker.IMMUTABLE}`
  );
}

// =============================
// HTTP HELPER
// =============================

async function http(method, path, body) {
  const res = await fetch(`${BASE_URL}${path}`, {
    method,
    headers: { "Content-Type": "application/json" },
    body: body ? JSON.stringify(body) : undefined,
  });

  const text = await res.text();
  return { status: res.status, text };
}

// =============================
// TEST REGISTRATION FUNCTION
// =============================

async function test({ id, name, method, path, expected, body, tags }) {

  const { status } = await http(method, path, body);
  const pass = status === expected;

  const result = { id, name, method, path, expected, actual: status, pass };
  results.push(result);
  logResult(result);

  // treat missing or invalid tags as []
  const safeTags = Array.isArray(tags) ? tags : [];

  safeTags.forEach(tag => {
    if (Object.prototype.hasOwnProperty.call(coverageTracker, tag)) {
      coverageTracker[tag]++;
    }
  });
}

// =============================
// STUDENT MUST MODIFY THESE
// =============================

function makeValidBook(id) {
  return {
    id,
    title: "Valid Title",
    author: "Valid Author",
    year: 2020,
    genre: "Other",
    summary: "Valid summary text that satisfies your rules.",
    price: "9.99"
  };
}

function makeValidUpdate() {
  return {
    title: "Updated Title",
    author: "Updated Author",
    year: 2021,
    genre: "Other",
    summary: "Updated summary text.",
    price: "10.50"
  };
}

// =============================
// REQUIRED BASE TESTS (DO NOT REMOVE)
// =============================

async function run() {

  const uniqueId = `b${Date.now()}`;
  logHeader(uniqueId);

  const createPath = API_BASE;
  const updatePath = (id) => `${API_BASE}/${id}`;

  // ---- T01 Valid CREATE ----
  await test({
    id: "T01",
    name: "Valid create",
    method: "POST",
    path: createPath,
    expected: 201,
    body: makeValidBook(uniqueId),
    tags: []
  });

  // ---- T02 Duplicate ID ----
  await test({
    id: "T02",
    name: "Duplicate ID",
    method: "POST",
    path: createPath,
    expected: 409,
    body: makeValidBook(uniqueId),
    tags: ["CREATE_FAIL"]
  });

  // ---- T03 Immutable ID ----
  await test({
    id: "T03",
    name: "Immutable ID on update",
    method: "PUT",
    path: updatePath(uniqueId),
    expected: 400,
    body: { ...makeValidUpdate(), id: "b999" },
    tags: ["UPDATE_FAIL", "IMMUTABLE"]
  });

  // ---- T04 Unknown field CREATE ----
  await test({
    id: "T04",
    name: "Unknown field CREATE",
    method: "POST",
    path: createPath,
    expected: 400,
    body: { ...makeValidBook(`b${Date.now()+1}`), hack: true },
    tags: ["CREATE_FAIL", "UNKNOWN_CREATE"]
  });

  // ---- T05 Unknown field UPDATE ----
  await test({
    id: "T05",
    name: "Unknown field UPDATE",
    method: "PUT",
    path: updatePath(uniqueId),
    expected: 400,
    body: { ...makeValidUpdate(), hack: true },
    tags: ["UPDATE_FAIL", "UNKNOWN_UPDATE"]
  });

  // =====================================
  // STUDENTS MUST ADD ADDITIONAL TESTS
  // =====================================
  //
  // Add tests covering:
  // - REQUIRED
  // - TYPE
  // - BOUNDARY
  // - LENGTH
  // - TEMPORAL
  // - UPDATE_FAIL
  //
  // Each test must include appropriate tags.
  //

  // =====================================
  // ADDITIONAL COVERAGE TESTS (T06 - T23)
  // =====================================

  // ---- T06 Missing required field (title) on CREATE ----
  const missingTitle = makeValidBook(`b${Date.now() + 2}`);
  delete missingTitle.title;
  await test({
    id: "T06",
    name: "Missing required title CREATE",
    method: "POST",
    path: createPath,
    expected: 400,
    body: missingTitle,
    tags: ["CREATE_FAIL", "REQUIRED"],
  });

  // ---- T07 Missing required field (price) on CREATE ----
  const missingPrice = makeValidBook(`b${Date.now() + 3}`);
  delete missingPrice.price;
  await test({
    id: "T07",
    name: "Missing required price CREATE",
    method: "POST",
    path: createPath,
    expected: 400,
    body: missingPrice,
    tags: ["CREATE_FAIL", "REQUIRED"],
  });

  // ---- T08 Null required field (author) on UPDATE ----
  await test({
    id: "T08",
    name: "Null author on UPDATE",
    method: "PUT",
    path: updatePath(uniqueId),
    expected: 400,
    body: { ...makeValidUpdate(), author: null },
    tags: ["UPDATE_FAIL", "REQUIRED"],
  });

  // ---- T09 Invalid type for year (string) on CREATE ----
  await test({
    id: "T09",
    name: "String year type CREATE",
    method: "POST",
    path: createPath,
    expected: 400,
    body: { ...makeValidBook(`b${Date.now() + 4}`), year: "2020" },
    tags: ["CREATE_FAIL", "TYPE"],
  });

  // ---- T10 Invalid type for title (number) on CREATE ----
  await test({
    id: "T10",
    name: "Numeric title type CREATE",
    method: "POST",
    path: createPath,
    expected: 400,
    body: { ...makeValidBook(`b${Date.now() + 5}`), title: 12345 },
    tags: ["CREATE_FAIL", "TYPE"],
  });

  // ---- T11 Invalid type for price (boolean) on UPDATE ----
  await test({
    id: "T11",
    name: "Boolean price type UPDATE",
    method: "PUT",
    path: updatePath(uniqueId),
    expected: 400,
    body: { ...makeValidUpdate(), price: true },
    tags: ["UPDATE_FAIL", "TYPE"],
  });

  // ---- T12 Invalid enum value for genre on CREATE ----
  await test({
    id: "T12",
    name: "Invalid genre enum CREATE",
    method: "POST",
    path: createPath,
    expected: 400,
    body: { ...makeValidBook(`b${Date.now() + 6}`), genre: "InvalidGenre" },
    tags: ["CREATE_FAIL", "TYPE"],
  });

  // ---- T13 ID length violation (too short) on CREATE ----
  await test({
    id: "T13",
    name: "ID below min length CREATE",
    method: "POST",
    path: createPath,
    expected: 400,
    body: makeValidBook("x"),
    tags: ["CREATE_FAIL", "LENGTH"],
  });

  // ---- T14 Title length violation (too short) on CREATE ----
  await test({
    id: "T14",
    name: "Title below min length CREATE",
    method: "POST",
    path: createPath,
    expected: 400,
    body: { ...makeValidBook(`b${Date.now() + 7}`), title: "A" },
    tags: ["CREATE_FAIL", "LENGTH"],
  });

  // ---- T15 Author length violation (exceeds max) on CREATE ----
  await test({
    id: "T15",
    name: "Author above max length CREATE",
    method: "POST",
    path: createPath,
    expected: 400,
    body: { ...makeValidBook(`b${Date.now() + 8}`), author: "A".repeat(101) },
    tags: ["CREATE_FAIL", "LENGTH"],
  });

  // ---- T16 Summary length violation (too short) on UPDATE ----
  await test({
    id: "T16",
    name: "Summary below min length UPDATE",
    method: "PUT",
    path: updatePath(uniqueId),
    expected: 400,
    body: { ...makeValidUpdate(), summary: "Too short" },
    tags: ["UPDATE_FAIL", "LENGTH"],
  });

  // ---- T17 Price lower boundary violation on CREATE ----
  await test({
    id: "T17",
    name: "Price below 0.01 boundary CREATE",
    method: "POST",
    path: createPath,
    expected: 400,
    body: { ...makeValidBook(`b${Date.now() + 9}`), price: "0.00" },
    tags: ["CREATE_FAIL", "BOUNDARY"],
  });

  // ---- T18 Price upper boundary violation on UPDATE ----
  await test({
    id: "T18",
    name: "Price above 9999.99 boundary UPDATE",
    method: "PUT",
    path: updatePath(uniqueId),
    expected: 400,
    body: { ...makeValidUpdate(), price: "10000.00" },
    tags: ["UPDATE_FAIL", "BOUNDARY"],
  });

  // ---- T19 Year lower boundary violation on CREATE ----
  await test({
    id: "T19",
    name: "Year below 1450 boundary CREATE",
    method: "POST",
    path: createPath,
    expected: 400,
    body: { ...makeValidBook(`b${Date.now() + 10}`), year: 1400 },
    tags: ["CREATE_FAIL", "BOUNDARY"],
  });

  // ---- T20 Year temporal violation (future year) on CREATE ----
  await test({
    id: "T20",
    name: "Future year temporal CREATE",
    method: "POST",
    path: createPath,
    expected: 400,
    body: { ...makeValidBook(`b${Date.now() + 11}`), year: new Date().getFullYear() + 1 },
    tags: ["CREATE_FAIL", "TEMPORAL"],
  });

  // ---- T21 Year temporal violation (future year) on UPDATE ----
  await test({
    id: "T21",
    name: "Future year temporal UPDATE",
    method: "PUT",
    path: updatePath(uniqueId),
    expected: 400,
    body: { ...makeValidUpdate(), year: new Date().getFullYear() + 5 },
    tags: ["UPDATE_FAIL", "TEMPORAL"],
  });

  // ---- T22 Valid UPDATE ----
  await test({
    id: "T22",
    name: "Valid update",
    method: "PUT",
    path: updatePath(uniqueId),
    expected: 200,
    body: makeValidUpdate(),
    tags: [],
  });

  // ---- T23 Update non-existent book ----
  await test({
    id: "T23",
    name: "Update non-existent ID",
    method: "PUT",
    path: updatePath("nonexistent_book_id_999"),
    expected: 404,
    body: makeValidUpdate(),
    tags: ["UPDATE_FAIL"],
  });

  const pass = logSummary();
  logCoverage();

  process.exit(pass ? 0 : 1);
}

run().catch(err => {
  console.error("ERROR", err);
  process.exit(2);
});