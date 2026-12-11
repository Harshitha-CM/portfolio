const stages = [
  { label: "Sources", sub: "APIs · DBs · events" },
  { label: "Kafka", sub: "streaming ingest" },
  { label: "Spark", sub: "transform · validate" },
  { label: "Delta Lake", sub: "Bronze → Gold" },
  { label: "LLM Layer", sub: "Genie · RAG" },
];

export default function Pipeline() {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5 overflow-x-auto">
      <div className="mb-3 text-xs font-mono text-zinc-500">live pipeline · what I build, in motion</div>
      <svg viewBox="0 0 900 110" className="w-full min-w-[640px]" role="img" aria-label="Data pipeline from sources through Kafka, Spark and Delta Lake to an LLM layer">
        {stages.map((s, i) => {
          const x = 10 + i * 178;
          return (
            <g key={s.label}>
              <rect x={x} y={20} width={140} height={64} rx={12} fill="#18181b" stroke="#7c3aed" strokeOpacity={i === 4 ? 1 : 0.5} />
              <text x={x + 70} y={50} textAnchor="middle" fill="#fafafa" fontSize="15" fontWeight="600">{s.label}</text>
              <text x={x + 70} y={70} textAnchor="middle" fill="#a1a1aa" fontSize="11">{s.sub}</text>
              {i < stages.length - 1 && (
                <>
                  <line x1={x + 140} y1={52} x2={x + 178} y2={52} stroke="#3f3f46" strokeWidth="2" />
                  <circle r="4" fill="#a78bfa" cy={52}>
                    <animate attributeName="cx" from={x + 140} to={x + 178} dur="1.4s" begin={`${i * 0.35}s`} repeatCount="indefinite" />
                    <animate attributeName="opacity" values="0;1;1;0" dur="1.4s" begin={`${i * 0.35}s`} repeatCount="indefinite" />
                  </circle>
                </>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
}
