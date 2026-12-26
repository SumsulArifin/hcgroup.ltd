"use client";

import * as React from "react";
import { useInView, useReducedMotion } from "framer-motion";

export function Counter({
  value,
  suffix = "",
  pad = 0,
  duration = 1600,
  className,
}: {
  value: number;
  suffix?: string;
  pad?: number;
  duration?: number;
  className?: string;
}) {
  const ref = React.useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const reduce = useReducedMotion();
  const [progress, setProgress] = React.useState(0);

  React.useEffect(() => {
    if (!inView || reduce) return;

    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      // easeOutExpo
      setProgress(t === 1 ? 1 : 1 - Math.pow(2, -10 * t));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, duration, reduce]);

  const shown = reduce ? value : Math.round(progress * value);
  const text = pad ? String(shown).padStart(pad, "0") : String(shown);
  const final = pad ? String(value).padStart(pad, "0") : String(value);

  return (
    <span ref={ref} className={className}>
      {/* Screen readers get the settled figure; sighted users get the count-up. */}
      <span className="sr-only">
        {final}
        {suffix}
      </span>
      <span aria-hidden="true">
        {text}
        {suffix}
      </span>
    </span>
  );
}
