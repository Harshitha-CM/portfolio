import type Anthropic from "@anthropic-ai/sdk";
import { profile } from "@/data/profile";

export const tools: Anthropic.Tool[] = [
  {
    name: "get_github_repos",
    description:
      "Fetch the owner's latest public GitHub repositories (name, description, language, stars, URL). Use when asked about GitHub, open source, code samples or recent work.",
    input_schema: { type: "object", properties: {} },
  },
  {
    name: "report_job_fit",
    description:
      "Call this whenever the user provides a job description or asks how well the owner fits a specific role. Be honest: score against real profile evidence only, and list genuine gaps. The result is shown to the user as a visual card, so keep any follow-up text to 1-2 sentences.",
    input_schema: {
      type: "object",
      properties: {
        role: { type: "string", description: "Job title, or 'the role' if unknown" },
        score: { type: "integer", minimum: 0, maximum: 100, description: "Overall fit 0-100" },
        verdict: { type: "string", description: "One-sentence honest verdict" },
        matches: {
          type: "array",
          description: "Requirements the profile satisfies, with concrete evidence from the profile",
          items: {
            type: "object",
            properties: { requirement: { type: "string" }, evidence: { type: "string" } },
            required: ["requirement", "evidence"],
          },
        },
        gaps: { type: "array", items: { type: "string" }, description: "Requirements with no evidence in the profile" },
      },
      required: ["role", "score", "verdict", "matches", "gaps"],
    },
  },
];

export async function getGithubRepos(): Promise<string> {
  const user = profile.links.github.split("/").filter(Boolean).pop();
  try {
    const r = await fetch(`https://api.github.com/users/${user}/repos?sort=updated&per_page=10`, {
      headers: { Accept: "application/vnd.github+json" },
      next: { revalidate: 600 },
    });
    if (!r.ok) return `GitHub API error ${r.status}`;
    const repos = (await r.json()) as Array<Record<string, unknown>>;
    const list = repos
      .filter((x) => !x.fork)
      .map((x) => ({
        name: x.name, description: x.description, language: x.language,
        stars: x.stargazers_count, url: x.html_url, updated: x.pushed_at,
      }));
    return list.length ? JSON.stringify(list) : "No public non-fork repositories yet.";
  } catch {
    return "Could not reach GitHub right now.";
  }
}
