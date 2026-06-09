import type { Metadata } from "next";
import Link from "next/link";
import { Masthead, Colophon } from "@/components/site-chrome";
import { getAllProjects, STATUS_LABELS } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Projects — Asfandyar",
  description: "Software projects and technical work by Mirza Asfandyar Baig.",
};

export default function ProjectsPage() {
  const projects = getAllProjects();

  return (
    <main className="min-h-screen bg-paper text-ink font-mono">
      <Masthead />

      {/* HEADER */}
      <section className="border-b border-ink px-6 md:px-10 py-20 md:py-32">
        <div className="grid grid-cols-12 gap-6 md:gap-10">
          <div className="col-span-12 md:col-span-4">
            <div className="text-[10px] uppercase tracking-[0.3em] mb-3">§ 03 — Systems</div>
            <div className="font-display text-5xl md:text-6xl lg:text-7xl leading-[0.95] tracking-[-0.03em]">
              Projects
            </div>
            <div className="mt-6 text-[10px] uppercase tracking-[0.25em] opacity-70">
              Selected technical work
            </div>
          </div>
          <div className="col-span-12 md:col-span-7 md:col-start-6">
            <p className="font-serif text-xl md:text-2xl leading-relaxed">
              Software built to last, or built to learn. Each entry is a problem
              that deserved a solution worth documenting.
            </p>
          </div>
        </div>
      </section>

      {/* PROJECTS LIST */}
      <section className="border-b border-ink">
        <div className="px-6 md:px-10 py-8 grid grid-cols-12 gap-6 items-end border-b border-ink">
          <div className="col-span-6 md:col-span-3 text-[10px] uppercase tracking-[0.3em]">
            Software Engineering
          </div>
          <div className="col-span-6 md:col-span-7 font-display text-3xl md:text-4xl leading-none">
            Production Systems
          </div>
          <div className="hidden md:block col-span-2 text-right text-[10px] uppercase tracking-[0.3em] opacity-60">
            {projects.length} entries
          </div>
        </div>

        <div className="grid grid-cols-12">
          <aside className="hidden md:flex col-span-1 border-r border-ink items-start justify-center pt-10">
            <div
              className="font-display text-[7rem] leading-[0.8] tracking-[-0.04em] opacity-20"
              style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
            >
              SYS
            </div>
          </aside>

          <div className="col-span-12 md:col-span-11 px-6 md:px-10 py-10 md:py-14">
            <ul className="divide-y divide-(--rule)">
              {projects.map((project, i) => {
                const code = `PRJ.${String(i + 1).padStart(2, "0")}`;
                return (
                  <li key={project.slug} className="group">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="grid grid-cols-12 gap-4 py-8 md:py-10 hover:bg-ink/[0.02] -mx-4 px-4 transition-colors"
                    >
                      <span className="col-span-2 md:col-span-1 text-xs opacity-70 self-start pt-1">
                        {code}
                      </span>
                      <div className="col-span-10 md:col-span-9">
                        <div className="flex flex-col gap-2">
                          <div className="flex items-baseline gap-4 flex-wrap">
                            <span className="font-display text-2xl md:text-3xl leading-tight tracking-[-0.01em] underline-walk">
                              {project.title}
                            </span>
                            <span className="text-[10px] uppercase tracking-[0.2em] opacity-50">
                              {STATUS_LABELS[project.status]}
                            </span>
                          </div>
                          <div className="text-[10px] uppercase tracking-[0.2em] opacity-60">
                            {project.tech.join(" · ")}
                          </div>
                          <p className="font-serif text-base md:text-lg leading-snug text-ink-soft mt-1">
                            {project.excerpt}
                          </p>
                        </div>
                      </div>
                      <div className="col-span-2 md:col-span-1 text-right text-[10px] uppercase tracking-[0.3em] opacity-60 self-start pt-1">
                        {project.year}
                      </div>
                      <div className="hidden md:block col-span-1 text-right self-start pt-1">
                        <span className="transition-transform duration-500 group-hover:translate-x-2 group-hover:-translate-y-1 inline-block">
                          →
                        </span>
                      </div>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>

      {/* OUTRO */}
      <section className="px-6 md:px-10 py-20 grid grid-cols-12 gap-6">
        <div className="col-span-12 md:col-span-3 text-[10px] uppercase tracking-[0.3em]">
          § End of systems log
        </div>
        <div className="col-span-12 md:col-span-8 md:col-start-5">
          <p className="font-serif italic text-2xl md:text-3xl leading-snug">
            For commissions, collaborations, or technical consulting,{" "}
            <Link href="/contact" className="not-italic underline-walk">
              write to me
            </Link>
            .
          </p>
        </div>
      </section>

      <Colophon />
    </main>
  );
}
