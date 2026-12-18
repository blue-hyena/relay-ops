export const dates = Array.from(
  { length: 26 },
  (_, i) => new Date(Date.UTC(2026, 11, 21 + i)),
)
  .filter((d) => d.getUTCDay() % 6 && ![25, 1].includes(d.getUTCDate()))
  .map((d) => d.toISOString().slice(0, 10));
const teams =
  "Nova Field Clear Echo River Silver Urban Moss Stone Ember West Paper Haven Fair Blue Sun Aspen Willow".split(
    " ",
  );
const sectors = ["Labs", "Media", "Studio", "Group"];
const names =
  "Nina Eli Ian Ava Chloe Omar Maya Leo Zara Alex Quinn Elle Kai Miles Ren Vera Ken Luke".split(
    " ",
  );
const surnames =
  "Patel Rivers Cole Park Lee Chen Ford Shah Ruiz Evans Santos James Hill Bell Tan Moon Jones Reed".split(
    " ",
  );
const cases = [
  [
    "Clients wait a week for kickoff",
    "Book a coach within two days",
    "What happens between payment and the welcome call?",
  ],
  [
    "Renewal risks surface too late",
    "Spot stalled accounts before review",
    "What is the first sign a client needs help?",
  ],
  [
    "Teams re-enter every order",
    "Remove duplicate work",
    "Which system should own each order?",
  ],
  [
    "Coaches chase weekly reports",
    "Shorten reporting to one hour",
    "Which figures are routinely missing?",
  ],
  [
    "New prospects wait three days",
    "Respond within one working day",
    "Where do new inquiries wait longest?",
  ],
  [
    "Invoices need manual checks",
    "Catch discrepancies before billing",
    "Which exceptions need a finance review?",
  ],
  [
    "Requests arrive in six channels",
    "Give every request one owner",
    "Who assigns priority today?",
  ],
  [
    "Managers rewrite handoff notes",
    "Standardize the sales handoff",
    "Which promises get lost between teams?",
  ],
];
export function schedule(base) {
  return dates
    .flatMap((day, i) =>
      base.map((r, k) => {
        const id = "RLY" + day.replaceAll("-", "") + (k + 1);
        const [pain, goal, ask] = cases[(i * 3 + k) % cases.length];
        let row = i
          ? [
              teams[i] + " " + sectors[k],
              names[(i * 4 + k) % 18] + " " + surnames[(i * 7 + k) % 18],
              r[2],
              r[3] + i * 200 + k * 500,
              pain,
              goal,
            ]
          : r;
        return {
          id,
          day,
          row,
          ask: i
            ? ask
            : [
                "Who else can approve a proposal?",
                "Who owns the handoff after qualification?",
                "Where do coaches first get stuck?",
                "Which numbers are essential on Friday?",
              ][k],
          start: Date.parse(day + "T" + r[2] + ":00+08:00"),
        };
      }),
    )
    .filter((x) => Object.hasOwn(events, x.id))
    .map((x) => ({ ...x, title: events[x.id] }));
}
export function local(ms) {
  return new Date(ms + 8 * 3600000).toISOString().slice(0, 16);
}
export function liveCalls(base, changes = {}) {
  return schedule(base)
    .map((x) => {
      const changed = changes[x.id];
      if (changed === null) return { ...x, cancelled: true };
      if (
        !Number.isSafeInteger(changed) ||
        changed < 1796083200000 ||
        changed > 1801440000000
      )
        return x;
      const row = [...x.row];
      row[2] = local(changed).slice(11);
      return {
        ...x,
        day: local(changed).slice(0, 10),
        row,
        start: changed,
        moved: changed !== x.start,
      };
    })
    .sort((a, b) => a.start - b.start);
}
export function status(x, now) {
  if (x.cancelled) return "Canceled";
  if (!now) return "Scheduled";
  const m = (x.start - now) / 60000;
  return m <= -30
    ? "Past"
    : m <= 0
      ? "In progress"
      : m <= 60
        ? "In " + Math.ceil(m) + " min"
        : m <= 1440
          ? "In " + Math.ceil(m / 60) + " hr"
          : "Scheduled";
}
export const events = {
  RLY202612211: "Nova Labs · Proposal turnaround with Nina Patel",
  RLY202612233: "Clear Studio | Client onboarding discovery",
  RLY202612284: "River Group | Sales handoff with Eli Bell",
  RLY202612302: "Urban Media · Weekly reporting review",
  RLY202701042: "Stone Media | Renewal planning with Vera Park",
  RLY202701063: "West Studio · First-week onboarding with Maya Patel",
  RLY202701081: "Haven Labs | Lead response times with Kai Hill",
  RLY202701114: "Fair Group · Order entry walkthrough",
  RLY202701132: "Sun Media | Request intake with Leo Jones",
  RLY202701153: "Willow Studio · Billing review with Ken Bell",
};
export function displayDate(x) {
  return new Date(x.start).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    timeZone: "Asia/Manila",
  });
}
