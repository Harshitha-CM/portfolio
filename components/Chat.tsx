"use client";
import { useRef, useState, useEffect } from "react";

type Fit = {
  role: string; score: number; verdict: string;
  matches: { requirement: string; evidence: string }[]; gaps: string[];
};
type Msg = { role: "user" | "assistant"; content: string; tools?: string[]; fit?: Fit };

const TOOL_LABEL: Record<string, string> = {
  get_github_repos: "Fetching live GitHub repos",
  report_job_fit: "Analyzing job fit against profile",
};

const SUGGESTIONS = [
  "What projects has Harshitha built?",
  "Show me the latest GitHub repos",
  "What was the biggest impact at ADP?",
  "How does Harshitha use LLMs with data platforms?",
];

function FitCard({ fit }: { fit: Fit }) {
  const color = fit.score >= 75 ? "text-emerald-400" : fit.score >= 50 ? "text-amber-400" : "text-rose-400";
  return (
    <div className="mt-2 rounded-xl border border-white/10 bg-black/40 p-4 text-left space-y-3">
      <div className="flex items-center gap-4">
        <div className={`text-4xl font-bold ${color}`}>{fit.score}<span className="text-base text-zinc-500">/100</span></div>
        <div>
          <div className="text-xs font-mono text-zinc-500">JOB FIT · {fit.role}</div>
          <div className="text-sm text-zinc-200">{fit.verdict}</div>
        </div>
      </div>
      <div className="h-1.5 rounded bg-white/10"><div className="h-full rounded bg-violet-500 transition-all duration-1000" style={{ width: `${fit.score}%` }} /></div>
      {fit.matches.length > 0 && (
        <ul className="space-y-1.5 text-sm">
          {fit.matches.map((m, i) => (
            <li key={i}><span className="text-emerald-400">✓</span> <b className="text-zinc-200">{m.requirement}</b> <span className="text-zinc-400">— {m.evidence}</span></li>
          ))}
        </ul>
      )}
      {fit.gaps.length > 0 && (
        <ul className="space-y-1 text-sm text-zinc-400">
          {fit.gaps.map((g, i) => <li key={i}><span className="text-amber-400">△</span> {g}</li>)}
        </ul>
      )}
    </div>
  );
}

export default function Chat() {
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [jd, setJd] = useState("");
  const [jdOpen, setJdOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [messages]);

  async function send(text: string, display?: string) {
    if (!text.trim() || busy) return;
    const apiHistory = [...messages, { role: "user" as const, content: text }];
    const shown: Msg[] = [...messages, { role: "user", content: display ?? text }];
    let cur: Msg = { role: "assistant", content: "", tools: [] };
    const render = () => setMessages([...shown, { ...cur }]);
    render();
    setInput("");
    setBusy(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: apiHistory.map(({ role, content }) => ({ role, content })) }),
      });
      if (!res.ok || !res.body) throw new Error(await res.text());
      const reader = res.body.getReader();
      const dec = new TextDecoder();
      let buf = "";
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        buf += dec.decode(value, { stream: true });
        const lines = buf.split("\n");
        buf = lines.pop() ?? "";
        for (const line of lines) {
          if (!line.trim()) continue;
          const ev = JSON.parse(line);
          if (ev.t === "text") cur = { ...cur, content: cur.content + ev.v };
          else if (ev.t === "tool") cur = { ...cur, tools: [...(cur.tools ?? []), ev.name] };
          else if (ev.t === "fit") cur = { ...cur, fit: ev.data };
          render();
        }
      }
    } catch (e) {
      cur = { ...cur, content: `Error: ${(e as Error).message}` };
      render();
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur p-4 sm:p-6 shadow-2xl shadow-violet-500/10">
      <div className="flex items-center justify-between mb-4 text-sm text-zinc-400">
        <span className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />Agent online · ask anything about me</span>
        <button onClick={() => setJdOpen((o) => !o)} className="rounded-full border border-violet-500/50 px-3 py-1 text-xs text-violet-300 hover:bg-violet-500/10">
          {jdOpen ? "Close" : "Paste a job description →"}
        </button>
      </div>

      {jdOpen && (
        <div className="mb-4 space-y-2">
          <textarea value={jd} onChange={(e) => setJd(e.target.value)} rows={5}
            placeholder="Paste a job description. The agent scores how well I fit, with evidence and honest gaps."
            className="w-full rounded-xl bg-black/40 border border-white/10 p-3 text-sm outline-none focus:border-violet-500" />
          <button disabled={busy || jd.trim().length < 40}
            onClick={() => { send(`Evaluate my fit for this job description:\n\n${jd}`, "Evaluate fit for the pasted job description"); setJdOpen(false); setJd(""); }}
            className="rounded-xl bg-violet-600 px-4 py-2 text-sm font-medium hover:bg-violet-500 disabled:opacity-40">
            Analyze fit
          </button>
        </div>
      )}

      <div className="max-h-[28rem] min-h-24 overflow-y-auto space-y-3 pr-1">
        {messages.length === 0 && (
          <div className="flex flex-wrap gap-2">
            {SUGGESTIONS.map((s) => (
              <button key={s} onClick={() => send(s)} className="rounded-full border border-white/10 px-3 py-1.5 text-sm text-zinc-300 hover:bg-white/10 transition">{s}</button>
            ))}
          </div>
        )}
        {messages.map((m, i) => (
          <div key={i} className={m.role === "user" ? "text-right" : "text-left"}>
            {m.tools?.map((t, k) => (
              <div key={k} className="mb-1 font-mono text-xs text-violet-300">⚙ {TOOL_LABEL[t] ?? t}</div>
            ))}
            {(m.content || !m.fit) && (
              <div className={`inline-block max-w-[90%] whitespace-pre-wrap rounded-2xl px-4 py-2 text-sm leading-relaxed ${m.role === "user" ? "bg-violet-600 text-white" : "bg-white/10 text-zinc-100"}`}>
                {m.content || <span className="animate-pulse">thinking…</span>}
              </div>
            )}
            {m.fit && <FitCard fit={m.fit} />}
          </div>
        ))}
        <div ref={endRef} />
      </div>

      <form onSubmit={(e) => { e.preventDefault(); send(input); }} className="mt-4 flex gap-2">
        <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="e.g. Has Harshitha worked with streaming data?"
          className="flex-1 rounded-xl bg-black/40 border border-white/10 px-4 py-2.5 text-sm outline-none focus:border-violet-500" />
        <button disabled={busy} className="rounded-xl bg-violet-600 px-5 text-sm font-medium hover:bg-violet-500 disabled:opacity-50 transition">Ask</button>
      </form>
    </div>
  );
}
