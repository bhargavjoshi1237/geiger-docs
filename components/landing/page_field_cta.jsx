"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import styles from "./landing.module.css";

// Closing CTA over a hand-placed (SSR-stable) scatter of pages; `d` is depth 1 (far) to 3 (near), `m` keeps the page on mobile.
const POSITIONS = [
  { x: 8, y: 14, d: 2, r: -7, m: true },
  { x: 20, y: 32, d: 3, r: 5, m: false },
  { x: 5, y: 52, d: 1, r: 9, m: false },
  { x: 15, y: 72, d: 3, r: -4, m: false },
  { x: 26, y: 90, d: 2, r: 7, m: true },
  { x: 92, y: 16, d: 2, r: 6, m: true },
  { x: 80, y: 34, d: 3, r: -5, m: false },
  { x: 96, y: 54, d: 1, r: -9, m: false },
  { x: 86, y: 74, d: 3, r: 4, m: false },
  { x: 74, y: 92, d: 2, r: -7, m: true },
  { x: 40, y: 6, d: 1, r: 4, m: true },
  { x: 60, y: 5, d: 2, r: -6, m: true },
  { x: 44, y: 97, d: 1, r: -5, m: false },
  { x: 60, y: 96, d: 2, r: 6, m: false },
];

const TITLES = ["Onboarding guide", "Vendor agreement", "Q3 roadmap", "Security policy", "Launch brief", "Meeting notes", "Style guide", "Incident review", "Hiring plan", "Release notes", "Remote work policy", "Project brief", "Sales proposal", "Team handbook"];

// Per-layer size, parallax travel and atmosphere; far pages move least.
const LAYERS = {
  1: { width: "clamp(4.5rem, 7vw, 7rem)", travel: 4, className: "opacity-40 blur-[1.5px]" },
  2: { width: "clamp(5.5rem, 9vw, 9.5rem)", travel: 10, className: "opacity-70 blur-[0.4px]" },
  3: { width: "clamp(6.5rem, 11vw, 12rem)", travel: 18, className: "opacity-100" },
};

// A miniature page: title and text rows sized in % of the card via a container query, so it scales with every layer.
function PageCard({ title, index }) {
  const rows = [92, 78, 86, 54, 88, 70];
  return (
    <div className="aspect-[3/4] rounded-[8%] bg-zinc-100 p-[9%] text-zinc-900 shadow-[0_18px_40px_-12px_rgba(0,0,0,0.85)] [container-type:inline-size]">
      <div className="text-[9cqw] font-semibold leading-tight">{title}</div>
      <div className="mt-[10%] grid gap-[5cqw]">
        {rows.slice(0, 3 + (index % 4)).map((w, i) => (
          <i key={i} className="block h-[3cqw] rounded-full bg-zinc-900/15" style={{ width: `${w}%` }} />
        ))}
      </div>
      {index % 3 === 0 ? <div className="mt-[12%] w-[55%] border-t border-zinc-900/30 pt-[3%] text-[6cqw] text-zinc-500">Signature</div> : null}
    </div>
  );
}

export default function PageFieldCta({ dashboardHref = "/org" }) {
  const fieldRef = useRef(null);

  // Cursor parallax via two CSS custom properties, so pointer moves never re-render.
  useEffect(() => {
    const node = fieldRef.current;
    if (!node) return undefined;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return undefined;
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
      className="dark relative isolate overflow-hidden border-t border-white/10 bg-[#080808] px-4 py-28 sm:px-6 sm:py-36"
      style={{ "--px": "0", "--py": "0" }}
    >
      <div aria-hidden className="absolute inset-0 -z-10">
        {POSITIONS.map((pos, i) => {
          const layer = LAYERS[pos.d];
          return (
            <div
              key={TITLES[i]}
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
                  <PageCard title={TITLES[i]} index={i} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Holds the headline's contrast whatever page lands behind it. */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_46%_54%_at_50%_50%,#080808_38%,#080808cc_58%,transparent_78%)]" />

      <div className="relative mx-auto flex max-w-2xl flex-col items-center text-center">
        <h2 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">Write the next one here</h2>
        <p className="mt-5 max-w-md text-balance text-sm text-zinc-400 sm:text-base">
          Start a draft or pick a template now, and share it when it&apos;s ready.
        </p>
        <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row">
          <Link
            href={dashboardHref}
            className="inline-flex h-11 items-center gap-2 rounded-full bg-white px-6 text-sm font-medium text-zinc-950 transition-colors hover:bg-zinc-200"
          >
            Open Docs
            <ArrowRight className="h-4 w-4" />
          </Link>
          <a
            href="#lifecycle"
            className="inline-flex h-11 items-center rounded-full border border-white/15 px-6 text-sm font-medium text-zinc-200 transition-colors hover:border-white/30 hover:bg-white/5"
          >
            See how it works
          </a>
        </div>
      </div>
    </section>
  );
}
