import type { Metadata } from "next";
import { Masthead, Colophon } from "@/components/site-chrome";

export const metadata: Metadata = {
  title: "Asfand — Writer / Engineer",
  description: "Editorial portfolio of a published poet and software developer.",
};

// — illustrations ————————————————————————————————————————
const Terminal = () => (
  <svg viewBox="0 0 320 220" className="w-full h-auto" fill="none" stroke="currentColor" strokeWidth="2.2">
    <rect x="40" y="40" width="180" height="120" />
    <rect x="40" y="40" width="180" height="16" fill="currentColor" />
    <circle cx="52" cy="48" r="3" fill="var(--paper)" />
    <circle cx="62" cy="48" r="3" fill="var(--paper)" />
    <circle cx="72" cy="48" r="3" fill="var(--paper)" />
    <line x1="56" y1="80" x2="180" y2="80" />
    <line x1="56" y1="96" x2="160" y2="96" />
    <line x1="56" y1="112" x2="190" y2="112" />
    <line x1="56" y1="128" x2="140" y2="128" />
    <rect x="220" y="20" width="40" height="40" />
    <line x1="232" y1="32" x2="248" y2="32" />
    <line x1="232" y1="40" x2="248" y2="40" />
    <line x1="232" y1="48" x2="240" y2="48" />
    <line x1="226" y1="8" x2="232" y2="14" />
    <line x1="234" y1="6" x2="238" y2="14" />
    <line x1="244" y1="6" x2="244" y2="14" />
    <g className="text-ink"><rect x="220" y="120" width="80" height="60" className="halftone" /></g>
  </svg>
);

const Manuscript = () => (
  <svg viewBox="0 0 320 220" className="w-full h-auto" fill="none" stroke="currentColor" strokeWidth="2.2">
    <polygon points="40,180 280,180 220,80" />
    <g className="halftone" style={{ clipPath: "polygon(12.5% 100%, 100% 100%, 68.75% 36%)" }}>
      <rect x="0" y="0" width="320" height="220" />
    </g>
    <rect x="80" y="100" width="120" height="70" fill="var(--paper)" />
    <line x1="92" y1="118" x2="180" y2="118" />
    <line x1="92" y1="130" x2="170" y2="130" />
    <line x1="92" y1="142" x2="184" y2="142" />
    <line x1="92" y1="154" x2="160" y2="154" />
    <line x1="180" y1="60" x2="240" y2="180" strokeWidth="3" />
    <polygon points="180,60 188,68 176,72" fill="currentColor" />
    <rect x="250" y="150" width="30" height="30" />
    <ellipse cx="225" cy="170" rx="10" ry="4" />
  </svg>
);

const Landscape = () => (
  <svg viewBox="0 0 1200 140" className="w-full h-auto" fill="none" stroke="currentColor" strokeWidth="2" preserveAspectRatio="none">
    {/* mountains left */}
    <polygon points="40,130 110,60 160,110 200,80 260,130" />
    <polygon className="halftone" points="40,130 110,60 160,110 200,80 260,130" stroke="none" />
    <polygon points="240,130 290,90 330,130" />
    {/* bridge & cat */}
    <line x1="280" y1="115" x2="820" y2="115" />
    <line x1="280" y1="125" x2="820" y2="125" />
    <g transform="translate(560,92)">
      <path d="M0,20 L0,8 L4,4 L8,8 L12,4 L16,8 L16,20 Z" />
      <circle cx="5" cy="13" r="0.8" fill="currentColor" />
      <circle cx="11" cy="13" r="0.8" fill="currentColor" />
      <line x1="16" y1="16" x2="22" y2="14" />
    </g>
    {/* house */}
    <rect x="820" y="70" width="120" height="50" />
    <line x1="820" y1="90" x2="940" y2="90" />
    <line x1="850" y1="90" x2="850" y2="120" />
    <line x1="880" y1="90" x2="880" y2="120" />
    <line x1="910" y1="90" x2="910" y2="120" />
    {/* right peaks */}
    <polyline points="960,120 1010,40 1050,90 1090,30 1140,110 1180,70 1200,120" />
  </svg>
);

const Wave = () => (
  <svg viewBox="0 0 1200 60" className="w-full h-auto" fill="none" stroke="currentColor" strokeWidth="1.5" preserveAspectRatio="none">
    <path d="M0,30 C150,5 300,55 450,30 S750,5 900,30 1050,55 1200,25" />
    <path d="M0,40 C150,15 300,55 450,40 S750,15 900,40 1050,55 1200,38" />
  </svg>
);

const TapeDeck = () => (
  <svg viewBox="0 0 120 90" className="w-24 h-auto" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M30,15 A30,8 0 0 1 90,15" />
    <text x="60" y="12" textAnchor="middle" fontSize="7" fill="currentColor" stroke="none" className="font-mono">LOUDER · THINK</text>
    <rect x="15" y="30" width="90" height="50" />
    <circle cx="40" cy="55" r="14" />
    <circle cx="80" cy="55" r="14" />
    <line x1="34" y1="49" x2="46" y2="61" />
    <line x1="46" y1="49" x2="34" y2="61" />
    <line x1="74" y1="49" x2="86" y2="61" />
    <line x1="86" y1="49" x2="74" y2="61" />
  </svg>
);

// — page ————————————————————————————————————————————————————
export default function Index() {
  return (
    <main className="min-h-screen bg-paper text-ink font-mono">
      <Masthead />


      {/* HERO */}
      <section className="relative border-b border-ink overflow-hidden">
        <div className="grid grid-cols-12 gap-0">
          {/* Left panel */}
          <div className="col-span-12 lg:col-span-7 border-ink lg:border-r relative px-6 md:px-10 pt-10 pb-16 min-h-[78vh] flex flex-col">
            <span className="absolute top-6 left-6 font-display text-2xl">午</span>
            <span className="absolute bottom-6 left-6 font-display text-2xl">丘</span>

            <div className="text-[10px] uppercase tracking-[0.3em] mb-10 ml-px mt-px reveal" style={{ animationDelay: "60ms" }}>
              File 001 — Recorded Output of Asfandyar
            </div>

            <h1 className="font-display font-light leading-[0.86] tracking-[-0.04em] text-[17vw] md:text-[10.5vw] lg:text-[9.2vw]">
              <span className="block reveal" style={{ animationDelay: "180ms" }}>
                <em className="italic font-normal">Asfand</em>
              </span>
              <span className="block reveal text-ink-soft" style={{ animationDelay: "320ms" }}>
                writes &amp;
              </span>
              <span className="block reveal" style={{ animationDelay: "460ms" }}>
                ships.
              </span>
            </h1>

            <div className="mt-auto pt-12 grid grid-cols-12 gap-6 reveal" style={{ animationDelay: "700ms" }}>
              <p className="col-span-12 md:col-span-7 font-serif italic text-lg md:text-xl leading-snug">
                A line of verse and a line of code are the same gesture, a person
                deciding what to keep and what to let fall away.
              </p>
              <div className="col-span-12 md:col-span-5 text-[10px] uppercase tracking-[0.25em] space-y-1 self-end md:text-right">
              </div>
            </div>
          </div>

          {/* Right panel */}
          <div className="hidden lg:flex col-span-5 relative px-10 pt-10 pb-16 flex-col items-center justify-between">
            <span className="absolute top-6 right-6 font-display text-2xl">夜</span>
            <span className="absolute bottom-6 right-6 font-display text-2xl">丘</span>

            <div className="w-full text-[10px] uppercase tracking-[0.3em] flex justify-between mt-0.5 mr-1.25">
              <span>Plate I</span><span>Two Crafts, One Hand</span>
            </div>

            <div className="grid grid-cols-2 gap-8 w-full my-8 text-ink">
              <Terminal />
              <Manuscript />
            </div>

            <div className="w-full">
              <Wave />
            </div>
          </div>
        </div>

        {/* landscape strip */}
        <div className="border-t border-ink px-6 md:px-10 py-4 text-ink">
          <Landscape />
        </div>
      </section>

      {/* ABOUT */}
      <section className="border-b border-ink px-6 md:px-10 py-20 md:py-28 grid grid-cols-12 gap-6 md:gap-10">
        <div className="col-span-12 md:col-span-3">
          <div className="sticky top-8">
            <div className="text-[10px] uppercase tracking-[0.3em] mb-3">§ 01 — Note</div>
            <div className="font-display text-5xl leading-none">About</div>
            <div className="mt-6 text-[10px] uppercase tracking-[0.25em] opacity-70">
              On working <br/> in two languages
            </div>
          </div>
        </div>
        <div className="col-span-12 md:col-span-7 md:col-start-5">
          <p className="font-serif text-2xl md:text-[2rem] leading-[1.35] tracking-[-0.005em]">
            I write content and I write code. The instruments differ  <span className="italic"> a notebook, a terminal</span>, but the work is
            the same: arrange a small number of true things in an order that
            <em className="italic"> earns</em> the silence after them.
          </p>
          <p className="mt-8 font-serif text-lg leading-relaxed text-ink-soft max-w-prose">
            Published in literary quarterlies for the last 6 years and writing code for the last three. I tend to take on work where the prose and the
            architecture refuse to be separated; documentation as product, brand
            voice for technical companies, interfaces that read like sentences.
          </p>
        </div>
      </section>

      {/* RECORDED OUTPUT — published books placeholder */}
      <section className="border-b border-ink relative">
        <div className="px-6 md:px-10 py-10 grid grid-cols-12 gap-6 items-end border-b border-ink">
          <div className="col-span-6 md:col-span-3 text-[10px] uppercase tracking-[0.3em]">
            Recorded Output
          </div>
          <div className="col-span-6 md:col-span-7 font-display text-4xl md:text-5xl leading-none">
            Books & journals.
          </div>
          <div className="hidden md:block col-span-2 text-right text-[10px] uppercase tracking-[0.3em]">
            Coming soon
          </div>
        </div>

        <div className="grid grid-cols-12">
          <aside className="hidden md:flex col-span-1 border-r border-ink items-start justify-center pt-10">
            <div className="font-display text-[7rem] leading-[0.8] tracking-[-0.04em] opacity-20" style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}>
              PUB
            </div>
          </aside>

          <div className="col-span-12 md:col-span-11 px-6 md:px-10 py-16 md:py-20 flex flex-col items-center justify-center text-center gap-6 min-h-[24vh]">
            <div className="text-[10px] uppercase tracking-[0.3em] opacity-50">
              § Bibliography — assembling
            </div>
            <p className="font-serif italic text-xl md:text-2xl text-ink-soft max-w-xl leading-snug">
              A list of anthologies, literary journals, and printed collections
              this work has appeared in. Being compiled shortly.
            </p>
            <a
              href="/publications"
              className="group inline-flex items-center gap-3 text-[10px] uppercase tracking-[0.3em] border border-ink px-6 py-3 hover:bg-ink hover:text-paper transition-colors mt-2"
            >
              <span>View all publications</span>
              <span className="transition-transform duration-500 group-hover:translate-x-1">→</span>
            </a>
          </div>
        </div>

        <div className="hidden md:block absolute right-8 bottom-8 text-ink">
          <TapeDeck />
        </div>
      </section>

      {/* SKILLS */}
      <section className="border-b border-ink relative overflow-hidden">
        <div className="grid grid-cols-12">

          {/* Quote sidebar */}
          <div className="col-span-12 md:col-span-3 border-ink md:border-r p-6 md:p-10 flex flex-col justify-between min-h-[50vh]">
            <div className="text-[10px] uppercase tracking-[0.3em] opacity-60">Plate II</div>
            <div>
              <p className="font-display italic text-xl md:text-2xl leading-snug">
                only crimson ink fulfils a poet's thirst,
              </p>
              <div className="mt-4 text-[10px] uppercase tracking-[0.3em] opacity-50">
                from "Crimson Ink"
              </div>
            </div>
            <div className="halftone-dense w-8 h-24 opacity-30" />
          </div>

          {/* Skills grid */}
          <div className="col-span-12 md:col-span-9 px-6 md:px-10 py-12 md:py-16">
            <div className="text-[10px] uppercase tracking-[0.3em] border-b border-ink pb-2 mb-10 flex justify-between">
              <span>§ 02 — Craft</span><span>Skills</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">

              {/* Writing */}
              <div>
                <div className="text-[10px] uppercase tracking-[0.3em] opacity-50 mb-4">Writing</div>
                <ul className="space-y-3">
                  {[
                    ["Content Strategy", "Brand voice, editorial systems, content ops"],
                    ["Technical Writing", "Docs-as-product, API docs, developer content"],
                    ["Copywriting", "UI copy, onboarding flows, conversion writing"],
                    ["Editorial", "Long-form essays, criticism, literary journalism"],
                    ["Poetry", "Published in literary quarterlies since 2020"],
                  ].map(([skill, note]) => (
                    <li key={skill} className="grid grid-cols-[1fr_auto] gap-4 border-b border-[var(--rule)] pb-3">
                      <span className="font-serif text-base">{skill}</span>
                      <span className="text-[10px] uppercase tracking-[0.15em] opacity-50 self-center text-right hidden md:block">{note}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Engineering */}
              <div>
                <div className="text-[10px] uppercase tracking-[0.3em] opacity-50 mb-4">Engineering</div>
                <ul className="space-y-3">
                  {[
                    ["Frontend", "React.js, TypeScript, Next.js, Tailwind CSS, Lynx, React Native, Astro.js"],
                    ["Backend", "Node.js, Firebase, PostgreSQL, Supabase, MongoDB, Mongoose"],
                  ].map(([skill, note]) => (
                    <li key={skill} className="grid grid-cols-[1fr_auto] gap-4 border-b border-[var(--rule)] pb-3">
                      <span className="font-serif text-base">{skill}</span>
                      <span className="text-[10px] uppercase tracking-[0.15em] opacity-50 self-center text-right hidden md:block">{note}</span>
                    </li>
                  ))}
                </ul>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* CONTACT */}
      <section className="px-6 md:px-10 py-24 md:py-36 grid grid-cols-12 gap-6 md:gap-10">
        <div className="col-span-12 md:col-span-4 text-[10px] uppercase tracking-[0.3em]">
          § 04 — Correspondence
        </div>
        <div className="col-span-12 md:col-span-8">
          <h2 className="font-display text-5xl md:text-7xl lg:text-8xl leading-[0.95] tracking-[-0.03em]">
            Write to me. <span className="italic text-ink-soft">I read every letter.</span>
          </h2>
          <div className="mt-16 flex justify-center">
            {[
              ["Email", "mirzasfand04@gmail.com", "mailto:mirzasfand04@gmail.com"],
            ].map(([label, value, href]) => (
              <a
                key={label}
                href={href}
                className="group grid grid-cols-[5rem_1fr_1.5rem] items-baseline gap-6 border-b border-ink py-6 w-full max-w-2xl"
              >
                <span className="text-[10px] uppercase tracking-[0.3em] opacity-70">{label}</span>
                <span className="font-serif text-xl md:text-2xl underline-walk truncate">{value}</span>
                <span className="justify-self-end transition-transform duration-500 group-hover:translate-x-2">→</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <Colophon />

    </main>
  );
}
