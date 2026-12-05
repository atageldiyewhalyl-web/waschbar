"use client";

import { useEffect, useState } from "react";
import { MobileStickyActions } from "../components/MobileStickyActions";
import styles from "./page.module.css";

// Shows the mobile action bar only after the hero buttons have scrolled out of view,
// so the first screen doesn't show two "Route planen" buttons.
export function StickyRouteBar({
  targetId,
  mapsHref,
  phoneHref,
}: {
  targetId: string;
  mapsHref: string;
  phoneHref: string;
}) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const target = document.getElementById(targetId);
    if (!target) return;
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(!entry.isIntersecting && entry.boundingClientRect.top < 0),
      { threshold: 0 },
    );
    observer.observe(target);
    return () => observer.disconnect();
  }, [targetId]);

  return (
    <div className={visible ? styles.stickyShown : styles.stickyHidden}>
      <MobileStickyActions
        primaryLabel="Route planen"
        primaryHref={mapsHref}
        primaryExternal
        primaryIcon="pin"
        phoneHref={phoneHref}
        mapsHref={mapsHref}
      />
    </div>
  );
}
