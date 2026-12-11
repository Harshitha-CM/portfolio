// In-memory limiter: per-IP sliding window + global daily cap.
// Good enough for a portfolio. On serverless each instance keeps its own counters,
// so for a hard guarantee swap this for Upstash Redis (same function signature).
const WINDOW_MS = 10 * 60 * 1000;
const PER_IP_LIMIT = 12; // chat requests per IP per window
const DAILY_CAP = Number(process.env.DAILY_CHAT_CAP ?? 400); // total requests per day

const hits = new Map<string, number[]>();
let day = new Date().toDateString();
let dayCount = 0;

export function checkRateLimit(ip: string): { ok: true } | { ok: false; reason: string } {
  const now = Date.now();
  const today = new Date().toDateString();
  if (today !== day) { day = today; dayCount = 0; }
  if (dayCount >= DAILY_CAP) {
    return { ok: false, reason: "The agent has hit its daily budget. Please try again tomorrow, or email me directly." };
  }
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= PER_IP_LIMIT) {
    const wait = Math.ceil((WINDOW_MS - (now - recent[0])) / 60000);
    return { ok: false, reason: `Rate limit reached. Please try again in about ${wait} minute(s).` };
  }
  recent.push(now);
  hits.set(ip, recent);
  dayCount++;
  if (hits.size > 5000) for (const [k, v] of hits) if (!v.some((t) => now - t < WINDOW_MS)) hits.delete(k);
  return { ok: true };
}
