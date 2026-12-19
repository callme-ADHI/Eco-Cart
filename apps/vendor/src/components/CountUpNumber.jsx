import { useEffect, useState } from "react";

export default function CountUpNumber({ value, prefix = "", suffix = "", duration = 700 }) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    let start = null;
    let frameId;
    const from = display;
    const diff = value - from;

    if (diff === 0) return;

    const tick = (timestamp) => {
      if (!start) start = timestamp;
      const elapsed = timestamp - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(from + diff * eased));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [value, duration]);

  return (
    <span>
      {prefix}
      {display.toLocaleString("en-IN")}
      {suffix}
    </span>
  );
}
