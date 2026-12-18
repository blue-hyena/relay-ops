import { useState } from "react";
import { IconBolt, IconHistory } from "@tabler/icons-react";
export function Runs({ state }) {
  return (
    <div className="runs" aria-live="polite">
      {!state.runs?.length && <p>Waiting for the first event.</p>}
      {state.runs?.map((r, i) => (
        <article key={i}>
          <div className="spread">
            <strong>{r.source}</strong>
            <span
              className={
                "badge2 " +
                (r.result === "Applied"
                  ? "cyan"
                  : r.result === "Ignored"
                    ? "blue"
                    : "orange")
              }
            >
              {r.result}
            </span>
          </div>
          <b>{r.action}</b>
          <div>{r.detail}</div>
          <small>
            {new Date(r.at).toLocaleString("en-US", {
              timeZone: "Asia/Manila",
              month: "short",
              day: "numeric",
              hour: "numeric",
              minute: "2-digit",
              second: "2-digit",
            })}{" "}
            PHT · {r.ms || "<0.01"} ms local processing
          </small>
        </article>
      ))}
      {state.log?.map((m, i) => (
        <p key={"legacy" + i}>{m}</p>
      ))}
    </div>
  );
}
export default function Controls({ state, send, reset }) {
  const [minutes, set] = useState("3");
  return (
    <div className="consoleWrap">
      <div className="spread">
        <h1>
          <IconBolt /> Live demo
        </h1>
        <a href="/" className="btn" target="_blank">
          Open dashboard ↗
        </a>
      </div>
      <p>
        Keep Relay open beside this window in the same browser profile. These
        sample events only affect your demo.
      </p>
      <div className="panel">
        <small>01　/　EXECUTIVE OVERVIEW</small>
        <h2>Invoice INV-1042 · $2,500</h2>
        <p>
          Post twice to test duplicate protection. A refund closes this invoice.
        </p>
        <div className="line">
          <button className="btn main" onClick={() => send({ kind: "pay" })}>
            {state.invoice ? "Replay payment" : "Post payment"}
          </button>
          <button className="btn" onClick={() => send({ kind: "refund" })}>
            Refund
          </button>
        </div>
      </div>
      <div className="panel">
        <small>02　/　CLIENT SUCCESS</small>
        <h2>Cedar Studio · First session</h2>
        <p>Watch the alert clear, reopen or switch to manual review.</p>
        <div className="line">
          {[1, 0, null].map((count, i) => (
            <button
              key={i}
              className={i ? "btn" : "btn main"}
              onClick={() => send({ kind: "booking", count })}
            >
              {["Book session", "Cancel session", "Simulate outage"][i]}
            </button>
          ))}
        </div>
      </div>
      <div className="panel">
        <small>03　/　OPPORTUNITIES</small>
        <h2>Discovery call briefs</h2>
        <p>
          Try 3 minutes to remove a losing pilot. Restore 1.5 minutes to make it
          eligible again.
        </p>
        <form
          className="line"
          onSubmit={(e) => {
            e.preventDefault();
            send({ kind: "review", minutes: Number(minutes) });
          }}
        >
          <label>
            Review minutes{" "}
            <input
              aria-label="Review minutes"
              type="number"
              required
              min="0"
              max="60"
              step="0.1"
              value={minutes}
              onChange={(e) => set(e.target.value)}
            />
          </label>
          <button className="btn main">Recalculate</button>
        </form>
      </div>
      <div className="panel">
        <div className="spread">
          <h2>
            <IconHistory /> Execution history
          </h2>
          <button className="btn" onClick={reset}>
            Reset demo
          </button>
        </div>
        <Runs state={state} />
      </div>
    </div>
  );
}
