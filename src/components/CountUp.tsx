"use client";
import React, { useEffect, useState } from "react";

export default function CountUp({ end, duration = 1500, suffix = "" }: { end: number; duration?: number; suffix?: string; }) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    let raf: number;
    const start = performance.now();
    const step = (t: number) => {
      const p = Math.min((t - start) / duration, 1);
      const v = Math.round(p * end);
      setValue(v);
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [end, duration]);

  const format = (n: number) => (n >= 1000 ? `${Math.round(n / 1000)}K` : String(n));
  return <span>{format(value)}{suffix}</span>;
}
