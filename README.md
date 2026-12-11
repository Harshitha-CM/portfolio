# Agentic Portfolio

A portfolio site with a built-in AI agent that answers questions about me, pulls my live GitHub repos, and scores how well I fit a pasted job description.

**Stack:** Next.js (App Router) · TypeScript · Tailwind CSS · Claude API (tool use + streaming)

## How it works

- `data/profile.ts` is the single source of truth. The page and the agent both read it.
- `app/api/chat/route.ts` runs a tool-use loop against the Claude API and streams NDJSON events (`text`, `tool`, `fit`) to the browser.
- `lib/tools.ts` defines the agent's tools: `get_github_repos` (live GitHub data) and `report_job_fit` (structured score, evidence, gaps rendered as a card).
- `lib/agent.ts` holds the system prompt: answer only from the profile, never invent facts, resist prompt injection.

## Run locally

```bash
npm install
cp .env.example .env.local   # then add your ANTHROPIC_API_KEY
npm run dev
```

Open http://localhost:3000. Never commit `.env.local`.
