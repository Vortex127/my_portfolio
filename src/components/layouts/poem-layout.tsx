import type { Publication } from "@/lib/content";

type Props = {
  frontmatter: Publication;
  children: React.ReactNode;
};

export function PoemLayout({ frontmatter, children }: Props) {
  return (
    <article className="min-h-screen bg-paper text-ink font-mono">
      {/* Header */}
      <header className="border-b border-ink px-6 md:px-10 py-16 md:py-24 grid grid-cols-12 gap-6">
        <div className="col-span-12 md:col-span-3">
          <div className="text-[10px] uppercase tracking-[0.3em] mb-3 opacity-70">
            {frontmatter.year}
          </div>
          <div className="text-[10px] uppercase tracking-[0.3em] opacity-70">Poetry</div>
          {frontmatter.collection && (
            <div className="mt-4 text-[10px] uppercase tracking-[0.25em] opacity-60">
              {frontmatter.collection}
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
        </div>
      </header>

      {/* Poem body — narrow, centered, generous spacing */}
      <section className="border-b border-ink px-6 md:px-10 py-20 md:py-28 grid grid-cols-12">
        <div className="col-span-12 md:col-span-6 md:col-start-4">
          <div className="
            font-serif text-xl md:text-2xl leading-[2]
            [&_p]:mb-8
            [&_p:last-child]:mb-0
            [&_em]:italic
            [&_strong]:font-normal [&_strong]:tracking-[0.05em]
            [&_hr]:border-0 [&_hr]:border-t [&_hr]:border-ink [&_hr]:my-12 [&_hr]:w-16
          ">
            {children}
          </div>
        </div>
      </section>

      {/* Footer attribution */}
      <footer className="px-6 md:px-10 py-12 grid grid-cols-12 gap-6">
        <div className="col-span-12 md:col-span-6 md:col-start-4">
          <div className="flex items-center gap-6 text-[10px] uppercase tracking-[0.3em] opacity-70">
            <span className="ticker w-16" />
            <span>{frontmatter.venue}, {frontmatter.year}</span>
          </div>
        </div>
      </footer>
    </article>
  );
}
