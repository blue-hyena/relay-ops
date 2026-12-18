import { schedule } from "../app/calendar.mjs";
import { brief } from "../app/logic.mjs";
import sample from "../app/sample.json" with { type: "json" };
import { writeFileSync } from "node:fs";
function escape(s) {
  return s
    .replaceAll("\\", "\\\\")
    .replaceAll("\n", "\\n")
    .replaceAll(",", "\\,")
    .replaceAll(";", "\\;");
}
function fold(s) {
  let out = "",
    n = 0;
  for (let c of s) {
    const k = Buffer.byteLength(c);
    if (k + n > 73) {
      out += "\r\n ";
      n = 1;
    }
    out += c;
    n += k;
  }
  return out;
}
function utc(ms) {
  return new Date(ms).toISOString().replace(/[-:]/g, "").slice(0, 15) + "Z";
}
let lines = [
  "BEGIN:VCALENDAR",
  "VERSION:2.0",
  "PRODID:-//Relay//Demo//EN",
  "CALSCALE:GREGORIAN",
];
for (const { id, start, row, ask, title } of schedule(sample.sales)) {
  const b = brief(row);
  const description = [
    "RELAY • SYNTHETIC DEMO • " + id,
    "",
    b.evidence.CRM.replace(row[2] + " PHT · ", ""),
    "Current challenge — " + row[4],
    "Goal — " + (row[5] || "Missing. Verify manually before approval."),
    "",
    "Discovery questions",
    ask,
    ...b.questions.slice(1),
    "",
    "Open this brief",
    "https://relay-ops-blue-hyena.vercel.app/?call=" + id,
  ].join("\n");
  lines.push(
    "BEGIN:VEVENT",
    "UID:" + id + "@relay-ops-blue-hyena.vercel.app",
    "DTSTAMP:20261218T180000Z",
    "DTSTART:" + utc(start),
    "DTEND:" + utc(start + 1800000),
    "TRANSP:TRANSPARENT",
    "CLASS:PRIVATE",
    "SUMMARY:" + escape(title),
    "DESCRIPTION:" + escape(description),
    "END:VEVENT",
  );
}
lines.push("END:VCALENDAR", "");
writeFileSync("docs/Relay.ics", lines.map(fold).join("\r\n"));
