import test from "node:test";
import assert from "node:assert/strict";
import { signal, brief, validate, hours, band } from "../app/logic.mjs";
import sample from "../app/sample.json" with { type: "json" };
test("no feed and no appointment produce different decisions", () => {
  assert.deepEqual(sample.clients.map(signal), [
    "Booking overdue",
    "Calendar unavailable",
    "No next session",
    "Booking due soon",
    "On track",
    "On track",
  ]);
  assert.equal(signal(["A", "B", 7, false, 0]), "Booking due soon");
  assert.equal(band(7), "0–7 days");
});
test("brief evidence cannot cross accounts or omit a source", () => {
  const [a, b, , d] = sample.sales.map(brief);
  assert.ok(a.valid);
  assert.ok(!d.valid);
  assert.ok(!validate(a.points, b.evidence));
  assert.ok(!validate(a.points.slice(1), a.evidence));
});
test("subtract review and maintenance even for losing proposals", () => {
  assert.equal(hours(sample.ideas[0]), 4.5);
  assert.equal(hours(["A", 20, 5, 5, 60]), -1);
});
