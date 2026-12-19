import { useEffect, useState } from "react";

export default function CountUpMetric({ value, prefix = "", suffix = "", duration = 850 }) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    let start = null;
    let rafId;

    const animate = (ts) => {
      if (!start) start = ts;
      const elapsed = ts - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCurrent(Math.round(value * eased));
      if (progress < 1) {
        rafId = requestAnimationFrame(animate);
      }
    };

    rafId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafId);
  }, [value, duration]);

  return (
    <span>
      {prefix}
      {current.toLocaleString("en-IN")}
      {suffix}
    </span>
  );
}
