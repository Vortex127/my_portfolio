import type { Publication } from "@/lib/content";

type Props = {
  frontmatter: Publication;
  children: React.ReactNode;
};

export function ArticleLayout({ frontmatter, children }: Props) {
  return (
    <article className="min-h-screen bg-paper text-ink font-mono">
      {/* Header */}
      <header className="border-b border-ink px-6 md:px-10 py-16 md:py-24 grid grid-cols-12 gap-6">
        <div className="col-span-12 md:col-span-3">
          <div className="text-[10px] uppercase tracking-[0.3em] mb-3 opacity-70">
            {frontmatter.year}
          </div>
          <div className="text-[10px] uppercase tracking-[0.3em] opacity-70">
            {frontmatter.kind}
          </div>
          {frontmatter.readingTime && (
            <div className="mt-4 text-[10px] uppercase tracking-[0.25em] opacity-60">
              {frontmatter.readingTime}
            </div>
          )}
        </div>
        <div className="col-span-12 md:col-span-8 md:col-start-5">
          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl leading-[0.95] tracking-[-0.03em]">
            {frontmatter.title}
          </h1>
          {frontmatter.venue && (
            <p className="mt-6 font-serif italic text-xl text-ink-soft">
              — {frontmatter.venue}
            </p>
          )}
          {frontmatter.excerpt && (
            <p className="mt-8 font-serif text-xl md:text-2xl leading-snug max-w-2xl text-ink-soft">
              {frontmatter.excerpt}
            </p>
          )}
        </div>
      </header>

      {/* Divider strip */}
      <div className="border-b border-ink px-6 md:px-10 py-3 flex justify-between text-[10px] uppercase tracking-[0.3em] opacity-60">
        <span>{frontmatter.venue}</span>
        <span>{frontmatter.year}</span>
      </div>

      {/* Article body */}
      <section className="px-6 md:px-10 py-16 md:py-24 grid grid-cols-12 gap-6 border-b border-ink">
        <div className="col-span-12 md:col-span-7 md:col-start-4">
          <div className="
            font-serif text-lg md:text-xl leading-[1.75]
            [&>p]:mb-7
            [&>p:first-of-type]:text-2xl [&>p:first-of-type]:leading-[1.5]
            [&>p:last-child]:mb-0
            [&_em]:italic
            [&_strong]:font-semibold
            [&_a]:underline [&_a:hover]:text-accent
            [&_blockquote]:border-l-2 [&_blockquote]:border-ink [&_blockquote]:pl-6 [&_blockquote]:my-10 [&_blockquote]:font-serif [&_blockquote]:italic [&_blockquote]:text-xl [&_blockquote]:text-ink-soft
            [&_h2]:font-display [&_h2]:text-3xl [&_h2]:md:text-4xl [&_h2]:leading-tight [&_h2]:tracking-[-0.02em] [&_h2]:mt-16 [&_h2]:mb-6
            [&_h3]:font-mono [&_h3]:text-[10px] [&_h3]:uppercase [&_h3]:tracking-[0.3em] [&_h3]:mt-12 [&_h3]:mb-4
            [&_hr]:border-0 [&_hr]:border-t [&_hr]:border-ink [&_hr]:my-16
            [&_ul]:list-none [&_ul]:space-y-2 [&_ul]:my-6
            [&_ul_li]:before:content-['—'] [&_ul_li]:before:mr-3 [&_ul_li]:before:opacity-50
            [&_ol]:list-decimal [&_ol]:list-inside [&_ol]:space-y-2 [&_ol]:my-6
            [&_code]:font-mono [&_code]:text-sm [&_code]:bg-ink/5 [&_code]:px-1.5 [&_code]:py-0.5
            [&_pre]:bg-ink/5 [&_pre]:p-6 [&_pre]:my-8 [&_pre]:overflow-x-auto [&_pre_code]:bg-transparent [&_pre_code]:p-0
          ">
            {children}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-6 md:px-10 py-12 grid grid-cols-12 gap-6">
        <div className="col-span-12 md:col-span-7 md:col-start-4">
          <div className="flex items-center gap-6 text-[10px] uppercase tracking-[0.3em] opacity-70">
            <span className="ticker w-16" />
            <span>
              Originally published in {frontmatter.venue}, {frontmatter.year}
            </span>
          </div>
        </div>
      </footer>
    </article>
  );
}
