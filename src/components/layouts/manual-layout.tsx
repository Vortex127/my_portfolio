import type { Publication } from "@/lib/content";

type Props = {
  frontmatter: Publication;
  children: React.ReactNode;
};

export function ManualLayout({ frontmatter, children }: Props) {
  return (
    <article className="min-h-screen bg-paper text-ink font-mono">
      {/* Header */}
      <header className="border-b border-ink px-6 md:px-10 py-16 md:py-24 grid grid-cols-12 gap-6">
        <div className="col-span-12 md:col-span-3">
          <div className="text-[10px] uppercase tracking-[0.3em] mb-3 opacity-70">
            Manual
          </div>
          {frontmatter.client && (
            <div className="text-[10px] uppercase tracking-[0.3em] opacity-70">
              {frontmatter.client}
            </div>
          )}
          {frontmatter.version && (
            <div className="mt-4 text-[10px] uppercase tracking-[0.25em] opacity-60">
              v{frontmatter.version}
            </div>
          )}
          {frontmatter.readingTime && (
            <div className="mt-2 text-[10px] uppercase tracking-[0.25em] opacity-50">
              {frontmatter.readingTime}
            </div>
          )}
        </div>
        <div className="col-span-12 md:col-span-8 md:col-start-5">
          <h1 className="font-display text-5xl md:text-7xl leading-[0.95] tracking-[-0.03em]">
            {frontmatter.title}
          </h1>
          {frontmatter.excerpt && (
            <p className="mt-8 font-serif text-xl md:text-2xl leading-snug max-w-2xl text-ink-soft">
              {frontmatter.excerpt}
            </p>
          )}
        </div>
      </header>

      {/* Meta strip */}
      <div className="border-b border-ink px-6 md:px-10 py-3 flex justify-between text-[10px] uppercase tracking-[0.3em] opacity-60">
        <span>Document</span>
        <span>{frontmatter.year}</span>
      </div>

      {/* Body — structured, document-like */}
      <section className="px-6 md:px-10 py-16 md:py-24 grid grid-cols-12 gap-6 md:gap-10 border-b border-ink">
        {/* Left nav gutter for section marks */}
        <div className="hidden md:block md:col-span-3">
          <div className="sticky top-8 text-[10px] uppercase tracking-[0.3em] opacity-50 space-y-2">
            <div>Contents</div>
          </div>
        </div>

        <div className="col-span-12 md:col-span-8">
          <div className="
            font-mono text-sm md:text-base leading-[1.8]
            [&>p]:mb-6 [&>p]:font-serif [&>p]:text-lg [&>p]:leading-relaxed
            [&>p:last-child]:mb-0
            [&_em]:italic
            [&_strong]:font-semibold
            [&_a]:underline [&_a:hover]:text-accent
            [&_h2]:font-mono [&_h2]:text-[10px] [&_h2]:uppercase [&_h2]:tracking-[0.4em] [&_h2]:mt-16 [&_h2]:mb-6 [&_h2]:pb-2 [&_h2]:border-b [&_h2]:border-ink
            [&_h3]:font-display [&_h3]:text-2xl [&_h3]:md:text-3xl [&_h3]:leading-tight [&_h3]:tracking-[-0.01em] [&_h3]:mt-10 [&_h3]:mb-4
            [&_h4]:font-mono [&_h4]:text-xs [&_h4]:uppercase [&_h4]:tracking-[0.3em] [&_h4]:mt-8 [&_h4]:mb-3 [&_h4]:opacity-70
            [&_blockquote]:border-l-2 [&_blockquote]:border-ink [&_blockquote]:pl-6 [&_blockquote]:my-8 [&_blockquote]:font-serif [&_blockquote]:italic [&_blockquote]:text-ink-soft
            [&_hr]:border-0 [&_hr]:border-t [&_hr]:border-ink [&_hr]:my-12
            [&_ul]:list-none [&_ul]:space-y-2 [&_ul]:my-6 [&_ul]:pl-4
            [&_ul_li]:before:content-['→'] [&_ul_li]:before:mr-3 [&_ul_li]:before:opacity-50 [&_ul_li]:font-serif [&_ul_li]:text-base [&_ul_li]:leading-relaxed
            [&_ol]:list-none [&_ol]:counter-reset-[item] [&_ol]:space-y-3 [&_ol]:my-6
            [&_ol_li]:font-serif [&_ol_li]:text-base [&_ol_li]:leading-relaxed [&_ol_li]:pl-8 [&_ol_li]:relative
            [&_table]:w-full [&_table]:border-collapse [&_table]:my-8 [&_table]:text-sm
            [&_th]:text-left [&_th]:text-[10px] [&_th]:uppercase [&_th]:tracking-[0.2em] [&_th]:border-b [&_th]:border-ink [&_th]:pb-2 [&_th]:pr-6
            [&_td]:border-b [&_td]:border-[var(--rule)] [&_td]:py-3 [&_td]:pr-6 [&_td]:font-serif
            [&_code]:font-mono [&_code]:text-sm [&_code]:bg-ink/5 [&_code]:px-1.5 [&_code]:py-0.5
            [&_pre]:bg-ink/5 [&_pre]:p-6 [&_pre]:my-8 [&_pre]:overflow-x-auto [&_pre_code]:bg-transparent [&_pre_code]:p-0
          ">
            {children}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-6 md:px-10 py-12 grid grid-cols-12 gap-6">
        <div className="col-span-12 md:col-span-8 md:col-start-4">
          <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.3em] opacity-70">
            <div className="flex items-center gap-6">
              <span className="ticker w-16" />
              <span>{frontmatter.title}</span>
            </div>
            {frontmatter.version && <span>Rev. {frontmatter.version}</span>}
          </div>
        </div>
      </footer>
    </article>
  );
}
