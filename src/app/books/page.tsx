import type { Metadata } from "next";
import { Masthead, Colophon } from "@/components/site-chrome";
import { getAllBooks } from "@/lib/books";

export const metadata: Metadata = {
  title: "Books — Asfand",
  description: "Published books and collections by Asfand.",
  openGraph: {
    title: "Books — Asfand",
    description: "Published books, poetry collections, and authored works.",
  },
};

export default function BooksPage() {
  const books = getAllBooks();

  return (
    <main className="min-h-screen bg-paper text-ink font-mono">
      <Masthead />

      {/* HEADER */}
      <section className="border-b border-ink px-6 md:px-10 py-16 md:py-24 grid grid-cols-12 gap-6 md:gap-10">
        <div className="col-span-12 md:col-span-3">
          <div className="text-[10px] uppercase tracking-[0.3em] mb-3">§ 03 — Bibliography</div>
          <div className="font-display text-5xl leading-none">Books</div>
        </div>
        <div className="col-span-12 md:col-span-8 md:col-start-5">
          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl leading-[0.95] tracking-[-0.03em] reveal">
            Published works,{" "}
            <span className="italic text-ink-soft">bound and numbered.</span>
          </h1>
          <p className="mt-8 font-serif text-xl md:text-2xl leading-snug max-w-2xl text-ink-soft">
            Full-length collections, chapbooks, and anthologies. Each entry includes ISBN for reference and ordering.
          </p>
        </div>
      </section>

      {/* BOOKS LIST */}
      {books.length > 0 ? (
        <section className="border-b border-ink">
          <div className="px-6 md:px-10 py-4 grid grid-cols-12 gap-4 text-[10px] uppercase tracking-[0.3em] border-b border-ink opacity-70">
            <span className="col-span-2 md:col-span-1">Year</span>
            <span className="col-span-10 md:col-span-7">Title / Publisher</span>
            <span className="hidden md:block md:col-span-3">ISBN</span>
            <span className="hidden md:block md:col-span-1 text-right">Type</span>
          </div>

          <ul>
            {books.map((book, i) => (
              <li key={i} className="border-b border-[var(--rule)] last:border-b-0">
                <div className="px-6 md:px-10 py-8 md:py-10 grid grid-cols-12 gap-4 items-baseline">
                  <span className="col-span-2 md:col-span-1 font-display text-xl">
                    {book.year}
                  </span>
                  <div className="col-span-10 md:col-span-7">
                    <div className="font-display text-2xl md:text-4xl leading-[1.05] tracking-[-0.015em]">
                      {book.title}
                    </div>
                    <div className="italic text-ink-soft text-lg md:text-xl mt-1">
                      {book.publisher}
                    </div>
                    <p className="mt-3 font-serif text-base md:text-lg leading-snug text-ink-soft max-w-2xl">
                      {book.description}
                    </p>
                    {book.pages && (
                      <div className="mt-2 text-xs opacity-60">{book.pages} pages</div>
                    )}
                    {!book.available && (
                      <div className="mt-2 text-xs uppercase tracking-[0.2em] text-accent">
                        Out of print
                      </div>
                    )}
                  </div>
                  <div className="hidden md:block md:col-span-3 font-mono text-sm opacity-70">
                    {book.isbn || "—"}
                  </div>
                  <div className="hidden md:block md:col-span-1 text-right text-[10px] uppercase tracking-[0.3em]">
                    {book.type}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </section>
      ) : (
        <section className="border-b border-ink px-6 md:px-10 py-20 md:py-32">
          <div className="max-w-2xl mx-auto text-center">
            <div className="text-[10px] uppercase tracking-[0.3em] opacity-50 mb-6">
              § Catalogue — In preparation
            </div>
            <p className="font-serif italic text-2xl md:text-3xl leading-snug text-ink-soft">
              Book publications are being catalogued. Check back soon, or{" "}
              <a href="/contact" className="not-italic underline-walk">
                inquire directly
              </a>{" "}
              for availability and ordering information.
            </p>
          </div>
        </section>
      )}
      <Colophon />
    </main>
  );
}
