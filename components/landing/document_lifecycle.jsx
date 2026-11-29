"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { ArrowRight, Check, Globe, MessageSquare, PenLine, Signature } from "lucide-react";
import styles from "./landing.module.css";

const steps = [
  { label: "Draft", icon: PenLine, title: "Start the draft", description: "Write from a blank page or a template, and file it in a collection. Every save is kept as a version.", status: "Draft saved", detail: "Vendor agreement · v3" },
  { label: "Review", icon: MessageSquare, title: "Get it reviewed", description: "Move it to In review and invite commenters. Their notes sit next to the text, and the changes land as new versions.", status: "In review", detail: "4 comments · v6" },
  { label: "Publish", icon: Globe, title: "Publish and share", description: "Mark it Published, then keep it in the workspace, share it with specific people or turn on a public link.", status: "Published", detail: "Public link on · v7" },
  { label: "Sign", icon: Signature, title: "Collect the signatures", description: "Send it to signers and approvers. Editing locks while it's out, and the signed copy stays read-only.", status: "Signed by everyone", detail: "3 of 3 · 14 Mar 16:42" },
];

const STEP_MS = 3200;
const ENTER = "motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-1 motion-safe:duration-500";

const reducedMotionQuery = "(prefers-reduced-motion: reduce)";
const subscribeReducedMotion = (onChange) => {
  const media = window.matchMedia(reducedMotionQuery);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
};
const usePrefersReducedMotion = () => useSyncExternalStore(subscribeReducedMotion, () => window.matchMedia(reducedMotionQuery).matches, () => false);

// One document's life from first draft to signed copy, mirroring the Events landing's guest journey.
export default function DocumentLifecycle({ dashboardHref = "/org" }) {
  const [active, setActive] = useState(0);
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);
  const diagramRef = useRef(null);
  const reduced = usePrefersReducedMotion();
  const playing = visible && !hovered && !reduced;
  const step = steps[active];
  const Icon = step.icon;

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.5 });
    if (diagramRef.current) observer.observe(diagramRef.current);
    return () => observer.disconnect();
  }, []);

  // Walks through the lifecycle while it is on screen; hovering the diagram holds the current step.
  useEffect(() => {
    if (!playing) return undefined;
    const timer = setTimeout(() => setActive((current) => (current + 1) % steps.length), STEP_MS);
    return () => clearTimeout(timer);
  }, [playing, active]);

  return (
    <section id="lifecycle" className={styles.journeySection} aria-labelledby="lifecycle-heading">
      <div className={styles.container}>
        <div className={styles.sectionHeading}>
          <h2 id="lifecycle-heading" className={styles.sectionTitle}>One document, from first draft to signed copy</h2>
          <p className={styles.sectionDescription}>Follow a single document through Geiger Docs. Its status, versions, sharing and signatures all live on the same record.</p>
        </div>
        <div className={styles.journeyLayout}>
          <div className={styles.journeyCopy} aria-live="polite">
            <span className={styles.journeyStep}>Step {active + 1} of {steps.length}</span>
            <div key={active} className={ENTER}>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </div>
            <a href={dashboardHref} className={styles.textLink}>Start a document<ArrowRight size={14} /></a>
          </div>
          <div ref={diagramRef} className={styles.journeyDiagram} onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}>
            <div className={styles.journeySteps} aria-label="Document lifecycle steps">
              <span className={styles.journeyLine} style={{ "--journey-fill": active / (steps.length - 1) }} aria-hidden="true" />
              {steps.map(({ label, icon: StepIcon }, index) => (
                <button type="button" key={label} aria-pressed={active === index} onClick={() => setActive(index)}>
                  <span className={styles.journeyNode}>
                    {index < active ? <Check size={18} /> : <StepIcon size={18} strokeWidth={1.75} />}
                    {active === index && playing ? <svg key={active} className={styles.journeyTimer} viewBox="0 0 52 52" aria-hidden="true"><circle cx="26" cy="26" r="25" style={{ animationDuration: `${STEP_MS}ms` }} /></svg> : null}
                  </span>
                  <span>{label}</span>
                </button>
              ))}
            </div>
            <div className={styles.journeyRecord}>
              <div className={styles.journeyRecordTop}><span>Document record</span><span>Example data</span></div>
              <div key={active} className={`${styles.journeyRecordBody} ${ENTER}`}>
                <div className={styles.journeyRecordIcon}><Icon size={22} strokeWidth={1.5} /></div>
                <div><span>{step.status}</span><strong>{step.detail}</strong></div>
              </div>
              <div className={styles.journeyRecordBottom}><span>The same record in the editor, the Shared list and the public page</span><span>Vendor agreement</span></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
