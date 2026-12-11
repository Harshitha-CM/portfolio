import Anthropic from "@anthropic-ai/sdk";
import { MODEL, SYSTEM_PROMPT } from "@/lib/agent";
import { tools, getGithubRepos } from "@/lib/tools";
import { checkRateLimit } from "@/lib/ratelimit";

const client = new Anthropic(); // reads ANTHROPIC_API_KEY

type Msg = { role: "user" | "assistant"; content: string };

// Response is newline-delimited JSON events:
//  {t:"text",v}  streamed text   {t:"tool",name}  agent is using a tool   {t:"fit",data}  job-fit card
export async function POST(req: Request) {
  if (!process.env.ANTHROPIC_API_KEY) {
    return new Response("Server is missing ANTHROPIC_API_KEY.", { status: 500 });
  }
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "unknown";
  const limit = checkRateLimit(ip);
  if (!limit.ok) return new Response(limit.reason, { status: 429 });
  const { messages } = (await req.json()) as { messages: Msg[] };
  const history = (messages ?? [])
    .slice(-12)
    .map((m) => ({ role: m.role, content: String(m.content).slice(0, 6000) }));
  if (!history.length || history[history.length - 1].role !== "user") {
    return new Response("Bad request", { status: 400 });
  }

  const enc = new TextEncoder();
  const body = new ReadableStream({
    async start(controller) {
      const emit = (o: object) => controller.enqueue(enc.encode(JSON.stringify(o) + "\n"));
      const convo: Anthropic.MessageParam[] = history;
      try {
        for (let step = 0; step < 4; step++) {
          const stream = client.messages.stream({
            model: MODEL, max_tokens: 1200, system: SYSTEM_PROMPT, tools, messages: convo,
          });
          for await (const ev of stream) {
            if (ev.type === "content_block_delta" && ev.delta.type === "text_delta") {
              emit({ t: "text", v: ev.delta.text });
            }
          }
          const final = await stream.finalMessage();
          if (final.stop_reason !== "tool_use") break;

          const results: Anthropic.ToolResultBlockParam[] = [];
          for (const block of final.content) {
            if (block.type !== "tool_use") continue;
            emit({ t: "tool", name: block.name });
            let out = "Unknown tool";
            if (block.name === "get_github_repos") out = await getGithubRepos();
            if (block.name === "report_job_fit") {
              emit({ t: "fit", data: block.input });
              out = "The fit card was displayed to the user. Add at most two sentences of commentary.";
            }
            results.push({ type: "tool_result", tool_use_id: block.id, content: out });
          }
          convo.push({ role: "assistant", content: final.content });
          convo.push({ role: "user", content: results });
        }
      } catch {
        emit({ t: "text", v: "\n\n(Sorry, something went wrong.)" });
      }
      controller.close();
    },
  });
  return new Response(body, { headers: { "Content-Type": "application/x-ndjson; charset=utf-8" } });
}
