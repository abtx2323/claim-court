const test = require("node:test");
const assert = require("node:assert/strict");
const { verdictFor, makeReview } = require("./review.js");

test("a missing or blank source always yields Unverified", () => {
  for (const source of ["", "  ", null, undefined]) {
    for (const assessment of ["supports", "contradicts", "unsure", undefined]) {
      assert.equal(verdictFor(source, assessment), "Unverified");
    }
  }
});

test("a source and explicit assessment determine the verdict", () => {
  assert.equal(verdictFor("Study reference", "supports"), "Supported");
  assert.equal(verdictFor("Study reference", "contradicts"), "Disputed");
  assert.equal(verdictFor("Study reference", "unsure"), "Unverified");
  assert.equal(verdictFor("Study reference", "unexpected"), "Unverified");
});

test("review records the source without claiming to have checked it", () => {
  const review = makeReview("A test claim", "  My source  ", "supports");
  assert.equal(review.source, "My source");
  assert.equal(review.verdict, "Supported");
  assert.match(review.sourceCheck, /have not been checked/);
  assert.throws(() => makeReview("  "), /enter a claim/);
});
