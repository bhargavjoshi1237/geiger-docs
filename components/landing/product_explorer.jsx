"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { PREVIEWS } from "./previews";
import styles from "./landing.module.css";

const STEP_MS = 7000;

const workspace = [
  { label: "Write", title: "Write in Markdown, check it in preview", description: "A focused editor with a live preview and a word count. Drop signing fields straight into the text where they belong.", points: ["Write and Preview modes", "Signing fields inline", "Status from draft to published"], demo: "write" },
  { label: "Organize", title: "Keep related documents together", description: "Group documents into collections and start new ones from templates for the things your team writes again and again.", points: ["Flat collections", "Reusable templates", "Search and filters"], demo: "organize" },
  { label: "Review", title: "Discuss a document right next to it", description: "Comments sit beside the text, and the status moves to In review while people weigh in. Commenters can talk without changing a word.", points: ["Comment threads per document", "In review status", "Commenter role"], demo: "review" },
  { label: "History", title: "Every save is a version", description: "Open any earlier version, see what changed, and restore it. Restoring saves a new version, so nothing is ever lost.", points: ["Full version list", "Preview before restoring", "Restore in one click"], demo: "history" },
];

const outward = [
  { label: "Specific people", title: "Invite people with the role they need", description: "Keep a document in the workspace, or open it to the people you choose as viewers, commenters or editors.", points: ["Workspace, public or restricted", "Viewer, commenter, editor", "Change access any time"], demo: "share" },
  { label: "Public link", title: "Publish a clean read-only page", description: "Turn on a public link and anyone with it gets a tidy, read-only copy of the document. Turn it off and the link stops working.", points: ["Read-only public page", "One link to share", "Switch off any time"], demo: "publish" },
  { label: "Signatures", title: "Send a document for signature", description: "Add signers, approvers and people who get a copy, and choose whether they sign in order. Editing locks until signing finishes.", points: ["Signers, approvers and CC", "Any order or in order", "Progress per recipient"], demo: "sign" },
];

const SETS = { workspace, outward };

// Arrow/Home/End keys move between tabs and focus the new one.
function handleTabKey(event, index, count, onChange) {
  let next;
  if (["ArrowRight", "ArrowDown"].includes(event.key)) next = (index + 1) % count;
  if (["ArrowLeft", "ArrowUp"].includes(event.key)) next = (index - 1 + count) % count;
  if (event.key === "Home") next = 0;
  if (event.key === "End") next = count - 1;
  if (next === undefined) return;
  event.preventDefault();
  onChange(next);
  event.currentTarget.closest('[role="tablist"]').querySelectorAll('[role="tab"]')[next]?.focus();
}

// Open stage: a numbered rail whose active row fills while its preview shows; it pauses on hover and off screen.
export default function ProductExplorer({ variant = "workspace", title, description, dashboardHref = "/org" }) {
  const items = SETS[variant];
  const [selected, setSelected] = useState(0);
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);
  const rootRef = useRef(null);
  const item = items[selected];
  const Preview = PREVIEWS[item.demo];
  const id = `showcase-${variant}`;

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.3 });
    if (rootRef.current) observer.observe(rootRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={rootRef} className={styles.showcase} data-paused={!visible || hovered} style={{ "--step-ms": `${STEP_MS}ms` }}>
      <h2 className={styles.sectionTitle}>{title}</h2>
      <p className={styles.sectionDescription}>{description}</p>
      <div className={styles.showcaseRail}>
        <div role="tablist" aria-orientation="vertical" aria-label={title} className={styles.showcaseList}>
          {items.map((entry, index) => {
            const active = index === selected;
            return (
              <div key={entry.demo} className={styles.showcaseItem} data-active={active}>
                {/* The fill's own animation end advances the tour, so pausing it pauses the tour too */}
                <span
                  key={active ? `${entry.demo}-on` : entry.demo}
                  className={styles.showcaseProgress}
                  aria-hidden="true"
                  onAnimationEnd={active ? () => setSelected((current) => (current + 1) % items.length) : undefined}
                />
                <button type="button" role="tab" id={`${id}-tab-${index}`} aria-selected={active} aria-controls={`${id}-panel`} tabIndex={active ? 0 : -1} onClick={() => setSelected(index)} onKeyDown={(event) => handleTabKey(event, index, items.length, setSelected)}>
                  <span>{`0${index + 1}`}</span>{entry.label}
                </button>
                <div className={styles.showcaseBody} inert={!active}>
                  <div>
                    <div>
                      <h3>{entry.title}</h3>
                      <p>{entry.description}</p>
                      <ul>{entry.points.map((point) => <li key={point}><Check size={14} />{point}</li>)}</ul>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <Link href={dashboardHref} className={styles.textLink}>Start a document<ArrowRight size={14} /></Link>
      <div
        role="tabpanel"
        id={`${id}-panel`}
        aria-labelledby={`${id}-tab-${selected}`}
        tabIndex={0}
        className={styles.showcaseStage}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <div key={item.demo} className={styles.showcaseScene}>
          <Preview />
        </div>
      </div>
    </div>
  );
}
