import { hours, round, signal, money } from "./logic.mjs";
import sample from "./sample.json" with { type: "json" };
export const workflow = "Discovery call briefs",
  client = "Cedar Studio";
export function project(data, s) {
  const revenue = [...data.revenue];
  if (s.invoice === "paid") revenue[revenue.length - 1] += 2.5;
  const clients = data.clients.map((c) =>
    c[0] === client && s.booking !== undefined
      ? [...c.slice(0, 4), s.booking]
      : c,
  );
  const ideas = data.ideas.map((a) =>
    a[0] === workflow && s.minutes !== undefined
      ? [...a.slice(0, 3), s.minutes, ...a.slice(4)]
      : a,
  );
  return { ...data, revenue, clients, ideas };
}
export function run(old, event) {
  const start = performance.now(),
    s = { ...old },
    before = project(sample, old);
  let result = "Applied",
    source,
    action,
    detail;
  switch (event.kind) {
    case "pay":
    case "refund": {
      source = "Revenue";
      action =
        event.kind === "pay" ? "Payment · INV-1042" : "Refund · INV-1042";
      if (event.kind === "pay" && !old.invoice) s.invoice = "paid";
      else if (event.kind === "refund" && old.invoice === "paid")
        s.invoice = "refunded";
      else
        result =
          event.kind === "refund" && !old.invoice ? "Blocked" : "Ignored";
      const amount = (x) => money(x.revenue.at(-1) * 1000);
      detail =
        amount(before) +
        " → " +
        amount(project(sample, s)) +
        (result === "Ignored"
          ? " · Already processed"
          : result === "Blocked"
            ? " · No payment to refund"
            : "");
      break;
    }
    case "booking": {
      if (![1, 0, null].includes(event.count)) throw Error("Invalid booking");
      source = "Client success";
      action =
        client +
        " · " +
        (event.count === 1
          ? "Session booked"
          : event.count === 0
            ? "Booking canceled"
            : "Feed lost");
      const c = before.clients.find((r) => r[0] === client);
      if (c[4] === event.count) result = "Ignored";
      else {
        s.booking = event.count;
        delete s[client];
        delete s["draft:" + client];
        if (s.booking === null) result = "Held";
      }
      detail = signal(c) + " → " + signal([...c.slice(0, 4), event.count]);
      break;
    }
    case "review": {
      source = "Opportunities";
      action = workflow + " · " + event.minutes + " min review";
      const a = before.ideas.find((r) => r[0] === workflow);
      if (
        !Number.isFinite(event.minutes) ||
        event.minutes < 0 ||
        event.minutes > 60
      ) {
        result = "Blocked";
        detail = "Review time must be between 0 and 60 minutes";
        break;
      }
      s.minutes = event.minutes;
      const h = hours(project(sample, s).ideas.find((r) => r[0] === workflow));
      detail = round(hours(a)) + " → " + round(h) + " h/week";
      if (h <= 0) {
        result = "Blocked";
        detail += s["pilot:" + workflow]
          ? " · Pilot removed"
          : " · Pilot ineligible";
        delete s["pilot:" + workflow];
      } else detail += " · " + round(a[5] / h) + " weeks to pay back";
      break;
    }
    case "calendar": {
      if (!event.version || old.version === event.version) return old;
      s.version = event.version;
      source = "Sales";
      action = "Calendar refresh";
      detail = event.message;
      if (event.failed) result = "Held";
      break;
    }
    case "manual": {
      Object.assign(s, event.patch);
      source = "Review";
      action = event.message;
      detail = "Saved locally";
      if (
        event.patch["pilot:" + workflow] &&
        hours(before.ideas.find((a) => a[0] === workflow)) <= 0
      )
        return old;
      if (event.patch[client] && old.booking !== event.expected) return old;
      break;
    }
    default:
      throw Error("Unknown event");
  }
  const entry = {
    source,
    action,
    detail,
    result,
    at: Date.now(),
    ms: Math.round((performance.now() - start) * 100) / 100,
  };
  s.runs = [entry, ...(old.runs || [])].slice(0, 60);
  return s;
}
