"use client";

import { Masthead, Colophon } from "@/components/site-chrome";
import { useActionState } from "react";
import { sendContactEmail } from "./actions";

const INITIAL_STATE = { success: false, error: undefined as string | undefined };

export default function ContactPage() {
  const [state, formAction, pending] = useActionState(sendContactEmail, INITIAL_STATE);

  return (
    <main className="min-h-screen bg-paper text-ink font-mono">
      <Masthead />

      {/* HEADER */}
      <section className="border-b border-ink px-6 md:px-10 py-16 md:py-24 grid grid-cols-12 gap-6 md:gap-10">
        <div className="col-span-12 md:col-span-3">
          <div className="text-[10px] uppercase tracking-[0.3em] mb-3">§ 04 — Correspondence</div>
          <div className="font-display text-5xl leading-none">Letters</div>
          <div className="mt-6 text-[10px] uppercase tracking-[0.25em] opacity-70">
            Folio IV <br /> Two-week reply window
          </div>
        </div>
        <div className="col-span-12 md:col-span-8 md:col-start-5">
          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl leading-[0.95] tracking-[-0.03em] reveal">
            Write to me. <span className="italic text-ink-soft">I read every letter.</span>
          </h1>
          <p className="mt-8 font-serif text-xl md:text-2xl leading-snug max-w-2xl text-ink-soft">
            Commissions, collaborations, editorial work, and quieter notes — all welcome.
            I answer in long form, in the order they arrive.
          </p>
        </div>
      </section>

      {/* FORM + DETAILS */}
      <section className="border-b border-ink grid grid-cols-12">
        {/* Form */}
        <div className="col-span-12 md:col-span-8 border-ink md:border-r px-6 md:px-10 py-14 md:py-20">
          <div className="text-[10px] uppercase tracking-[0.3em] border-b border-ink pb-2 mb-10 flex justify-between">
            <span>Compose</span><span>FORM.01</span>
          </div>

          {state.success ? (
            <div className="font-serif text-2xl md:text-3xl leading-snug">
              <span className="italic">Received.</span> The letter has been folded and set aside.
              You will hear back within two weeks. — A.
            </div>
          ) : (
            <form action={formAction} className="space-y-10">
              {[
                { label: "Your name", name: "name", type: "text", placeholder: undefined },
                { label: "Your address", name: "email", type: "email", placeholder: "you@somewhere.press" },
                { label: "Subject", name: "subject", type: "text", placeholder: "A commission, a poem, a question" },
              ].map((f) => (
                <label key={f.name} className="block">
                  <div className="text-[10px] uppercase tracking-[0.3em] opacity-70 mb-2">{f.label}</div>
                  <input
                    required
                    type={f.type}
                    name={f.name}
                    placeholder={f.placeholder}
                    disabled={pending}
                    className="w-full bg-transparent border-0 border-b border-ink/40 focus:border-ink outline-none font-serif text-2xl md:text-3xl pb-2 placeholder:text-ink-soft placeholder:italic transition-colors disabled:opacity-50"
                  />
                </label>
              ))}

              <label className="block">
                <div className="text-[10px] uppercase tracking-[0.3em] opacity-70 mb-2">The letter</div>
                <textarea
                  required
                  name="message"
                  rows={6}
                  placeholder="Begin anywhere. I'm in no hurry."
                  disabled={pending}
                  className="w-full bg-transparent border-0 border-b border-ink/40 focus:border-ink outline-none font-serif text-xl md:text-2xl leading-relaxed pb-2 placeholder:text-ink-soft placeholder:italic resize-none transition-colors disabled:opacity-50"
                />
              </label>

              {state.error && (
                <p className="text-[10px] uppercase tracking-[0.3em] text-accent">
                  {state.error}
                </p>
              )}

              <div className="flex items-center justify-between pt-4">
                <span className="text-[10px] uppercase tracking-[0.3em] opacity-70">No tracking. No list.</span>
                <button
                  type="submit"
                  disabled={pending}
                  className="group inline-flex items-center gap-3 border border-ink px-6 py-3 text-[10px] uppercase tracking-[0.3em] hover:bg-ink hover:text-paper transition-colors disabled:opacity-50"
                >
                  <span>{pending ? "Sending..." : "Send the letter"}</span>
                  {!pending && (
                    <span className="transition-transform duration-500 group-hover:translate-x-1">→</span>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Sidebar */}
        <aside className="col-span-12 md:col-span-4 px-6 md:px-10 py-14 md:py-20">
          <div className="text-[10px] uppercase tracking-[0.3em] border-b border-ink pb-2 mb-10 flex justify-between">
            <span>Direct</span><span>CH.01</span>
          </div>

          <ul className="space-y-8">
            {[
              ["Email", "mirzasfand04@gmail.com", "mailto:mirzasfand04@gmail.com"],
              ["Studio", "Karachi, Pakistan", null],
            ].map(([label, value, href]) => (
              <li key={label as string} className="border-b border-[var(--rule)] pb-4">
                <div className="text-[10px] uppercase tracking-[0.3em] opacity-70 mb-2">{label}</div>
                {href ? (
                  <a href={href as string} className="group flex items-baseline justify-between gap-4">
                    <span className="font-serif text-xl md:text-2xl underline-walk truncate">{value}</span>
                    <span className="transition-transform duration-500 group-hover:translate-x-1">→</span>
                  </a>
                ) : (
                  <span className="font-serif text-xl md:text-2xl">{value}</span>
                )}
              </li>
            ))}
          </ul>

          <div className="mt-14 font-serif italic text-ink-soft leading-snug">
            "Slow correspondence is the last decent form of attention."
          </div>
        </aside>
      </section>

      <Colophon />
    </main>
  );
}
