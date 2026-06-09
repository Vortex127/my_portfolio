"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function Masthead() {
  const pathname = usePathname();
  const linkCls = (href: string) => 
    `transition-opacity hover:opacity-100 opacity-100 ${
      pathname === href ? "underline underline-offset-4" : ""
    }`;

  return (
    <header className="border-b border-ink">
      <div className="flex items-center justify-between px-6 md:px-10 py-3 text-[10px] md:text-xs uppercase tracking-[0.18em]">
        <nav className="flex gap-3 md:gap-5">
          <Link href="/" className={linkCls("/")}>
            Index
          </Link>
          <span className="opacity-50">/</span>
          <Link href="/publications" className={linkCls("/publications")}>
            Publications
          </Link>
          <span className="opacity-50">/</span>
          <Link href="/contact" className={linkCls("/contact")}>
            Correspondence
          </Link>
          <span className="opacity-50 hidden md:inline">/</span>
          <Link href="/projects" className={linkCls("/projects")}>
            Projects
          </Link>
        </nav>
        <div className="flex gap-4 items-center">
          <span className="hidden md:inline">VOL. 01 — MAYB</span>
          <span className="w-2 h-2 rounded-full bg-ink animate-pulse" />
        </div>
      </div>
    </header>
  );
}

export function Colophon() {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="border-t border-ink px-6 md:px-10 py-5 flex flex-wrap items-center justify-between gap-3 text-[10px] uppercase tracking-[0.3em]">
      <div className="flex flex-col md:flex-row gap-2 md:gap-5">
        <span>© {currentYear} Mirza Asfandyar Baig</span>
      </div>
      <div className="flex gap-5 opacity-70">
        <span>Hand-assembled with care</span>
        <span>END / 丘</span>
      </div>
    </footer>
  );
}
