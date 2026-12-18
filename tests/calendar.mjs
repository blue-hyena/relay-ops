import test from "node:test";
import assert from "node:assert/strict";
import { liveCalls, status } from "../app/calendar.mjs";
import sample from "../app/sample.json" with { type: "json" };
test("Ten agenda-specific briefs on distinct Manila dates", () => {
  const calls = liveCalls(sample.sales);
  assert.equal(calls.length, 10);
  assert.equal(new Set(calls.map((x) => x.day)).size, 10);
  for (const x of calls)
    assert.ok(x.title.includes(x.row[0]) && !x.title.includes("RLY"));
});
test("A move preserves identity and a cancellation remains visible", () => {
  const [first, last] = liveCalls(sample.sales);
  const t = Date.parse("2027-01-14T23:30:00+08:00");
  const calls = liveCalls(sample.sales, { [first.id]: t, [last.id]: null });
  const moved = calls.find((x) => x.id === first.id);
  assert.equal(moved.row[2], "23:30");
  assert.equal(moved.day, "2027-01-14");
  assert.ok(moved.moved);
  assert.equal(status(calls[0], t), "Canceled");
  assert.equal(status(moved, t), "In progress");
});
