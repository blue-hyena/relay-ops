"use client";
import { useEffect, useState } from "react";
import { db } from "./db.mjs";
import { events } from "./calendar.mjs";
export function useSchedule() {
  const [feed, set] = useState({ changes: {}, label: "Saved schedule" });
  const [now, tick] = useState(0);
  useEffect(() => {
    let active = true,
      busy = false;
    async function refresh() {
      if (document.hidden || busy) return;
      busy = true;
      try {
        const { data, error } = await db
          .from("relay_times")
          .select("slots,refreshed")
          .eq("id", 1)
          .abortSignal(AbortSignal.timeout(5000))
          .maybeSingle();
        if (
          error ||
          !data ||
          !Object.keys(events).every((id) => Object.hasOwn(data.slots, id))
        )
          throw Error();
        if (active)
          set({
            changes: data.slots,
            version: data.refreshed,
            label:
              "Google Calendar · Last sync " +
              new Date(data.refreshed).toLocaleString("en-US", {
                month: "short",
                day: "numeric",
                hour: "2-digit",
                minute: "2-digit",
                timeZone: "Asia/Manila",
              }) +
              " PHT",
          });
      } catch {
        if (active)
          set((old) => ({
            ...old,
            version: "offline",
            label: "Saved schedule · Calendar sync unavailable",
          }));
      } finally {
        busy = false;
      }
    }
    tick(Date.now());
    refresh();
    const interval = setInterval(refresh, 60000),
      clock = setInterval(() => tick(Date.now()), 15000);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      active = false;
      clearInterval(interval);
      clearInterval(clock);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, []);
  return { ...feed, now };
}
