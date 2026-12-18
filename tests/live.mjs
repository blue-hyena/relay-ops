import test from "node:test";
import assert from "node:assert/strict";
import { run, project, workflow, client } from "../app/engine.mjs";
import data from "../app/sample.json" with { type: "json" };
test("payment replay and out-of-order refund", () => {
  let s = run({}, { kind: "refund" });
  assert.equal(s.runs[0].result, "Blocked");
  for (const kind of ["pay", "pay", "refund", "pay"]) s = run(s, { kind });
  assert.equal(s.invoice, "refunded");
  assert.equal(project(data, s).revenue.at(-1), 79);
  assert.deepEqual(
    s.runs.slice(0, 4).map((x) => x.result),
    ["Ignored", "Applied", "Ignored", "Applied"],
  );
});
test("booking invalidates a prior decision and rejects a stale approval", () => {
  const s = run(
    { [client]: "Draft approved" },
    { kind: "booking", count: null },
  );
  assert.equal(s[client], undefined);
  assert.equal(s.runs[0].result, "Held");
  assert.equal(
    run(s, { kind: "manual", patch: { [client]: "Draft approved" } }),
    s,
  );
});
test("failed pilot cannot reselect itself", () => {
  const k = "pilot:" + workflow;
  const s = run({ [k]: true }, { kind: "review", minutes: 3 });
  assert.equal(s[k], undefined);
  assert.equal(run(s, { kind: "review", minutes: 1.5 })[k], undefined);
});
test("refresh deduplicates and history is bounded", () => {
  let s = {};
  for (let i = 1; i <= 70; i++)
    s = run(s, { kind: "calendar", version: i, message: "sync" });
  assert.equal(s.runs.length, 60);
  assert.equal(run(s, { kind: "calendar", version: 70 }), s);
});
