"use client";

import { useEffect, useState } from "react";

import styles from "../points-of-sale.module.css";

/** Tiempo que le queda al QR, en minutos y segundos. */
export function QrCountdown({ expiresAt }: { expiresAt: string }) {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000);

    return () => clearInterval(timer);
  }, []);

  const seconds = Math.max(
    0,
    Math.ceil((new Date(expiresAt).getTime() - now) / 1000),
  );
  const minutes = Math.floor(seconds / 60);

  return (
    <p className={styles.qrCountdown}>
      El QR expira en {minutes}:{String(seconds % 60).padStart(2, "0")}
    </p>
  );
}
