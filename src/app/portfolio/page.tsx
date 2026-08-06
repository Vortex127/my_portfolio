import type { Metadata } from "next";
import Link from "next/link";
import { Masthead, Colophon } from "@/components/site-chrome";
import { getAllPublications } from "@/lib/content";

export const metadata: Metadata = {
  title: "Portfolio — Asfand",
  description: "A portfolio of essays, poems, and published work by Asfand.",
  openGraph: {
    title: "Portfolio — Asfand",
    description: "Essays, poems, and published work in literary journals.",
  },
};

// Fallback entries shown before any MDX files are added
const FALLBACK_ENTRIES = [
  {
    slug: null,
    code: "PUB.08",
    year: "2025",
    title: "Halt",
    venue: "The Aleph Review, Vol. IX",
    kind: "Poetry",
    excerpt: "A meditation on stillness and the weight of stopping mid-motion.",
  },
  {
    slug: null,
    code: "PUB.07",
    year: "2025",
    title: "Margins",
    venue: "The Aleph Review, Vol. IX",
    kind: "Poetry",
    excerpt: "A field-poem about a grandmother's Quran and the small wars over what a margin may hold.",
  },
  {
    slug: null,
    code: "PUB.06",
    year: "2025",
    title: "The Weight of Words",
    venue: "Offscreen Magazine, № 27",
    kind: "Essay",
    excerpt: "On the discipline of prose and why every sentence must earn its place on the page.",
  },
  {
    slug: null,
    code: "PUB.05",
    year: "2024",
    title: "The Architecture of Meaning",
    venue: "A List Apart",
    kind: "Essay",
    excerpt: "A long-form essay on structure, naming, and the moral weight of language.",
  },
  {
    slug: null,
    code: "PUB.04",
    year: "2024",
    title: "Between Languages",
    venue: "Papercuts, Issue 24",
    kind: "Poetry",
    excerpt: "Three short pieces on translation and what carries across borders.",
  },
  {
    slug: null,
    code: "PUB.03",
    year: "2023",
    title: "On Form and Function",
    venue: "Increment, Issue 17",
    kind: "Criticism",
    excerpt: "Argues that clarity is not decoration—it is the work itself.",
  },
  {
    slug: null,
    code: "PUB.02",
    year: "2022",
    title: "After Faiz: Three Variations",
    venue: "Modern Poetry in Translation",
    kind: "Translation",
    excerpt: "A small Urdu-to-English suite, with notes on what stayed and what was let go.",
  },
  {
    slug: null,
    code: "PUB.01",
    year: "2021",
    title: "On Language as Craft",
    venue: "The Karachi Review",
    kind: "Interview",
    excerpt: "A conversation about form, precision, and the work of making things with words.",
  },
];

export default function PublicationsPage() {
  const mdxEntries = getAllPublications();

  // Merge MDX entries with fallback: MDX entries by slug, fallback fill the rest
  const entries =
    mdxEntries.length > 0
      ? mdxEntries.map((p, i) => ({
          slug: p.slug,
          code: `PUB.${String(mdxEntries.length - i).padStart(2, "0")}`,
          year: p.year,
          title: p.title,
          venue: p.venue,
          kind: p.kind,
          excerpt: p.excerpt,
        }))
      : FALLBACK_ENTRIES;

  return (
    <main className="min-h-screen bg-paper text-ink font-mono">
      <Masthead />

      {/* HEADER */}
      <section className="border-b border-ink px-6 md:px-10 py-16 md:py-24 grid grid-cols-12 gap-6 md:gap-10">
        <div className="col-span-12 md:col-span-3">
          <div className="text-[10px] uppercase tracking-[0.3em] mb-3">§ 02 — Selected Works</div>
          <div className="font-display text-5xl leading-none">Portfolio</div>
        </div>
        <div className="col-span-12 md:col-span-8 md:col-start-5">
          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl leading-[0.95] tracking-[-0.03em] reveal">
            Individual pieces,{" "}
            <span className="italic text-ink-soft">collected and annotated.</span>
          </h1>
          <p className="mt-8 font-serif text-xl md:text-2xl leading-snug max-w-2xl text-ink-soft">
            Poems, essays, criticism, translations, and commissioned work published in literary journals and magazines. Each piece can be read here or requested in its original printed form.
          </p>
        </div>
      </section>

      {/* TABLE */}
      <section className="border-b border-ink">
        <div className="px-6 md:px-10 py-4 grid grid-cols-12 gap-4 text-[10px] uppercase tracking-[0.3em] border-b border-ink opacity-70">
          <span className="col-span-2 md:col-span-1">№</span>
          <span className="col-span-2 md:col-span-1">Year</span>
          <span className="col-span-8 md:col-span-6">Title / Venue</span>
          <span className="hidden md:block md:col-span-3">Note</span>
          <span className="hidden md:block md:col-span-1 text-right">Kind</span>
        </div>

        <ul>
          {entries.map((e) => {
            const inner = (
              <>
                <span className="col-span-2 md:col-span-1 text-xs">{e.code}</span>
                <span className="col-span-2 md:col-span-1 font-display text-xl">
                  {e.year}
                </span>
                <div className="col-span-8 md:col-span-6">
                  <div className="font-display text-2xl md:text-4xl leading-[1.05] tracking-[-0.015em]">
                    <span className="underline-walk">{e.title}</span>
                    <span className="italic text-ink-soft text-xl md:text-2xl">
                      {" "}— {e.venue}
                    </span>
                  </div>
                  <p className="mt-3 font-serif text-base md:text-lg leading-snug text-ink-soft max-w-2xl">
                    {e.excerpt}
                  </p>
                </div>
                <div className="hidden md:block md:col-span-3 text-[10px] uppercase tracking-[0.25em] opacity-70">
                  {e.slug ? "Read →" : "On request"}
                </div>
                <div className="hidden md:block md:col-span-1 text-right text-[10px] uppercase tracking-[0.3em]">
                  {e.kind}
                </div>
              </>
            );

            return (
              <li key={e.code} className="border-b border-[var(--rule)] last:border-b-0">
                {e.slug ? (
                  <Link
                    href={`/publications/${e.slug}`}
                    className="group block px-6 md:px-10 py-8 md:py-10 grid grid-cols-12 gap-4 items-baseline transition-colors hover:bg-ink/[0.03]"
                  >
                    {inner}
                  </Link>
                ) : (
                  <div className="group block px-6 md:px-10 py-8 md:py-10 grid grid-cols-12 gap-4 items-baseline opacity-80">
                    {inner}
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </section>

      {/* OUTRO */}
      <section className="px-6 md:px-10 py-20 grid grid-cols-12 gap-6">
        <div className="col-span-12 md:col-span-3 text-[10px] uppercase tracking-[0.3em]">
          § End of folio
        </div>
        <div className="col-span-12 md:col-span-8 md:col-start-5">
          <p className="font-serif italic text-2xl md:text-3xl leading-snug">
            For a reading copy, anthology rights, or to commission new work,
            <Link href="/contact" className="not-italic underline-walk">
              {" "}write to me
            </Link>
            .
          </p>
        </div>
      </section>

      <Colophon />
    </main>
  );
}
