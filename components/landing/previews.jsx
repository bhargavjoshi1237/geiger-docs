import {
  BookOpen,
  Check,
  Eye,
  FileText,
  FolderOpen,
  Globe,
  Lock,
  PenLine,
  RotateCcw,
  Send,
  Signature,
  Users,
} from "lucide-react";
import {
  DOCUMENT_STATUS_MAP,
  RECIPIENT_PROGRESS_MAP,
} from "@/components/internal/screens/documents/constants";
import { cn } from "@/lib/utils";
import styles from "./landing.module.css";

// Display-only workspace previews for the landing showcase; every name and number is example data.

function Pill({ dotClass, children }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-border px-2 py-0.5 text-[11px] font-medium text-foreground">
      <span className={cn("h-1.5 w-1.5 rounded-full", dotClass)} />
      {children}
    </span>
  );
}

function StatusPill({ status }) {
  return <Pill dotClass={DOCUMENT_STATUS_MAP[status].dotClass}>{status}</Pill>;
}

function Avatar({ name }) {
  const initials = name.split(" ").map((part) => part[0]).join("");
  return (
    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-accent text-[10px] font-semibold text-foreground">
      {initials}
    </span>
  );
}

function Frame({ title, meta, foot, children }) {
  return (
    <div className={styles.preview}>
      <div className={styles.previewBar}>
        <strong>{title}</strong>
        {meta}
      </div>
      <div className={styles.previewBody}>{children}</div>
      <div className={styles.previewFoot}>{foot}</div>
    </div>
  );
}

// Stagger index for .rise children.
const d = (i) => ({ "--d": i });

function WritePreview() {
  const lines = [
    <><span className={styles.mdMark}># </span>Onboarding guide</>,
    <>&nbsp;</>,
    <><span className={styles.mdMark}>## </span>Your first week</>,
    <><span className={styles.mdMark}>- </span>Laptop and accounts on <span className={styles.mdMark}>**</span>day one<span className={styles.mdMark}>**</span></>,
    <><span className={styles.mdMark}>- </span>Meet your buddy and the team</>,
    <>&nbsp;</>,
    <>Sign once you&apos;ve read the handbook:</>,
    <><span className={styles.mdField}>{"{{signature, r1}}"}</span> <span className={styles.mdField}>{"{{date, r1}}"}</span></>,
  ];
  const typed = "## Your first month";
  return (
    <Frame
      title="Onboarding guide"
      meta={
        <span className="inline-flex rounded-md border border-border p-0.5">
          <span className="inline-flex items-center gap-1 rounded bg-accent px-2 py-0.5 text-foreground"><PenLine size={12} />Write</span>
          <span className="inline-flex items-center gap-1 px-2 py-0.5"><Eye size={12} />Preview</span>
        </span>
      }
      foot={<><span>86 words · Markdown</span><StatusPill status="Draft" /></>}
    >
      <div className={cn(styles.code, styles.rise)}>
        {lines.map((line, i) => <div key={i} style={d(i)}>{line}</div>)}
        <div style={d(lines.length)}>
          <span className={styles.typed} style={{ "--chars": typed.length }}>{typed}</span>
          <span className={styles.caret} />
        </div>
      </div>
    </Frame>
  );
}

function OrganizePreview() {
  const collections = [
    { name: "Handbook", count: 31 },
    { name: "Legal", count: 12 },
    { name: "Proposals", count: 8 },
    { name: "Meeting notes", count: 54 },
  ];
  const templates = ["Meeting notes", "Project brief", "Policy"];
  return (
    <Frame
      title="Collections"
      meta={<span>4 collections</span>}
      foot={<><span>Each document sits in one collection</span><span className={styles.previewNote}>Example data</span></>}
    >
      <div className={cn("grid gap-1.5", styles.rise)}>
        {collections.map(({ name, count }, i) => (
          <div key={name} style={d(i)} className="flex items-center gap-3 rounded-lg border border-border bg-surface-subtle px-3 py-2.5">
            <FolderOpen size={15} className="text-muted-foreground" />
            <span className="flex-1 font-medium text-foreground">{name}</span>
            <span className="text-xs text-muted-foreground">{count} docs</span>
          </div>
        ))}
      </div>
      <p className="mt-5 mb-2 text-xs text-muted-foreground">Start from a template</p>
      <div className={cn("grid grid-cols-3 gap-2", styles.rise)}>
        {templates.map((name, i) => (
          <div key={name} style={d(i + collections.length)} className="rounded-lg border border-dashed border-border-strong p-3">
            <BookOpen size={15} className="text-muted-foreground" />
            <div className="mt-6 text-xs font-medium text-foreground">{name}</div>
          </div>
        ))}
      </div>
    </Frame>
  );
}

function SharePreview() {
  const modes = [
    { label: "Workspace", hint: "Everyone in this project", icon: Users },
    { label: "Public link", hint: "Read-only page for anyone", icon: Globe },
    { label: "Specific people", hint: "Only the people you add", icon: Lock, active: true },
  ];
  const people = [
    { name: "Ravi Patel", role: "Editor" },
    { name: "Mia Okafor", role: "Commenter" },
    { name: "Jon Reyes", role: "Viewer" },
  ];
  return (
    <Frame
      title="Share · Vendor agreement"
      meta={<span>3 people</span>}
      foot={<><span>Roles: viewer, commenter, editor</span><span className={styles.previewNote}>Example data</span></>}
    >
      <div className={cn("grid gap-1.5", styles.rise)}>
        {modes.map(({ label, hint, icon: Icon, active }, i) => (
          <div key={label} style={d(i)} className={cn("flex items-center gap-3 rounded-lg border px-3 py-2.5", active ? "border-foreground/40 bg-accent" : "border-border")}>
            <Icon size={15} className="text-muted-foreground" />
            <span className="flex-1">
              <span className="block font-medium text-foreground">{label}</span>
              <span className="block text-xs text-muted-foreground">{hint}</span>
            </span>
            <span className={cn("grid h-4 w-4 place-items-center rounded-full border", active ? "border-foreground" : "border-border-strong")}>
              {active && <span className="h-2 w-2 rounded-full bg-foreground" />}
            </span>
          </div>
        ))}
      </div>
      <div className={cn("mt-4 grid divide-y divide-border rounded-lg border border-border", styles.rise)}>
        {people.map(({ name, role }, i) => (
          <div key={name} style={d(i + modes.length)} className="flex items-center gap-3 px-3 py-2">
            <Avatar name={name} />
            <span className="flex-1 text-foreground">{name}</span>
            <span className="rounded-md border border-border px-2 py-0.5 text-xs text-muted-foreground">{role}</span>
          </div>
        ))}
      </div>
    </Frame>
  );
}

function ReviewPreview() {
  const comments = [
    { name: "Mia Okafor", when: "2h", body: "Can we cap the renewal increase at 3%?" },
    { name: "Ravi Patel", when: "1h", body: "Agreed. Section 2 now says 3%." },
    { name: "Ada Chen", when: "5m", body: "Looks good to me. Ready to publish." },
  ];
  return (
    <Frame
      title="Comments · Vendor agreement"
      meta={<StatusPill status="In review" />}
      foot={<><span>Commenters can discuss, not edit</span><span className={styles.previewNote}>Example data</span></>}
    >
      <div className={cn("grid gap-4", styles.rise)}>
        {comments.map(({ name, when, body }, i) => (
          <div key={name} style={d(i)} className="flex gap-3">
            <Avatar name={name} />
            <div className="min-w-0">
              <div className="text-xs text-muted-foreground"><span className="font-medium text-foreground">{name}</span> · {when} ago</div>
              <p className="mt-1 leading-relaxed text-foreground">{body}</p>
            </div>
          </div>
        ))}
        <div style={d(comments.length)} className="mt-2 flex items-center gap-2 rounded-lg border border-border bg-surface-subtle px-3 py-2 text-muted-foreground">
          <span className="flex-1">Add a comment…</span>
          <span className="grid h-7 w-7 place-items-center rounded-md bg-primary text-primary-foreground"><Send size={13} /></span>
        </div>
      </div>
    </Frame>
  );
}

function HistoryPreview() {
  const versions = [
    { v: "v7", by: "Ada Chen", when: "2 min ago", current: true },
    { v: "v6", by: "Ravi Patel", when: "1 hour ago", selected: true },
    { v: "v5", by: "Mia Okafor", when: "Yesterday" },
    { v: "v4", by: "Ada Chen", when: "3 days ago" },
  ];
  return (
    <Frame
      title="Version history"
      meta={<span>7 versions</span>}
      foot={<><span>Restoring saves a new version</span><span className={styles.previewNote}>Example data</span></>}
    >
      <div className={cn("grid gap-1", styles.rise)}>
        {versions.map(({ v, by, when, current, selected }, i) => (
          <div key={v} style={d(i)} className={cn("flex items-center gap-3 rounded-lg px-3 py-2", selected ? "bg-accent" : "")}>
            <span className="w-6 font-mono text-xs text-muted-foreground">{v}</span>
            <span className="flex-1 text-foreground">{by}</span>
            {current && <Pill dotClass="bg-emerald-400">Current</Pill>}
            <span className="text-xs text-muted-foreground">{when}</span>
          </div>
        ))}
      </div>
      <div className={cn("mt-3 overflow-hidden rounded-lg border border-border font-mono text-xs leading-6", styles.rise)}>
        <div style={d(4)} className="bg-surface-subtle px-3 text-muted-foreground">## 2. Fees and renewal</div>
        <div style={d(5)} className="bg-red-500/10 px-3 text-foreground">- Fees rise 5% on each renewal.</div>
        <div style={d(6)} className="bg-emerald-500/10 px-3 text-foreground">+ Fees rise at most 3% on renewal.</div>
      </div>
      <div className={cn("mt-3 flex justify-end", styles.rise)}>
        <span style={d(7)} className="inline-flex items-center gap-1.5 rounded-md border border-border px-3 py-1.5 text-xs font-medium text-foreground">
          <RotateCcw size={12} />Restore v6
        </span>
      </div>
    </Frame>
  );
}

function SignPreview() {
  const recipients = [
    { name: "Ada Chen", role: "Signer", progress: "signed" },
    { name: "Ravi Patel", role: "Approver", progress: "opened" },
    { name: "Mia Okafor", role: "CC", progress: "copy" },
  ];
  return (
    <Frame
      title="Send for signature"
      meta={<Pill dotClass="bg-amber-400">Out for signature</Pill>}
      foot={<><span className="inline-flex items-center gap-1.5"><Lock size={12} />Editing is locked while it&apos;s out</span><span className={styles.previewNote}>Example data</span></>}
    >
      <div className="mb-3 flex items-center justify-between text-xs text-muted-foreground">
        <span>Signing order</span>
        <span className="inline-flex rounded-md border border-border p-0.5">
          <span className="px-2 py-0.5">Any order</span>
          <span className="rounded bg-accent px-2 py-0.5 text-foreground">In order</span>
        </span>
      </div>
      <div className={cn("grid gap-1.5", styles.rise)}>
        {recipients.map(({ name, role, progress }, i) => {
          const state = RECIPIENT_PROGRESS_MAP[progress];
          return (
            <div key={name} style={d(i)} className="flex items-center gap-3 rounded-lg border border-border px-3 py-2.5">
              <span className="w-4 font-mono text-xs text-muted-foreground">{i + 1}</span>
              <Avatar name={name} />
              <span className="flex-1">
                <span className="block font-medium text-foreground">{name}</span>
                <span className="block text-xs text-muted-foreground">{role}</span>
              </span>
              <Pill dotClass={state.dotClass}>{state.label}</Pill>
            </div>
          );
        })}
      </div>
      <div className={cn("mt-4 rounded-lg border border-border bg-surface-subtle p-3", styles.rise)}>
        <div style={d(3)} className="flex items-center gap-2 text-xs text-muted-foreground">
          <Signature size={14} />Fields in the document
        </div>
        <div style={d(4)} className="mt-2 flex flex-wrap gap-1.5 font-mono text-[11px]">
          {["signature, r1", "date, r1", "name, r2"].map((field) => (
            <span key={field} className="rounded bg-accent px-1.5 py-0.5 text-foreground">{`{{${field}}}`}</span>
          ))}
        </div>
      </div>
    </Frame>
  );
}

function PublishPreview() {
  return (
    <Frame
      title="geiger.studio/docs/d/8f3c…"
      meta={<span className="inline-flex items-center gap-1"><Globe size={12} />Public</span>}
      foot={<><span className="inline-flex items-center gap-1.5"><Check size={12} />Read-only for everyone with the link</span><span className={styles.previewNote}>Example data</span></>}
    >
      <div className={cn("mx-auto max-w-[340px] pt-2", styles.rise)}>
        <div style={d(0)} className="flex items-center gap-2 text-xs text-muted-foreground"><FileText size={13} />Handbook</div>
        <h4 style={d(1)} className="mt-2 text-xl font-semibold tracking-tight text-foreground">Remote work policy</h4>
        <p style={d(2)} className="mt-1 text-xs text-muted-foreground">Published · Updated 4 Mar</p>
        <p style={d(3)} className="mt-4 leading-relaxed text-foreground">Work from anywhere in your contract country. Keep core hours of 10:00 to 15:00 in your team&apos;s time zone.</p>
        <p style={d(4)} className="mt-3 font-medium text-foreground">Equipment</p>
        <ul style={d(5)} className="mt-1 list-disc space-y-1 pl-5 text-foreground">
          <li>A laptop and monitor on day one</li>
          <li>A yearly home office budget</li>
        </ul>
      </div>
    </Frame>
  );
}

export const PREVIEWS = {
  write: WritePreview,
  organize: OrganizePreview,
  share: SharePreview,
  review: ReviewPreview,
  history: HistoryPreview,
  sign: SignPreview,
  publish: PublishPreview,
};
