import type { Project } from "@/lib/projects";
import { STATUS_LABELS } from "@/lib/projects";

type Props = {
  frontmatter: Project;
  children: React.ReactNode;
};

export function ProjectLayout({ frontmatter, children }: Props) {
  const statusLabel = STATUS_LABELS[frontmatter.status];

  return (
    <article className="min-h-screen bg-paper text-ink font-mono">

      {/* Header */}
      <header className="border-b border-ink px-6 md:px-10 py-16 md:py-24 grid grid-cols-12 gap-6 md:gap-10">
        <div className="col-span-12 md:col-span-3 flex flex-col gap-6">
          <div>
            <div className="text-[10px] uppercase tracking-[0.3em] mb-1 opacity-70">
              {frontmatter.year}
            </div>
            <div className="text-[10px] uppercase tracking-[0.3em] opacity-70">
              {statusLabel}
            </div>
          </div>

          {/* Tech stack */}
          <div>
            <div className="text-[10px] uppercase tracking-[0.3em] opacity-50 mb-2">Stack</div>
            <ul className="space-y-1">
              {frontmatter.tech.map((t) => (
                <li key={t} className="text-[10px] uppercase tracking-[0.2em]">
                  {t}
                </li>
              ))}
            </ul>
          </div>

          {/* Links */}
          {(frontmatter.repo || frontmatter.live) && (
            <div className="space-y-2">
              {frontmatter.live && (
                <a
                  href={frontmatter.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-2 text-[10px] uppercase tracking-[0.3em] hover:opacity-100 opacity-70"
                >
                  <span>Live</span>
                  <span className="transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1">↗</span>
                </a>
              )}
              {frontmatter.repo && (
                <a
                  href={frontmatter.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-2 text-[10px] uppercase tracking-[0.3em] hover:opacity-100 opacity-70"
                >
                  <span>Repository</span>
                  <span className="transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1">↗</span>
                </a>
              )}
            </div>
          )}

          {frontmatter.readingTime && (
            <div className="text-[10px] uppercase tracking-[0.25em] opacity-50">
              {frontmatter.readingTime}
            </div>
          )}
        </div>

        <div className="col-span-12 md:col-span-8 md:col-start-5">
          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl leading-[0.95] tracking-[-0.03em]">
            {frontmatter.title}
          </h1>
          {frontmatter.client && (
            <p className="mt-4 font-serif italic text-xl text-ink-soft">
              — {frontmatter.client}
            </p>
          )}
          {frontmatter.excerpt && (
            <p className="mt-8 font-serif text-xl md:text-2xl leading-snug max-w-2xl text-ink-soft">
              {frontmatter.excerpt}
            </p>
          )}
        </div>
      </header>

      {/* Meta strip */}
      <div className="border-b border-ink px-6 md:px-10 py-3 flex justify-between text-[10px] uppercase tracking-[0.3em] opacity-60">
        <span>{frontmatter.tech.join(" · ")}</span>
        <span>{frontmatter.year}</span>
      </div>

      {/* Body */}
      <section className="px-6 md:px-10 py-16 md:py-24 grid grid-cols-12 gap-6 md:gap-10 border-b border-ink">
        {/* Sidebar for section markers */}
        <div className="hidden md:block md:col-span-3">
          <div className="sticky top-8 space-y-6">
            <div className="text-[10px] uppercase tracking-[0.3em] opacity-50">
              Technical Notes
            </div>
            <div className="w-px h-24 bg-ink opacity-20 ml-px" />
          </div>
        </div>

        <div className="col-span-12 md:col-span-8">
          <div className="
            font-mono text-sm leading-[1.9]
            [&>p]:mb-7 [&>p]:font-serif [&>p]:text-lg [&>p]:leading-relaxed [&>p]:tracking-[-0.005em]
            [&>p:first-of-type]:text-xl [&>p:first-of-type]:md:text-2xl [&>p:first-of-type]:leading-snug
            [&>p:last-child]:mb-0
            [&_em]:italic
            [&_strong]:font-semibold
            [&_a]:underline [&_a]:underline-offset-2 [&_a:hover]:opacity-70
            [&_h2]:font-mono [&_h2]:text-[10px] [&_h2]:uppercase [&_h2]:tracking-[0.4em] [&_h2]:mt-16 [&_h2]:mb-6 [&_h2]:pb-2 [&_h2]:border-b [&_h2]:border-ink
            [&_h3]:font-display [&_h3]:text-2xl [&_h3]:md:text-3xl [&_h3]:leading-tight [&_h3]:tracking-[-0.01em] [&_h3]:mt-10 [&_h3]:mb-4
            [&_h4]:font-mono [&_h4]:text-xs [&_h4]:uppercase [&_h4]:tracking-[0.3em] [&_h4]:mt-8 [&_h4]:mb-3 [&_h4]:opacity-70
            [&_blockquote]:border-l-2 [&_blockquote]:border-ink [&_blockquote]:pl-6 [&_blockquote]:my-8 [&_blockquote]:font-serif [&_blockquote]:italic [&_blockquote]:text-xl [&_blockquote]:text-ink-soft
            [&_hr]:border-0 [&_hr]:border-t [&_hr]:border-ink [&_hr]:my-14
            [&_ul]:list-none [&_ul]:space-y-2 [&_ul]:my-6
            [&_ul>li]:before:content-['→'] [&_ul>li]:before:mr-3 [&_ul>li]:before:opacity-40 [&_ul>li]:font-serif [&_ul>li]:text-base [&_ul>li]:leading-relaxed
            [&_ol]:list-decimal [&_ol]:list-inside [&_ol]:space-y-2 [&_ol]:my-6 [&_ol>li]:font-serif [&_ol>li]:text-base
            [&_table]:w-full [&_table]:border-collapse [&_table]:my-8 [&_table]:text-sm
            [&_th]:text-left [&_th]:text-[10px] [&_th]:uppercase [&_th]:tracking-[0.2em] [&_th]:border-b [&_th]:border-ink [&_th]:pb-2 [&_th]:pr-6 [&_th]:font-mono
            [&_td]:border-b [&_td]:border-(--rule) [&_td]:py-3 [&_td]:pr-6 [&_td]:font-serif [&_td]:text-sm
            [&_code]:font-mono [&_code]:text-xs [&_code]:bg-ink/5 [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:rounded-none
            [&_pre]:bg-ink/5 [&_pre]:border [&_pre]:border-(--rule) [&_pre]:p-6 [&_pre]:my-8 [&_pre]:overflow-x-auto [&_pre]:text-xs [&_pre_code]:bg-transparent [&_pre_code]:p-0
          ">
            {children}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-6 md:px-10 py-12 grid grid-cols-12 gap-6">
        <div className="col-span-12 md:col-span-8 md:col-start-4 flex items-center justify-between">
          <div className="flex items-center gap-6 text-[10px] uppercase tracking-[0.3em] opacity-70">
            <span className="ticker w-16" />
            <span>{frontmatter.title} — {frontmatter.year}</span>
          </div>
          <div className="flex gap-4">
            {frontmatter.live && (
              <a
                href={frontmatter.live}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-2 text-[10px] uppercase tracking-[0.3em] border border-(--rule) px-4 py-2 hover:bg-ink hover:text-paper hover:border-ink transition-colors"
              >
                <span>Live</span>
                <span className="transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1">↗</span>
              </a>
            )}
            {frontmatter.repo && (
              <a
                href={frontmatter.repo}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-2 text-[10px] uppercase tracking-[0.3em] border border-(--rule) px-4 py-2 hover:bg-ink hover:text-paper hover:border-ink transition-colors"
              >
                <span>Repo</span>
                <span className="transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1">↗</span>
              </a>
            )}
          </div>
        </div>
      </footer>
    </article>
  );
}
