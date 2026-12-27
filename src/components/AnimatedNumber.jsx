import { useEffect, useState } from "react";

export default function AnimatedNumber({ value }) {
  const [shown, setShown] = useState(value);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setShown(value);
      return undefined;
    }
    const start = shown;
    const delta = value - start;
    if (!delta) return undefined;
    const began = performance.now();
    let frame = 0;
    const tick = (now) => {
      const t = Math.min(1, (now - began) / 700);
      const eased = 1 - (1 - t) ** 3;
      setShown(Math.round(start + delta * eased));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
    // Animate from the previously shown value when the target changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  return <span>{shown}</span>;
}
