"use client";
import { useEffect, useState } from "react";
import { db } from "./db.mjs";
import sample from "./sample.json";
import Workspace from "./workspace";
export default function Page() {
  const [data, setData] = useState(null);
  useEffect(() => {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 4000);
    async function fetchSnapshot() {
      try {
        const { data } = await db
          .from("relay_snapshot")
          .select("payload")
          .eq("id", 1)
          .abortSignal(ctrl.signal)
          .single();
        const p = data?.payload;
        if (
          p &&
          Object.keys(sample).every(
            (k) => JSON.stringify(p[k]) === JSON.stringify(sample[k]),
          )
        )
          setData(p);
      } catch {
      } finally {
        clearTimeout(timer);
      }
    }
    fetchSnapshot();
    return () => {
      clearTimeout(timer);
      ctrl.abort();
    };
  }, []);
  return <Workspace data={data || sample} online={!!data} />;
}
