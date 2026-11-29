import { Check } from "lucide-react";
import Logo from "@geiger/ui/logo";
import styles from "./landing.module.css";

// Hand-drawn signature stroke for the signed block.
export const SIGNATURE_PATH = "M2 20c6-1 9-14 13-14 3 0-2 15 2 15 3 0 6-11 9-11 2 0 0 8 3 8 4 0 7-9 11-9 3 0 1 6 4 6 5 0 12-4 20-5";

// Body text rows as bar widths, so the sheet reads as a document without real copy.
const BODY = [
  { heading: "1. Term" },
  { w: "96%" },
  { w: "88%" },
  { w: "62%" },
  { heading: "2. Fees and renewal" },
  { w: "92%" },
  { w: "74%" },
];

// Hero artwork: the example agreement the previews below follow, stamped once every recipient has signed.
export default function HeroDocument() {
  return (
    <div className={styles.docScene} aria-hidden="true">
      {/* The collection it lives in, peeking out behind it */}
      <div className={styles.docBack}>
        <div className={styles.docBackLabel}>
          <small>Collection</small>
          <strong>Legal · 12 documents</strong>
        </div>
      </div>
      <div className={styles.doc}>
        <div className={styles.docIssuer}>
          <span><Logo size={18} />Geiger Docs</span>
          <small>v7</small>
        </div>
        <div className={styles.docTitle}>Vendor<br />agreement</div>
        <div className={styles.docMeta}>Legal · Published · Edited 2 min ago</div>
        <div className={styles.docBody}>
          {BODY.map((row, i) => (row.heading ? <strong key={i}>{row.heading}</strong> : <i key={i} style={{ "--w": row.w }} />))}
        </div>
        <dl className={styles.docSigners}>
          <div>
            <svg className={styles.docSignature} viewBox="0 0 80 26"><path d={SIGNATURE_PATH} /></svg>
            <dt>Signer</dt>
            <dd>Ada Chen</dd>
          </div>
          <div>
            <svg className={styles.docSignature} viewBox="0 0 80 26"><path d="M2 18c5 0 7-12 11-12 3 0 0 13 4 13 3 0 5-9 9-9 2 0 1 7 4 7 4 0 9-6 14-6 4 0 3 5 7 5 4 0 10-3 16-4" /></svg>
            <dt>Approver</dt>
            <dd>Ravi Patel</dd>
          </div>
        </dl>
        <div className={styles.docStamp}>
          <strong><Check size={14} strokeWidth={2.5} />Signed</strong>
          <span>3 of 3 · 14 Mar</span>
        </div>
      </div>
      <div className={styles.docComment}>
        <span>MO</span>
        <div>
          <small>Mia Okafor · Commenter</small>
          <p>Can we cap the renewal increase at 3%?</p>
        </div>
      </div>
    </div>
  );
}
