"use client";
import { useEffect, useRef, useState } from "react";

type Line = { id: number; text: string; kind: "gold" | "dlq" | "info" };

export default function Playground() {
  const [stats, setStats] = useState({ ingested: 0, gold: 0, dlq: 0 });
  const [log, setLog] = useState<Line[]>([]);
  const [evolution, setEvolution] = useState(true);
  const [schemaV2, setSchemaV2] = useState(false);
  const [running, setRunning] = useState(true);
  const seq = useRef(100);
  const modes = useRef({ evolution, schemaV2 });
  modes.current = { evolution, schemaV2 };

  function process(forceBad = false, note?: string) {
    const id = ++seq.current;
    const { evolution: evo, schemaV2: v2 } = modes.current;
    const bad = forceBad || Math.random() < 0.07;
    let line: Line;
    if (bad) {
      line = { id, kind: "dlq", text: `evt_${id}  amount=null  → DLQ  ✗ failed validation (null amount)` };
    } else if (v2 && !evo) {
      line = { id, kind: "dlq", text: `evt_${id}  +currency  → DLQ  ✗ schema mismatch (evolution OFF)` };
    } else if (v2) {
      line = { id, kind: "gold", text: `evt_${id}  +currency  → Gold  ✓ schema evolved via MERGE` };
    } else {
      line = { id, kind: "gold", text: `evt_${id}  amount=${(Math.random() * 500).toFixed(2)}  → Gold  ✓` };
    }
    if (note) line.text += `  ${note}`;
    setStats((s) => ({ ingested: s.ingested + 1, gold: s.gold + (line.kind === "gold" ? 1 : 0), dlq: s.dlq + (line.kind === "dlq" ? 1 : 0) }));
    setLog((l) => [line, ...l].slice(0, 7));
  }

  useEffect(() => {
    if (!running) return;
    const t = setInterval(() => process(), 900);
    return () => clearInterval(t);
  }, [running]); // eslint-disable-line react-hooks/exhaustive-deps

  const rate = stats.ingested ? ((stats.gold / stats.ingested) * 100).toFixed(1) : "100.0";
  const btn = "rounded-lg border px-3 py-1.5 text-xs transition";

  return (
    <section className="space-y-4">
      <div>
        <h2 className="text-2xl font-semibold">Pipeline Playground</h2>
        <p className="text-sm text-zinc-500">A tiny streaming pipeline running in your browser. Break it, then watch data-quality checks and schema evolution handle it.</p>
      </div>
      <div className="rounded-2xl border border-white/10 bg-black/40 p-4 space-y-4">
        <div className="flex flex-wrap gap-2">
          <button onClick={() => process(true)} className={`${btn} border-rose-500/50 text-rose-300 hover:bg-rose-500/10`}>Inject bad record</button>
          <button onClick={() => { setSchemaV2(true); setLog((l) => [{ id: Date.now(), kind: "info" as const, text: "⚠ upstream deployed schema v2 (new field: currency)" }, ...l].slice(0, 7)); }}
            disabled={schemaV2} className={`${btn} border-amber-500/50 text-amber-300 hover:bg-amber-500/10 disabled:opacity-40`}>Deploy schema change</button>
          <button onClick={() => setEvolution((e) => !e)} className={`${btn} border-violet-500/50 text-violet-300 hover:bg-violet-500/10`}>Schema evolution: {evolution ? "ON" : "OFF"}</button>
          <button onClick={() => { setSchemaV2(false); setStats({ ingested: 0, gold: 0, dlq: 0 }); setLog([]); }} className={`${btn} border-white/10 text-zinc-400 hover:bg-white/10`}>Reset</button>
          <button onClick={() => setRunning((r) => !r)} className={`${btn} border-white/10 text-zinc-400 hover:bg-white/10`}>{running ? "Pause" : "Resume"}</button>
        </div>
        <div className="grid grid-cols-4 gap-3 text-center">
          {[["Ingested", stats.ingested, "text-zinc-100"], ["Gold ✓", stats.gold, "text-emerald-400"], ["Dead-letter ✗", stats.dlq, "text-rose-400"], ["Quality", `${rate}%`, "text-violet-300"]].map(([l, v, c]) => (
            <div key={l as string} className="rounded-lg bg-white/[0.04] py-2"><div className={`text-xl font-bold ${c}`}>{v}</div><div className="text-xs text-zinc-500">{l}</div></div>
          ))}
        </div>
        <div className="font-mono text-xs space-y-1 min-h-[9rem]">
          {log.map((l) => (
            <div key={l.id} className={l.kind === "gold" ? "text-emerald-300/90" : l.kind === "dlq" ? "text-rose-300/90" : "text-amber-300"}>{l.text}</div>
          ))}
        </div>
        {schemaV2 && !evolution && <p className="text-xs text-amber-300">Evolution is OFF: every new-schema record is landing in the dead-letter queue. Turn it ON and watch the pipeline recover.</p>}
      </div>
    </section>
  );
}
