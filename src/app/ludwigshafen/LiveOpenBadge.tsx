"use client";

import { useEffect, useState } from "react";
import styles from "./page.module.css";

// Open daily 06:00-24:00 (Europe/Berlin). Renders a neutral label on the server,
// then switches to the live state after hydration so there is no mismatch.
function isOpenNow() {
  const parts = new Intl.DateTimeFormat("de-DE", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone: "Europe/Berlin",
  }).formatToParts(new Date());
  const hour = Number(parts.find((p) => p.type === "hour")?.value ?? 0) % 24;
  return hour >= 6;
}

export function LiveOpenBadge() {
  const [open, setOpen] = useState<boolean | null>(null);

  useEffect(() => {
    const update = () => setOpen(isOpenNow());
    update();
    const id = window.setInterval(update, 60_000);
    return () => window.clearInterval(id);
  }, []);

  const label =
    open === null
      ? "Täglich 06:00 – 24:00 Uhr"
      : open
        ? "Jetzt geöffnet · bis 24:00 Uhr"
        : "Geschlossen · öffnet um 06:00 Uhr";

  return (
    <span className={styles.liveBadge} data-open={open === null ? undefined : String(open)}>
      <span className={styles.liveDot} aria-hidden="true" />
      {label}
    </span>
  );
}
