// Age bands adapted from founder-customer-onboarding-os risk.py, 5d86dda.
export function band(days, target = 14) {
  if (days == null) return "Unknown";
  return days <= 7
    ? "0–7 days"
    : days <= target
      ? "8–14 days"
      : days <= target * 2
        ? "15–28 days"
        : "Over 28 days";
}
export function signal([, , days, started, next]) {
  if (next == null) return "Calendar unavailable";
  if (next > 0) return "On track";
  if (started) return "No next session";
  return days > 7
    ? "Booking overdue"
    : days >= 6
      ? "Booking due soon"
      : "On track";
}
export const hours = ([, count, manual, review, maintenance]) =>
  (count * (manual - review) - maintenance) / 60;
export const money = (n) => "$" + n.toLocaleString("en-US");
export const round = (n) => Number(n.toFixed(1));
// Adapted from meeting-prep-agent critic.py 6c12527. Only include cited facts from this call.
export function brief(row) {
  const [company, contact, time, value, pain, goal] = row;
  const evidence = {
    CRM: company + " · " + contact + " · " + time + " PHT · " + money(value),
    Note: pain,
    Email: goal,
  };
  const points = [
    ["CRM", evidence.CRM],
    ["Note", pain],
    ["Email", goal],
  ];
  return {
    evidence,
    points,
    questions: [
      "Walk me through the last time this happened.",
      "How much team time does this take each week?",
      goal
        ? "How will you measure progress toward that goal?"
        : "What would a good outcome look like?",
    ],
    valid: validate(points, evidence),
  };
}
export function validate(points, evidence) {
  return (
    points.length === 3 &&
    new Set(points.map((p) => p[0])).size === 3 &&
    points.every(
      ([id, fact]) =>
        Object.hasOwn(evidence, id) && fact?.trim() && fact === evidence[id],
    ) &&
    points
      .map((p) => p[1])
      .join(" ")
      .trim()
      .split(/\s+/).length <= 90
  );
}
