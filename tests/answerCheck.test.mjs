import assert from "node:assert/strict";
import test from "node:test";
import { matchesAnswer } from "../src/lib/answerCheck.ts";

const equivalent = [
  ["Icecream", " ice\t cream "],
  ["ice cream", "ice-cream"],
  ["ice\u2011cream", "ice\u2013cream"],
  ["\u201cice cream\u201d", '"ice-cream"'],
  ["don't", "don\u2019t"],
  ["dont", "don't"],
  ["ready", "'ready'"],
  ["בית ספר", "בית־ספר"],
  ["צה״ל", "צהל"],
];
for (const [left, right] of equivalent) {
  test(`${JSON.stringify(left)} and ${JSON.stringify(right)} match both ways`, () => {
    assert.equal(matchesAnswer(left, right), true);
    assert.equal(matchesAnswer(right, left), true);
  });
}

const different = [
  ["ice creem", "ice cream"],
  ["cream ice", "ice cream"],
  ["walk", "walked"],
  ["can", "cannot"],
  ["ice cream!", "ice cream"],
  ["3+4", "34"],
  ["3\u22124", "34"],
  ["- ' \t", "ice cream"],
  ["", "- ' \t"],
];
for (const [left, right] of different) {
  test(`${JSON.stringify(left)} and ${JSON.stringify(right)} do not match`, () => {
    assert.equal(matchesAnswer(left, right), false);
  });
}

test("verb mode retains the existing tolerance for Hebrew vowel points", () => {
  assert.equal(matchesAnswer("כָּתַב", "כתב", true), true);
  assert.equal(matchesAnswer("כָּתַב", "כותב", true), false);
  assert.equal(matchesAnswer("כָּתַב", "כתב", false), false);
});
