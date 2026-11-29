import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, Plus } from "lucide-react";
import Footer from "@geiger/ui/footer";
import { Header } from "@/components/header";
import HeroDocument, { SIGNATURE_PATH } from "./hero_document";
import ProductExplorer from "./product_explorer";
import DocumentLifecycle from "./document_lifecycle";
import PageFieldCta from "./page_field_cta";
import styles from "./landing.module.css";

const SITE_URL = "https://geiger.studio";
const DASHBOARD_HREF = "/org";

const faqs = [
  {
    question: "What is Geiger Docs?",
    answer: "The document workspace of the Geiger suite. Write in Markdown, organize documents into collections, keep every version, share them and send them for signature from one project your team shares.",
  },
  {
    question: "How is it different from Geiger Notes?",
    answer: "Notes is a free-form canvas for thinking. Docs holds the structured documents that come out of it, ready to review, publish, share and sign.",
  },
  {
    question: "Can I share a document outside my team?",
    answer: "Yes. Turn on a public link for a read-only page anyone with the link can open, or invite specific people as viewers, commenters or editors.",
  },
  {
    question: "Can people sign documents?",
    answer: "Yes. Place signature, initials, name, date and text fields in the document, then send it to signers, approvers and people who get a copy. Choose whether they sign in any order or one after another.",
  },
  {
    question: "What happens to older versions?",
    answer: "Every save is kept. Open any version from the history, see what it said, and restore it. A restore is saved as a new version, so the history is never rewritten.",
  },
];

// The hero's table of contents, in page order.
const contents = [["Workspace", "#workspace"], ["Lifecycle", "#lifecycle"], ["Sharing & signing", "#sharing"], ["Use cases", "#use-cases"], ["Questions", "#faq"]];

// What search engines and AI answers should know about the product.
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "SoftwareApplication",
      "@id": `${SITE_URL}/docs#app`,
      name: "Geiger Docs",
      applicationCategory: "BusinessApplication",
      applicationSubCategory: "Team document workspace",
      operatingSystem: "Web",
      url: `${SITE_URL}/docs`,
      description: "Geiger Docs is a team document workspace: write in Markdown, organize documents into collections and templates, keep version history, share with roles or a public link, and send documents for signature.",
      featureList: [
        "Markdown editor with live preview",
        "Draft, In review, Published and Archived statuses",
        "Collections and reusable templates",
        "Version history with one-click restore",
        "Comments with a commenter role",
        "Sharing with viewer, commenter and editor roles",
        "Read-only public links",
        "Send for signature to signers, approvers and CC recipients",
        "Sequential or parallel signing order",
      ],
      publisher: { "@type": "Organization", "@id": `${SITE_URL}/#organization`, name: "Geiger Studios", url: `${SITE_URL}/` },
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map(({ question, answer }) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: { "@type": "Answer", text: answer },
      })),
    },
  ],
};

function SectionHeading({ title, description }) {
  return (
    <div className={styles.sectionHeading}>
      <h2 className={styles.sectionTitle}>{title}</h2>
      {description && <p className={styles.sectionDescription}>{description}</p>}
    </div>
  );
}

// Text rows for the use-case sheets, as bar widths.
const rows = (...widths) => widths.map((w, i) => <i key={i} style={{ "--w": `${w}%` }} />);

const useCases = [
  {
    title: "Handbooks and policies",
    description: "Keep the handbook in one collection, publish each page, and restore any earlier wording in a click.",
    art: (
      <div className={`${styles.formatArt} ${styles.handbookArt}`} aria-hidden="true">
        {["Benefits", "Remote work", "Security"].map((title, i) => (
          <div key={title} className={`${styles.sheet} ${i === 2 ? styles.sheetInverse : ""}`} style={{ "--i": i }}>
            <b>{title}</b>{rows(92, 80, 88, 56, 84)}
          </div>
        ))}
      </div>
    ),
  },
  {
    title: "Proposals and contracts",
    description: "Review the terms in comments, then send the final version to signers and approvers.",
    art: (
      <div className={`${styles.formatArt} ${styles.contractArt}`} aria-hidden="true">
        <div className={`${styles.sheet} ${styles.sheetInverse}`}>
          <b>Vendor agreement</b>{rows(94, 82, 90, 60)}
          <svg viewBox="0 0 80 26"><path d={SIGNATURE_PATH} /></svg>
          <span>Ada Chen · Signer</span>
        </div>
        <em>Signed</em>
      </div>
    ),
  },
  {
    title: "Notes and briefs from templates",
    description: "Save the shape of a meeting note or project brief once, and start each new one from it.",
    art: (
      <div className={`${styles.formatArt} ${styles.templateArt}`} aria-hidden="true">
        <div className={styles.sheet}>
          <b>Project brief</b><span>## Goal</span>{rows(80, 64)}<span>## Scope</span>{rows(72)}
        </div>
        <ArrowRight size={22} />
        {["Launch brief", "Pricing brief"].map((title, i) => (
          <div key={title} className={styles.sheet} style={{ "--i": i }}>
            <b>{title}</b>{rows(88, 72, 90, 50)}
          </div>
        ))}
      </div>
    ),
  },
];

export default function DocsLandingPage() {
  return (
    <div className={styles.page}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <a href="#main-content" className={styles.skipLink}>Skip to content</a>
      <Header dashboardHref={DASHBOARD_HREF} />
      <main id="main-content" className={styles.main}>
        {/* The hero is a page: its footer is the table of contents for the rest of this one */}
        <div className={styles.heroPanel}>
          {/* Suite grid wash, the same one geiger-dash and geiger-events use */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 rounded-[inherit] bg-[linear-gradient(to_right,#80808030_1px,transparent_1px),linear-gradient(to_bottom,#80808030_1px,transparent_1px)] bg-[size:24px_24px] [mask-composite:intersect] [mask-image:linear-gradient(to_bottom,transparent,#000_120px),radial-gradient(ellipse_60%_55%_at_50%_0%,#000_70%,transparent_100%)]" />
          <section className={`${styles.container} ${styles.hero}`}>
            <div>
              <h1 className={styles.heroTitle}>Write it, share it & get it signed in one workspace.</h1>
              <p className={styles.heroDescription}>Geiger Docs covers drafting, review, version history, sharing and signatures. Every document stays in one project your team shares.</p>
              <div className={styles.actions}>
                <Link href={DASHBOARD_HREF} className={styles.primaryButton}>Open Docs<ArrowRight size={16} /></Link>
                <a href="#workspace" className={styles.secondaryButton}>See the workspace</a>
              </div>
            </div>
            <HeroDocument />
          </section>
          <nav className={styles.container} aria-label="On this page">
            <div className={styles.heroContents}>
              <span>Contents</span>
              {contents.map(([label, href], i) => <a key={href} href={href}><small>{`0${i + 1}`}</small>{label}</a>)}
              <ArrowDown size={16} className={styles.heroContentsArrow} aria-hidden="true" />
            </div>
          </nav>
        </div>

        <section id="workspace" className={`${styles.container} ${styles.section}`}>
          <ProductExplorer
            variant="workspace"
            dashboardHref={DASHBOARD_HREF}
            title="Everything a document needs, in one place"
            description="Write it, file it, talk it over and keep every version, without leaving the document." />
        </section>

        <DocumentLifecycle dashboardHref={DASHBOARD_HREF} />

        <section id="sharing" className={`${styles.container} ${styles.section}`}>
          <ProductExplorer
            variant="outward"
            dashboardHref={DASHBOARD_HREF}
            title="Share it, publish it, get it signed"
            description="Choose exactly who sees a document, give the world a read-only page, or send it out for signature." />
        </section>

        <section id="use-cases" className={`${styles.container} ${styles.section}`}>
          <SectionHeading
            title="For the documents your team keeps coming back to"
            description="Use the parts a document needs. A meeting note needs a template; a contract needs reviewers and signers." />
          <div className={styles.formatCards}>
            {useCases.map(({ title, description, art }) => (
              <article key={title} className={styles.formatCard}>
                {art}
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="faq" className={`${styles.container} ${styles.section} ${styles.faqSection}`}>
          <div>
            <h2 className={styles.sectionTitle}>Questions</h2>
            <a href="mailto:help@geiger.studio" className={styles.textLink}>Email help@geiger.studio<ArrowUpRight size={14} /></a>
          </div>
          <div>
            {faqs.map(({ question, answer }) => (
              <details className={styles.faq} key={question}>
                <summary>{question}<Plus size={18} aria-hidden="true" /></summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </section>

        <PageFieldCta dashboardHref={DASHBOARD_HREF} />
      </main>
      <Footer />
    </div>
  );
}
