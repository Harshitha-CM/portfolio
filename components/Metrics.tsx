"use client";
import { useEffect, useRef, useState } from "react";

const metrics = [
  { value: 150, suffix: "M+", label: "records / month processed" },
  { value: 99.9, suffix: "%", label: "SLA compliance", decimals: 1 },
  { value: 45, suffix: "%", label: "faster downstream queries" },
  { value: 30, suffix: "%", label: "lower Databricks compute cost" },
  { value: 60, suffix: "%", label: "faster releases via CI/CD" },
];

function Counter({ value, suffix, decimals = 0 }: { value: number; suffix: string; decimals?: number }) {
  const [n, setN] = useState(value); // server HTML carries the true value; the count-up replays on scroll
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current!;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const tick = (t: number) => {
        const p = Math.min((t - t0) / 1200, 1);
        setN(value * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
    io.observe(el);
    return () => io.disconnect();
  }, [value]);
  return <span ref={ref}>{n.toFixed(decimals)}{suffix}</span>;
}

export default function Metrics() {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
      {metrics.map((m) => (
        <div key={m.label} className="rounded-xl border border-white/10 p-4">
          <div className="text-2xl font-bold text-violet-300"><Counter {...m} /></div>
          <div className="mt-1 text-xs text-zinc-500">{m.label}</div>
        </div>
      ))}
    </div>
  );
}
