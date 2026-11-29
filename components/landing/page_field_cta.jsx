"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { ArrowRight, FileText } from "lucide-react";
import { cn } from "@/lib/utils";
import { SIGNATURE_PATH } from "./hero_document";
import styles from "./landing.module.css";

// Closing CTA over a hand-placed (SSR-stable) scatter of pages; `d` is depth 1 (far) to 3 (near), `m` keeps the page on mobile.
const POSITIONS = [
  { x: 8, y: 14, d: 2, r: -7, m: true },
  { x: 20, y: 34, d: 3, r: 5, m: false },
  { x: 5, y: 54, d: 1, r: 9, m: false },
  { x: 15, y: 74, d: 3, r: -4, m: false },
  { x: 26, y: 92, d: 2, r: 7, m: true },
  { x: 92, y: 16, d: 2, r: 6, m: true },
  { x: 80, y: 36, d: 3, r: -5, m: false },
  { x: 96, y: 56, d: 1, r: -9, m: false },
  { x: 86, y: 76, d: 3, r: 4, m: false },
  { x: 74, y: 94, d: 2, r: -7, m: true },
  { x: 40, y: 6, d: 1, r: 4, m: true },
  { x: 60, y: 5, d: 2, r: -6, m: true },
  { x: 44, y: 97, d: 1, r: -5, m: false },
  { x: 60, y: 96, d: 2, r: 6, m: false },
];

// Each page is a believable document: a title plus one detail (status, signature or comment).
const PAGES = [
  { title: "Vendor agreement", detail: "signature" },
  { title: "Onboarding guide", detail: "status", status: "Published", dot: "bg-emerald-500" },
  { title: "Q3 roadmap", detail: "comment", initials: "MO" },
  { title: "Security policy", detail: "status", status: "In review", dot: "bg-amber-500" },
  { title: "Launch brief", detail: "status", status: "Draft", dot: "bg-zinc-400" },
  { title: "Sales proposal", detail: "signature" },
  { title: "Style guide", detail: "comment", initials: "RP" },
  { title: "Incident review", detail: "status", status: "Published", dot: "bg-emerald-500" },
  { title: "Hiring plan", detail: "comment", initials: "AC" },
  { title: "Statement of work", detail: "signature" },
  { title: "Release notes", detail: "status", status: "Draft", dot: "bg-zinc-400" },
  { title: "Project brief", detail: "status", status: "In review", dot: "bg-amber-500" },
  { title: "Team handbook", detail: "comment", initials: "JR" },
  { title: "Offer letter", detail: "signature" },
];

// Words the headline cycles through, as if someone were rewriting it in the editor.
const WORDS = ["handbook", "proposal", "contract", "brief", "policy", "doc"];

// Per-layer size, parallax travel and atmosphere; far pages move least.
const LAYERS = {
  1: { width: "clamp(4.5rem, 7vw, 7rem)", travel: 4, className: "opacity-35 blur-[1.5px]" },
  2: { width: "clamp(5.5rem, 9vw, 9.5rem)", travel: 10, className: "opacity-70 blur-[0.4px]" },
  3: { width: "clamp(6.5rem, 11vw, 12rem)", travel: 18, className: "opacity-100" },
};

const reducedMotionQuery = "(prefers-reduced-motion: reduce)";
const subscribeReducedMotion = (onChange) => {
  const media = window.matchMedia(reducedMotionQuery);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
};
const usePrefersReducedMotion = () => useSyncExternalStore(subscribeReducedMotion, () => window.matchMedia(reducedMotionQuery).matches, () => false);

// Type a word, hold it, select it like a double-click, clear it, then type the next one.
function useEditorTypewriter(words, enabled) {
  const [state, setState] = useState({ index: 0, length: words[0].length, phase: "hold" });

  useEffect(() => {
    if (!enabled) return undefined;
    const word = words[state.index];
    const delay = { type: 85, hold: 1800, select: 550 }[state.phase];
    const timer = setTimeout(() => {
      setState((current) => {
        if (current.phase === "type") {
          return current.length < word.length ? { ...current, length: current.length + 1 } : { ...current, phase: "hold" };
        }
        if (current.phase === "hold") return { ...current, phase: "select" };
        return { index: (current.index + 1) % words.length, length: 0, phase: "type" };
      });
    }, delay);
    return () => clearTimeout(timer);
  }, [enabled, state, words]);

  return { text: words[state.index].slice(0, state.length), selected: state.phase === "select" };
}

// A miniature page: type and rows are sized in % of the card via a container query, so it scales with every layer.
function PageCard({ page, index }) {
  const rows = [92, 78, 86, 54, 88, 70];
  return (
    <div className="relative aspect-[3/4] rounded-[8%] bg-zinc-100 p-[9%] text-zinc-900 shadow-[0_18px_40px_-12px_rgba(0,0,0,0.85)] [container-type:inline-size]">
      <div className="text-[9cqw] font-semibold leading-tight">{page.title}</div>
      <div className="mt-[9%] grid gap-[5cqw]">
        {rows.slice(0, 3 + (index % 3)).map((w, i) => (
          <i key={i} className="block h-[3cqw] rounded-full bg-zinc-900/15" style={{ width: `${w}%` }} />
        ))}
      </div>
      <div className="absolute inset-x-[9%] bottom-[8%]">
        {page.detail === "signature" ? (
          <div className="w-[62%]">
            <svg viewBox="0 0 80 26" className="h-[13cqw] w-full text-zinc-900">
              <path d={SIGNATURE_PATH} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <div className="border-t border-zinc-900/30 pt-[3%] text-[6cqw] text-zinc-500">Signed</div>
          </div>
        ) : null}
        {page.detail === "status" ? (
          <span className="inline-flex items-center gap-[3cqw] rounded-full border border-zinc-900/15 px-[5cqw] py-[1.5cqw] text-[6.5cqw] font-medium">
            <span className={cn("h-[3.5cqw] w-[3.5cqw] rounded-full", page.dot)} />
            {page.status}
          </span>
        ) : null}
      </div>
      {/* Comment bubbles hang off the page edge, like a note in the margin */}
      {page.detail === "comment" ? (
        <span className="absolute -right-[14%] top-[42%] grid h-[24cqw] w-[24cqw] place-items-center rounded-full rounded-bl-none bg-white text-[8cqw] font-semibold text-zinc-900 shadow-[0_8px_18px_-6px_rgba(0,0,0,0.7)] ring-1 ring-zinc-900/10">
          {page.initials}
        </span>
      ) : null}
    </div>
  );
}

export default function PageFieldCta({ dashboardHref = "/org" }) {
  const fieldRef = useRef(null);
  const reduced = usePrefersReducedMotion();
  const { text, selected } = useEditorTypewriter(WORDS, !reduced);

  // Cursor parallax via two CSS custom properties, so pointer moves never re-render.
  useEffect(() => {
    const node = fieldRef.current;
    if (!node) return undefined;
    if (window.matchMedia?.(reducedMotionQuery).matches) return undefined;
    if (!window.matchMedia?.("(pointer: fine)").matches) return undefined;

    let frame = 0;
    const onMove = (e) => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const box = node.getBoundingClientRect();
        if (!box.width || !box.height) return;
        node.style.setProperty("--px", String(((e.clientX - box.left) / box.width - 0.5) * 2));
        node.style.setProperty("--py", String(((e.clientY - box.top) / box.height - 0.5) * 2));
      });
    };
    const onLeave = () => {
      node.style.setProperty("--px", "0");
      node.style.setProperty("--py", "0");
    };

    node.addEventListener("pointermove", onMove);
    node.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      node.removeEventListener("pointermove", onMove);
      node.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    // Always dark, like the Events closing CTA, so the paper pages read in both themes.
    <section
      ref={fieldRef}
      className="dark relative isolate overflow-hidden border-t border-white/10 bg-[#080808] px-4 py-28 sm:px-6 sm:py-40"
      style={{ "--px": "0", "--py": "0" }}
    >
      {/* Faint ruled lines and a low glow, like a lit page on a desk */}
      <div aria-hidden className="absolute inset-0 -z-20 bg-[linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:100%_32px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_50%,#000_30%,transparent_80%)]" />
      <div aria-hidden className="absolute inset-0 -z-20 bg-[radial-gradient(ellipse_50%_45%_at_50%_100%,#ffffff14,transparent_70%)]" />

      <div aria-hidden className="absolute inset-0 -z-10">
        {POSITIONS.map((pos, i) => {
          const layer = LAYERS[pos.d];
          const page = PAGES[i];
          return (
            <div
              key={page.title}
              className={cn("absolute -translate-x-1/2 -translate-y-1/2", !pos.m && "hidden sm:block")}
              style={{ left: `${pos.x}%`, top: `${pos.y}%`, width: layer.width }}
            >
              <div
                className={layer.className}
                style={{
                  transform: `translate3d(calc(var(--px) * ${layer.travel}px), calc(var(--py) * ${layer.travel}px), 0)`,
                  transition: "transform 400ms cubic-bezier(0.22, 1, 0.36, 1)",
                }}
              >
                <div
                  className={styles.drift}
                  style={{ rotate: `${pos.r}deg`, animationDelay: `${(i % 7) * -1.9}s`, animationDuration: `${16 + (i % 5) * 3}s` }}
                >
                  <PageCard page={page} index={i} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Holds the headline's contrast whatever page lands behind it. */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_46%_54%_at_50%_50%,#080808_38%,#080808cc_58%,transparent_78%)]" />

      <div className="relative mx-auto flex max-w-3xl flex-col items-center text-center">
        {/* An editor tab for the document about to be written */}
        <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] py-1 pl-2.5 pr-3 text-xs text-zinc-400 backdrop-blur">
          <FileText className="h-3.5 w-3.5" />
          Untitled document
          <span className="h-1 w-1 rounded-full bg-zinc-600" />
          <span className="inline-flex items-center gap-1.5"><span className="h-1.5 w-1.5 rounded-full bg-zinc-400" />Draft</span>
        </span>

        <h2 className="mt-7 text-4xl font-semibold tracking-tight text-white sm:text-6xl" aria-label="Write the next document here">
          <span aria-hidden className="mr-3 font-mono text-[0.7em] font-normal text-zinc-600">#</span>
          <span aria-hidden>
            Write the next
            <br />
            {/* The typed word sits on its own line so the first line never shifts while it changes */}
            <span className="whitespace-nowrap">
              <span className={cn("rounded-[0.12em] transition-colors duration-150", selected && "bg-sky-500/35")}>{text}</span>
              <span className={styles.caret} style={{ width: "0.06em", background: "var(--color-sky-400, oklch(74.6% 0.16 232.661))" }} />
              {" "}here.
            </span>
          </span>
        </h2>

        <p className="mt-6 max-w-md text-balance text-sm text-zinc-400 sm:text-base">
          Start a draft or pick a template now, and share it when it&apos;s ready.
        </p>
        <div className="mt-9 flex flex-col items-center gap-4 sm:flex-row">
          <Link
            href={dashboardHref}
            className="inline-flex h-11 items-center gap-2 rounded-full bg-white px-6 text-sm font-medium text-zinc-950 transition-colors hover:bg-zinc-200"
          >
            Start writing
            <ArrowRight className="h-4 w-4" />
          </Link>
          <a
            href="#lifecycle"
            className="inline-flex h-11 items-center rounded-full border border-white/15 px-6 text-sm font-medium text-zinc-200 transition-colors hover:border-white/30 hover:bg-white/5"
          >
            See how it works
          </a>
        </div>
        <p className="mt-10 font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-600">
          Markdown · Version history · Public links · Signatures
        </p>
      </div>
    </section>
  );
}
