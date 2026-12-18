"use client";
import { useState, useEffect } from "react";
import {
  IconLayoutDashboard,
  IconPhoneCall,
  IconUsers,
  IconBolt,
  IconBook2,
  IconChevronRight,
  IconCalendarEvent,
  IconDownload,
  IconRefresh,
  IconCurrencyDollar,
  IconBriefcase,
  IconClock,
  IconArrowUpRight,
  IconAlertTriangle,
  IconCalendarOff,
  IconCircleCheck,
  IconX,
  IconMenu2,
  IconPlus,
  IconCopy,
  IconArrowRight,
  IconLayersIntersect,
  IconDatabase,
  IconHistory,
  IconNotes,
  IconListCheck,
  IconPrinter,
} from "@tabler/icons-react";
import { useSchedule } from "./feed";
import { liveCalls, displayDate, status } from "./calendar.mjs";
import { round, money, signal, band, hours, brief } from "./logic.mjs";
import { titles } from "./guides.mjs";
import { run, project } from "./engine.mjs";
import Controls, { Runs } from "./controls";
import Guide from "./guide";
let icons = [
  IconLayoutDashboard,
  IconPhoneCall,
  IconUsers,
  IconBolt,
  IconBook2,
];
const colors = ["cyan", "purple", "orange", "blue"];
function Chart({ data }) {
  const [n, set] = useState(12),
    [hover, H] = useState(null);
  const plot = (a) =>
    a.slice(-n).map((v, i) => [(i * 560) / (n - 1), 188 - v * 2, v]);
  function path(a) {
    return a
      .map(([x, y], i) =>
        i
          ? "C" +
            [
              (x + a[i - 1][0]) / 2,
              a[i - 1][1],
              (x + a[i - 1][0]) / 2,
              y,
              x,
              y,
            ].join(" ")
          : "M0 " + y,
      )
      .join(" ");
  }
  let a = plot(data.revenue),
    b = plot(data.prior),
    date = (i) =>
      new Date(Date.UTC(2026, 11, 14 - (n - 1 - i) * 7)).toLocaleDateString(
        "en-US",
        { month: "short", day: "numeric", timeZone: "UTC" },
      );
  return (
    <section className="panel chart">
      <div className="spread">
        <h2>Weekly revenue</h2>
        <select
          aria-label="Revenue window"
          value={n}
          onChange={(e) => {
            set(+e.target.value);
            H(null);
          }}
        >
          {[4, 8, 12].map((k) => (
            <option key={k} value={k}>
              Last {k} weeks
            </option>
          ))}
        </select>
      </div>
      <div className="legend">
        <i />
        Current period <i />
        Prior-year period
      </div>
      <div className="plot" onMouseLeave={() => H(null)}>
        <svg
          viewBox="0 0 560 188"
          preserveAspectRatio="none"
          width="100%"
          height="100%"
        >
          <defs>
            <linearGradient id="fill" x2="0" y2="1">
              <stop stopColor="#21b5a3" stopOpacity=".24" />
              <stop offset="1" stopColor="#21b5a3" stopOpacity=".01" />
            </linearGradient>
          </defs>
          {[0, 20, 40, 60, 80].map((y) => (
            <path
              key={y}
              d={"M0 " + (188 - 2 * y) + "h560"}
              stroke="#e2e8ec"
              strokeDasharray="4 4"
            />
          ))}
          <path d={path(a) + " L560 188 H0Z"} fill="url(#fill)" />
          <path
            d={path(b)}
            fill="none"
            stroke="#a097ed"
            strokeWidth="2.4"
            strokeDasharray="6 5"
          />
          <path d={path(a)} fill="none" stroke="#079987" strokeWidth="3" />
          {a.map(([x, y], i) => (
            <circle
              key={i}
              cx={x}
              cy={y}
              r={hover === i || i === n - 1 ? 5 : 3}
              fill="white"
              stroke="#079987"
              strokeWidth="2"
            />
          ))}
        </svg>
        {[0, 20, 40, 60, 80].map((y) => (
          <span key={y} style={{ bottom: (y / 94) * 100 + "%", left: -44 }}>
            ${y}k
          </span>
        ))}
        {a.map(([x, y, v], i) => (
          <div key={i}>
            <button
              aria-label={date(i) + " $" + v + "k"}
              onFocus={() => H(i)}
              onBlur={() => H(null)}
              onMouseEnter={() => H(i)}
              style={{ left: x / 5.6 + "%", width: 100 / n + "%" }}
            />
            {(n === 4 || i % 2 === 0 || i === n - 1) && (
              <em style={{ left: x / 5.6 + "%" }}>{date(i)}</em>
            )}
          </div>
        ))}
        {hover !== null && (
          <aside style={{ left: Math.min(75, (hover * 100) / (n - 1)) + "%" }}>
            {date(hover)} · ${a[hover][2]}k<br />
            Prior year · ${b[hover][2]}k
          </aside>
        )}
      </div>
    </section>
  );
}
function Metric({ i, name, value, note, points }) {
  let Icon = [IconCurrencyDollar, IconBriefcase, IconUsers, IconClock][i];
  return (
    <div className={"panel metric " + colors[i]}>
      <div className="line">
        <span className="ico">
          <Icon />
        </span>
        {name}
      </div>
      <strong>{value}</strong>
      <div className="muted">{note}</div>
      <svg viewBox="0 0 80 42">
        <polyline
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinejoin="round"
          points={points
            .map((n, j) =>
              [
                (j * 78) / (points.length - 1) + 1,
                40 - (n * 37) / Math.max(...points),
              ].join(","),
            )
            .join(" ")}
        />
      </svg>
    </div>
  );
}
export default function Workspace({ data: base, online }) {
  const [consoleMode, setMode] = useState(false);
  let [page, P] = useState(0),
    [state, S] = useState({}),
    [index, I] = useState(0),
    [dialog, D] = useState(""),
    [menu, M] = useState(false),
    [tab, T] = useState(0),
    [toast, N] = useState(""),
    [draft, E] = useState(""),
    [filter, F] = useState("All");
  const storageKey = "relay-v1";
  function read() {
    return JSON.parse(localStorage.getItem(storageKey)) || {};
  }
  useEffect(() => {
    setMode(new URLSearchParams(location.search).get("demo") === "controls");
    function receive(e) {
      if (e && e.key !== storageKey) return;
      try {
        S(read());
        if (e && e.newValue === null) go(0);
        else if (
          e &&
          JSON.parse(e.newValue)?.runs?.[0]?.source === "Client success"
        ) {
          E("");
          F("All");
        }
      } catch {
        N("Browser storage unavailable");
      }
    }
    receive();
    window.addEventListener("storage", receive);
    return () => window.removeEventListener("storage", receive);
  }, []);
  function send(event) {
    function commit() {
      try {
        const old = read();
        if (event.kind === "reset") {
          localStorage.removeItem(storageKey);
          S({});
          go(0);
          N("Demo restored");
          return;
        }
        const next = run(old, event);
        if (next === old) {
          if (event.kind === "manual") N("Record changed. Review again.");
          return;
        }
        localStorage.setItem(storageKey, JSON.stringify(next));
        S(next);
        if (event.kind === "manual") N(event.message);
      } catch {
        N("Could not save. Check browser storage.");
      }
    }
    if (navigator.locks) return navigator.locks.request(storageKey, commit);
    commit();
  }
  const data = project(base, state);
  useEffect(() => {
    if (!toast) return;
    let id = setTimeout(() => N(""), 2800);
    return () => clearTimeout(id);
  }, [toast]);
  useEffect(() => {
    function esc(e) {
      if (e.key === "Escape") {
        D("");
        M(false);
      }
    }
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, []);
  function save(p, msg) {
    send({ kind: "manual", patch: p, message: msg, expected: state.booking });
  }
  function go(p, i = 0) {
    if (p === 1) selectCall(calls[i].id);
    simulateGap(false);
    P(p);
    I(i);
    E("");
    M(false);
    D("");
    T(0);
    F("All");
    window.scrollTo(0, 0);
  }
  const { revenue, clients } = data;
  const { changes, label, now, version } = useSchedule();
  useEffect(() => {
    if (!version) return;
    const failed = version === "offline";
    send({
      kind: "calendar",
      version,
      failed,
      message: failed
        ? "Schedule unavailable · Check Calendar"
        : Object.values(changes).filter((x) => x !== null).length +
          " scheduled · " +
          label,
    });
  }, [version]);
  const calls = liveCalls(data.sales, changes);
  const [focus, selectCall] = useState(""),
    [simulate, simulateGap] = useState(false);
  useEffect(() => {
    const id = new URLSearchParams(location.search).get("call");
    if (id && calls.some((x) => x.id === id)) {
      selectCall(id);
      P(1);
    }
  }, []);
  const current = calls.find((x) => x.id === focus) || calls[0];
  const sales = calls.map((x) => x.row),
    when = (r) => calls[sales.indexOf(r)],
    key = (x) => "brief:" + x.id + ":" + x.start;
  const included = calls.filter((x) => !x.cancelled);
  const ideas = [...data.ideas, ...(state.added || [])].sort(
    (a, b) => hours(b) - hours(a),
  );
  let active = clients.filter((c) => signal(c) !== "On track" && !state[c[0]]),
    pipeline = included.reduce((s, x) => s + x.row[3], 0),
    potential = ideas.reduce((s, r) => s + Math.max(0, hours(r)), 0);
  let ready = (r) =>
    when(r).cancelled
      ? "Canceled"
      : state[key(when(r))] ||
        (brief(r).valid ? "Needs review" : "Missing evidence");
  function exportData() {
    const rows = [
      ["Metric", "Value"],
      ["Week ending", "2026-12-14"],
      ["Weekly revenue USD", revenue.at(-1) * 1000],
      ["Scheduled pipeline USD", pipeline],
      ["Client checks open", active.length],
      ["Estimated hours per week", round(potential)],
      ["Pilots selected", ideas.filter((x) => state["pilot:" + x[0]]).length],
      ["Data", "Synthetic"],
    ];
    let a = document.createElement("a");
    a.href = URL.createObjectURL(
      new Blob([rows.map((r) => r.join(",")).join("\n")], { type: "text/csv" }),
    );
    a.download = "Relay-weekly-summary.csv";
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 500);
  }
  function callTable() {
    return (
      <section className="panel calls">
        <div className="spread">
          <h2>Discovery schedule</h2>
          <button className="link" onClick={() => go(1)}>
            View all calls <IconArrowRight />
          </button>
        </div>
        <div className="scroll">
          <table>
            <thead>
              <tr>
                {[
                  "Company",
                  "Contact",
                  "Date & time (PHT)",
                  "Deal value",
                  "Brief status",
                  "",
                ].map((x) => (
                  <th key={x}>{x}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {sales.slice(0, 4).map((r, i) => (
                <tr key={r[0]} onClick={() => go(1, i)}>
                  <td>
                    <button className="company">
                      <span className={"avatar " + colors[i]}>{r[0][0]}</span>
                      {r[0]}
                    </button>
                  </td>
                  <td>{r[1]}</td>
                  <td>
                    {displayDate(when(r))} · {r[2]}
                  </td>
                  <td>{money(r[3])}</td>
                  <td>
                    <span
                      className={
                        "badge2 " +
                        (ready(r) === "Ready"
                          ? "cyan"
                          : brief(r).valid
                            ? "blue"
                            : "orange")
                      }
                    >
                      {ready(r)}
                    </span>
                  </td>
                  <td>
                    <IconChevronRight />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    );
  }
  function queue() {
    return (
      <section className="panel queue">
        <div className="spread">
          <h2>Needs attention</h2>
          <span className="badge2 orange">{active.length} open</span>
        </div>
        {active.slice(0, 4).map((c) => {
          let k = clients.indexOf(c),
            Icon =
              [
                IconAlertTriangle,
                IconCalendarOff,
                IconClock,
                IconCalendarEvent,
              ][k] || IconClock;
          return (
            <button className="case" key={k} onClick={() => go(2, k)}>
              <span className={"ico " + ["red", "orange", "purple", "blue"][k]}>
                <Icon />
              </span>
              <span>
                <b>{c[0]}</b>
                <small>{signal(c)}</small>
              </span>
              <IconChevronRight />
            </button>
          );
        })}
        {!active.length && (
          <p>All exceptions reviewed. Check history for manual follow-ups.</p>
        )}
        <button className="link" onClick={() => go(2)}>
          Open client queue <IconArrowRight />
        </button>
      </section>
    );
  }
  let r = simulate ? [...current.row.slice(0, 5), null] : current.row,
    b = brief(r),
    c = clients[index] || clients[0];
  const msg =
    draft ||
    "Hi there, could we schedule your " +
      (c[3] ? "next coaching session" : "first coaching call") +
      " this week? If you already booked, please let me know so I can double-check our calendar. Thanks, " +
      c[1];
  function chooser(arr, isSales) {
    return (
      <section className="panel chooser">
        <div className="spread">
          <h2>{isSales ? "Discovery calls" : "Accounts"}</h2>
          {!isSales && (
            <select
              aria-label="Filter clients"
              value={filter}
              onChange={(e) => {
                let v = e.target.value;
                F(v);
                I(
                  clients.findIndex(
                    (x) =>
                      v === "All" ||
                      (v === "Open" ? active.includes(x) : state[x[0]]),
                  ),
                );
                E("");
              }}
            >
              {["All", "Open", "Reviewed"].map((x) => (
                <option key={x}>{x}</option>
              ))}
            </select>
          )}
        </div>
        {arr.map((row, k) =>
          isSales ||
          filter === "All" ||
          (filter === "Open" ? active.includes(row) : state[row[0]]) ? (
            <button
              key={k}
              className={
                "case " +
                ((isSales ? current.id === calls[k].id : index === k)
                  ? "picked"
                  : "")
              }
              onClick={() => {
                if (isSales) {
                  selectCall(calls[k].id);
                  simulateGap(false);
                }
                I(k);
                E("");
              }}
            >
              <span className={"avatar " + colors[k % 4]}>{row[0][0]}</span>
              <span>
                <b>{row[0]}</b>
                <small>
                  {isSales
                    ? displayDate(calls[k]) +
                      " · " +
                      row[2] +
                      " · " +
                      ready(row)
                    : state[row[0]] || signal(row)}
                </small>
              </span>
              <IconChevronRight />
            </button>
          ) : null,
        )}
        {index === -1 && <p>No accounts in this view.</p>}
      </section>
    );
  }
  function review(value) {
    save(
      {
        [c[0]]: value,
        ...(value === "Draft approved" ? { ["draft:" + c[0]]: msg } : {}),
      },
      c[0] + " · " + value,
    );
    if (filter === "Open") {
      I(clients.findIndex((x) => active.includes(x) && x !== c));
      E("");
    }
  }
  b.questions[0] = current.ask;
  const salesText = [
    current.title,
    current.day,
    ...b.points.map(([k, v]) => k + " — " + v).concat(b.questions),
  ].join("\n");
  function add(e) {
    e.preventDefault();
    const [name, ...vals] = Array.from(new FormData(e.target).values());
    if (
      !name.trim() ||
      ideas.some((a) => a[0].toLowerCase() === name.trim().toLowerCase())
    ) {
      N("Choose a unique workflow name");
      return;
    }
    save(
      { added: [...(state.added || []), [name.trim(), ...vals.map(Number)]] },
      "Added " + name,
    );
    D("");
  }
  if (consoleMode)
    return (
      <>
        <Controls
          state={state}
          send={send}
          reset={() => {
            if (
              window.confirm(
                "Clear this browser’s demo events, history, drafts and pilots?",
              )
            )
              send({ kind: "reset" });
          }}
        />
        {toast && (
          <div role="status" className="toastbox">
            {toast}
          </div>
        )}
      </>
    );
  return (
    <>
      <nav className={menu ? "expanded" : ""}>
        <div className="brand">
          <IconLayersIntersect />
          Relay
        </div>
        <label>Workspace</label>
        {[...titles, "Runbooks"].map((s, i) => {
          let Icon = icons[i];
          return (
            <button
              key={s}
              className={page === i ? "chosen" : ""}
              onClick={() => go(i)}
            >
              <Icon />
              {
                [
                  "Overview",
                  "Sales intelligence",
                  "Client success",
                  "Opportunities",
                  "Runbooks",
                ][i]
              }
              {i === 2 && active.length > 0 && <small>{active.length}</small>}
            </button>
          );
        })}
        <div className="bottom">
          <button onClick={() => D("Execution history")}>
            <IconHistory />
            Execution history
          </button>
          <button onClick={() => D("Reset demo")}>
            <IconRefresh />
            Reset demo
          </button>
          <div className="identity">
            <span className="avatar">CI</span>
            <span>
              Corally Into<small>Operations lead</small>
            </span>
          </div>
        </div>
      </nav>
      {menu && <div className="veil" onClick={() => M(false)} />}
      <main>
        <header className="spread">
          <div className="line">
            <button
              aria-label="Menu"
              className="mobile"
              onClick={() => M(true)}
            >
              <IconMenu2 />
            </button>
            <span className="desktop">Workspace &nbsp; / &nbsp;</span>
            <b>{page === 4 ? "Runbooks" : titles[page]}</b>
          </div>
          <div className="line">
            <small className="desktop">
              <IconDatabase /> {online ? "Supabase" : "Offline sample"}
            </small>
            <span className="badge2 cyan">● &nbsp; Demo data</span>
          </div>
        </header>
        <div className="content">
          <div className="spread heading">
            <div>
              <h1>{page === 4 ? "Runbooks" : titles[page]}</h1>
              <p>
                {
                  [
                    "Revenue through Dec 14 · Discovery schedule in Manila time",
                    "Calendar times in Manila · Synthetic CRM and email records",
                    "Review booking gaps and prepare coach follow-ups.",
                    "Rank proposals by net weekly time saved.",
                    "One page per workflow, from input to recovery.",
                  ][page]
                }
              </p>
            </div>
            <div className="line">
              {page < 4 && (
                <a
                  href="/?demo=controls"
                  target="_blank"
                  rel="noopener"
                  className="btn"
                >
                  <IconBolt />
                  Live demo ↗
                </a>
              )}
              {page < 4 && (
                <button
                  className="btn"
                  onClick={() => {
                    T(page);
                    P(4);
                  }}
                >
                  <IconBook2 />
                  Runbook
                </button>
              )}
              {!page && (
                <button className="btn main" onClick={exportData}>
                  <IconDownload />
                  Export CSV
                </button>
              )}
              {page === 3 && (
                <button
                  className="btn main"
                  onClick={() => D("New opportunity")}
                >
                  <IconPlus />
                  New idea
                </button>
              )}
              {page === 4 && (
                <a
                  className="btn main"
                  href="/Relay-runbooks.pdf"
                  target="_blank"
                >
                  <IconPrinter />
                  All four pages
                </a>
              )}
            </div>
          </div>
          {page < 4 && state.runs?.length > 0 && (
            <button
              className="panel runStrip"
              onClick={() => D("Execution history")}
            >
              <span className="badge2 cyan">{state.runs[0].result}</span>
              <b>{state.runs[0].action}</b>
              {state.runs[0].detail}
              <span>History ↗</span>
            </button>
          )}
          {page === 0 && (
            <>
              <div className="metrics">
                <Metric
                  i={0}
                  name="Weekly revenue"
                  value={money(revenue.at(-1) * 1000)}
                  note={
                    <span className="up">
                      ↗ {round((revenue.at(-1) / revenue.at(-2) - 1) * 100)}% vs
                      last week
                    </span>
                  }
                  points={revenue}
                />
                <Metric
                  i={1}
                  name="Sales pipeline"
                  value={money(pipeline)}
                  note={included.length + " scheduled calls"}
                  points={sales.map((x) => x[3])}
                />
                <Metric
                  i={2}
                  name="Client alerts"
                  value={active.length}
                  note="Awaiting review"
                  points={[1, 3, 2, 4, 1, 2, 3, active.length]}
                />
                <Metric
                  i={3}
                  name="Potential savings"
                  value={round(potential) + " h"}
                  note="Estimated per week"
                  points={ideas.map((x) => Math.max(0, hours(x))).reverse()}
                />
              </div>
              <div className="duo">
                <Chart data={data} />
                {queue()}
              </div>
              {callTable()}
            </>
          )}
          {page === 1 && (
            <div className="split">
              {chooser(sales, true)}
              <section className="panel detail">
                <small>{label}</small>
                <div className="line" style={{ margin: "12px 0" }}>
                  <span className="badge2 blue">
                    {displayDate(current)} · {r[2]} PHT
                  </span>
                  <span className="badge2 cyan">{status(current, now)}</span>
                  {current.moved && <b>Rescheduled</b>}
                </div>
                <h3>{current.title}</h3>

                <p>
                  {r[1]} · {money(r[3])} opportunity
                </p>
                <div className="notice">
                  {current.cancelled
                    ? "Canceled or removed from the sync window. Check Calendar."
                    : b.valid
                      ? "All three sources verified against this account."
                      : "Email goal missing. Confirm it manually before approving."}
                </div>
                {b.points.map(([k, v]) => (
                  <p key={k}>
                    <b>
                      {k === "CRM"
                        ? "Meeting record"
                        : k === "Note"
                          ? "Current bottleneck"
                          : "Desired outcome"}
                    </b>
                    <br />
                    {v || "Unknown"} &nbsp;
                    <span className="badge2 blue">{k}</span>
                  </p>
                ))}
                <h3>Ask on the call</h3>
                <ol>
                  {b.questions.map((q) => (
                    <li key={q}>{q}</li>
                  ))}
                </ol>
                <div className="line">
                  <button
                    className="btn main"
                    disabled={
                      current.cancelled || simulate || !!state[key(current)]
                    }
                    onClick={() =>
                      save(
                        { [key(current)]: b.valid ? "Ready" : "Manual check" },
                        r[0] +
                          " · " +
                          (b.valid ? "Brief ready" : "Manual check"),
                      )
                    }
                  >
                    {current.cancelled
                      ? "Canceled"
                      : simulate
                        ? "Review required"
                        : state[key(current)] ||
                          (b.valid ? "Mark ready" : "Flag for manual review")}
                  </button>
                  <button
                    className="btn"
                    disabled={!b.valid || current.cancelled}
                    onClick={async () => {
                      try {
                        await navigator.clipboard.writeText(salesText);
                        N("Brief copied");
                      } catch {
                        N("Clipboard unavailable. Select the text to copy.");
                      }
                    }}
                  >
                    <IconCopy />
                    Copy brief
                  </button>
                  <a
                    className="btn"
                    rel="noreferrer"
                    target="_blank"
                    href={
                      "https://calendar.google.com/calendar/r/search?q=" +
                      encodeURIComponent(current.id)
                    }
                  >
                    Find in Calendar ↗
                  </a>
                </div>
                <label>
                  <input
                    type="checkbox"
                    checked={simulate}
                    onChange={(e) => simulateGap(e.target.checked)}
                  />{" "}
                  Test a missing email goal
                </label>
                <small>
                  Calendar search requires access to the private demo calendar.
                </small>
              </section>
            </div>
          )}
          {page === 2 && (
            <div className="split">
              {chooser(clients, false)}
              <section className="panel detail">
                {index < 0 ? (
                  "No accounts match this filter."
                ) : (
                  <>
                    <small>Coach · {c[1]}</small>
                    <h2>{c[0]}</h2>
                    <div className="notice">{signal(c)}</div>
                    <h3>Enrollment record</h3>
                    <p>
                      Introduced {c[2]} days ago · {band(c[2])}
                      <br />
                      Initial session {c[3] ? "completed" : "pending"}
                    </p>
                    <h3>Calendar</h3>
                    <p>
                      {c[4] === null
                        ? "Sync failed. Check the calendar manually before contacting the client."
                        : c[4] + " upcoming bookings"}
                    </p>
                    {state[c[0]] ? (
                      <>
                        <b>{state[c[0]]}</b>
                        <p>{state["draft:" + c[0]]}</p>
                      </>
                    ) : signal(c) === "On track" ? (
                      <p>No follow-up required.</p>
                    ) : (
                      <>
                        {c[4] !== null && (
                          <>
                            <h3>Proposed message</h3>
                            <textarea
                              className="form-control"
                              aria-label="Draft"
                              value={draft === "" ? msg : draft}
                              onChange={(e) => E(e.target.value || " ")}
                            />
                          </>
                        )}
                        <div className="line">
                          {c[4] !== null && (
                            <button
                              className="btn main"
                              disabled={!msg.trim()}
                              onClick={() => review("Draft approved")}
                            >
                              Approve draft
                            </button>
                          )}
                          <button
                            className="btn"
                            onClick={() => review("Manual check")}
                          >
                            Flag for manual check
                          </button>
                        </div>
                        <small>Local review only. No message is sent.</small>
                      </>
                    )}
                  </>
                )}
              </section>
            </div>
          )}
          {page === 3 && (
            <section className="panel">
              <h2>
                {round(potential)} h/week available ·{" "}
                {round(
                  ideas
                    .filter((x) => state["pilot:" + x[0]])
                    .reduce((t, x) => t + hours(x), 0),
                )}{" "}
                h/week selected
              </h2>
              <p>
                Net time = weekly volume × minutes saved per task − weekly
                maintenance.
              </p>
              {ideas.map((a) => {
                let h = hours(a),
                  key = "pilot:" + a[0];
                return (
                  <div className="idea" key={key}>
                    <div>
                      <h3>{a[0]}</h3>
                      <small>
                        {a[1]} runs × ({a[2]} − {a[3]}) min − {a[4]} min upkeep
                      </small>
                      <progress value={Math.max(0, h)} max={hours(ideas[0])} />
                    </div>
                    <div>
                      <b>{round(h)} h/week</b>
                      <small>
                        {a[5]}h build ·{" "}
                        {h > 0 ? round(a[5] / h) + " wk payback" : "No payback"}
                      </small>
                    </div>
                    <button
                      className={"btn " + (state[key] ? "main" : "")}
                      disabled={h <= 0}
                      onClick={() =>
                        save(
                          { [key]: !state[key] },
                          a[0] + (state[key] ? " removed" : " shortlisted"),
                        )
                      }
                    >
                      {state[key] ? "Remove pilot" : "Select pilot"}
                    </button>
                  </div>
                );
              })}
            </section>
          )}
          {page === 4 && (
            <>
              <div className="line tabs">
                {titles.map((x, k) => (
                  <button
                    className={"btn " + (tab === k ? "main" : "")}
                    key={x}
                    onClick={() => T(k)}
                  >
                    {x}
                  </button>
                ))}
              </div>
              <Guide i={tab} />
              <button className="link" onClick={() => go(tab)}>
                Open workflow <IconArrowRight />
              </button>
            </>
          )}
          <footer>
            Relay · Fictional records &nbsp; / &nbsp; Rule-based demo · Changes
            stay in this browser
          </footer>
        </div>
      </main>
      {dialog && (
        <div className="overlay" onClick={() => D("")}>
          <section
            className="panel popup"
            role="dialog"
            aria-label={dialog}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="spread">
              <h2>{dialog}</h2>
              <button aria-label="Close" onClick={() => D("")}>
                <IconX />
              </button>
            </div>
            {dialog === "Execution history" ? (
              <Runs state={state} />
            ) : dialog === "Reset demo" ? (
              <>
                <p>
                  Clear local demo events, history, drafts, ideas and pilot
                  selections?
                </p>
                <button
                  className="btn main"
                  onClick={() => {
                    send({ kind: "reset" });
                  }}
                >
                  Restore sample data
                </button>
              </>
            ) : (
              <form onSubmit={add}>
                {[
                  "Workflow name",
                  "Runs per week",
                  "Manual minutes per run",
                  "Review minutes per run",
                  "Weekly upkeep in minutes",
                  "Build hours",
                ].map((n, k) => (
                  <label key={n}>
                    {n}
                    <input
                      className="form-control"
                      required
                      name={n}
                      type={k ? "number" : "text"}
                      maxLength={50}
                      min={k === 1 || k === 5 ? 1 : 0}
                      step={k === 1 ? 1 : 0.1}
                      max={100000}
                    />
                  </label>
                ))}
                <button className="btn main">Calculate savings</button>
              </form>
            )}
          </section>
        </div>
      )}
      {toast && (
        <div role="status" className="toastbox">
          {toast}
        </div>
      )}
    </>
  );
}
