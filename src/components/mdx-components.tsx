import type { MDXComponents } from "mdx/types";
import Image from "next/image";

export function PullQuote({ children }: { children: React.ReactNode }) {
  return (
    <blockquote className="border-l-2 border-ink pl-8 my-12 font-display italic text-2xl md:text-3xl leading-snug text-ink-soft">
      {children}
    </blockquote>
  );
}

export function Note({ children }: { children: React.ReactNode }) {
  return (
    <aside className="border border-(--rule) px-6 py-4 my-8 text-[10px] uppercase tracking-[0.25em] text-ink-soft">
      {children}
    </aside>
  );
}

export function Break({ label }: { label?: string }) {
  return (
    <div className="flex items-center gap-6 my-16 text-[10px] uppercase tracking-[0.3em] opacity-60">
      <span className="ticker flex-1" />
      {label && <span>{label}</span>}
      <span className="ticker flex-1" />
    </div>
  );
}

export function Epigraph({
  children,
  author,
}: {
  children: React.ReactNode;
  author?: string;
}) {
  return (
    <div className="my-12 pl-8 border-l border-ink">
      <div className="font-serif italic text-xl text-ink-soft leading-snug">
        {children}
      </div>
      {author && (
        <div className="mt-3 text-[10px] uppercase tracking-[0.3em] opacity-60">
          — {author}
        </div>
      )}
    </div>
  );
}

export function StageGrid({ children }: { children: React.ReactNode }) {
  return (
    <div className="my-10 grid grid-cols-1 md:grid-cols-2 border border-(--rule) divide-y md:divide-y-0 md:divide-x divide-(--rule)">
      {children}
    </div>
  );
}

export function Stage({
  number,
  title,
  children,
}: {
  number: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="p-6 md:p-8">
      <div className="text-[10px] uppercase tracking-[0.3em] opacity-50 mb-1 font-mono italic">
        Stage {number}
      </div>
      <div className="text-[10px] uppercase tracking-[0.3em] font-mono mb-4">
        {title}
      </div>
      <div className="font-serif text-base leading-relaxed text-ink-soft">
        {children}
      </div>
    </div>
  );
}

export function Figure({
  src,
  alt,
  caption,
  size = "full",
}: {
  src: string;
  alt: string;
  caption?: string;
  size?: "full" | "wide" | "mid" | "narrow";
}) {
  const widthCls =
    size === "narrow" ? "max-w-xs mx-auto" :
    size === "mid"    ? "max-w-lg mx-auto" :
    size === "wide"   ? "max-w-3xl mx-auto" :
                        "w-full";

  return (
    <figure className={`my-10 ${widthCls}`}>
      <div className="border border-(--rule) overflow-hidden">
        <Image
          src={src}
          alt={alt}
          width={1200}
          height={800}
          className="w-full h-auto"
          style={{ display: "block" }}
        />
      </div>
      {caption && (
        <figcaption className="mt-3 text-[10px] uppercase tracking-[0.25em] opacity-60 text-center">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    PullQuote,
    Note,
    Break,
    Epigraph,
    Figure,
    StageGrid,
    Stage,
    ...components,
  };
}
