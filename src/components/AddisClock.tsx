"use client";

import { useEffect, useState } from "react";

function formatAddisTime(): string {
  try {
    return new Intl.DateTimeFormat("en-GB", {
      timeZone: "Africa/Addis_Ababa",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }).format(new Date());
  } catch {
    return "";
  }
}

export function AddisClock() {
  const [time, setTime] = useState<string>("");

  useEffect(() => {
    const update = () => setTime(formatAddisTime());
    const id = window.setTimeout(update, 0);
    const interval = window.setInterval(update, 30_000);
    return () => {
      window.clearTimeout(id);
      window.clearInterval(interval);
    };
  }, []);

  if (!time) return null;

  return (
    <span className="hidden font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--text-secondary)] tabular-nums md:inline">
      ADD {time} EAT
    </span>
  );
}
