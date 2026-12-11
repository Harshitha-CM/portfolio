import Chat from "@/components/Chat";
import Pipeline from "@/components/Pipeline";
import Metrics from "@/components/Metrics";
import Playground from "@/components/Playground";
import { profile } from "@/data/profile";

export default function Home() {
  return (
    <main className="mx-auto max-w-4xl px-6 py-16 space-y-20">
      <section className="space-y-6">
        <p className="text-violet-400 font-mono text-sm">hi, I&apos;m</p>
        <h1 className="text-5xl sm:text-7xl font-bold tracking-tight bg-gradient-to-r from-white to-violet-400 bg-clip-text text-transparent">
          {profile.name}
        </h1>
        <p className="text-xl text-zinc-300">{profile.role}</p>
        <p className="text-zinc-400 max-w-2xl">{profile.tagline}</p>
        <div className="flex gap-4 text-sm">
          <a className="underline text-zinc-300 hover:text-white" href={profile.links.github}>GitHub</a>
          <a className="underline text-zinc-300 hover:text-white" href={profile.links.linkedin}>LinkedIn</a>
          <a className="underline text-zinc-300 hover:text-white" href={`mailto:${profile.email}`}>Email</a>
        </div>
      </section>

      <Pipeline />
      <Metrics />
      <Chat />

      <Playground />

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">About</h2>
        <p className="text-zinc-400 leading-relaxed">{profile.about}</p>
      </section>

      <section className="space-y-6">
        <h2 className="text-2xl font-semibold">Experience</h2>
        <div className="space-y-8 border-l border-white/10 pl-6">
          {profile.experience.map((e) => (
            <div key={e.title + e.period} className="space-y-2">
              <div className="flex flex-wrap justify-between gap-2">
                <h3 className="font-semibold">{e.title} <span className="text-zinc-500 font-normal">· {e.org}</span></h3>
                <span className="text-sm font-mono text-violet-400">{e.period}</span>
              </div>
              <ul className="list-disc pl-5 space-y-1 text-sm text-zinc-400">
                {e.highlights.slice(0, 4).map((h) => <li key={h}>{h}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-6">
        <h2 className="text-2xl font-semibold">Projects</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {profile.projects.map((p) => (
            <a
              key={p.name}
              href={p.link || undefined}
              className="rounded-2xl border border-white/10 p-5 hover:border-violet-500/60 hover:bg-white/[0.03] transition space-y-3"
            >
              <h3 className="font-semibold">{p.name}</h3>
              <p className="text-sm text-zinc-400">{p.summary}</p>
              <div className="flex flex-wrap gap-2">
                {p.tech.map((t) => (
                  <span key={t} className="text-xs font-mono rounded bg-white/10 px-2 py-0.5 text-zinc-300">{t}</span>
                ))}
              </div>
            </a>
          ))}
        </div>
      </section>

      <section className="space-y-6">
        <h2 className="text-2xl font-semibold">Skills</h2>
        <div className="space-y-3">
          {Object.entries(profile.skills).map(([group, items]) => (
            <div key={group} className="flex flex-wrap items-center gap-2">
              <span className="w-44 shrink-0 text-sm text-zinc-500">{group}</span>
              {items.map((s) => (
                <span key={s} className="text-sm rounded-full border border-white/10 px-3 py-1 text-zinc-300">{s}</span>
              ))}
            </div>
          ))}
        </div>
      </section>

      <footer className="text-sm text-zinc-600 pb-8">Built with Next.js + Claude. Ask the agent about it!</footer>
    </main>
  );
}
