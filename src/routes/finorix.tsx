import { createFileRoute, Link } from "@tanstack/react-router";
import { LanguageSwitch } from "@/components/LanguageSwitch";
import { useT } from "@/i18n";
import { fr } from "@/i18n/fr/finorix";
import { ArrowLeft, Expand, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import pipeline from "@/assets/finorix-report-routing.png.asset.json";
const description = "Business teams needed leasing data (deals, due dates, risk, durations, rents) stored in Oracle, but not everyone knows SQL, and a heavy BI tool was not the goal. Finorix lets them get a business report by asking a question in natural language, with analysis and export in the interface.";

const built = "An internal web chatbot. A user asks a question in French (for example \"ongoing deals with their rents\"). The system finds the closest of about 41 predefined SQL reports using semantic search, runs the query on Oracle, caches the result in Redis, and shows a table with charts in a Django interface. Access is secured through Active Directory (LDAP). The app was deployed on a VM inside BH Leasing's internal network with a fixed IP and automatic startup through the Windows Task Scheduler.";

const caption = "The question is never turned into SQL. It is embedded with MiniLM and compared to the 41 reports; the best report's pre-validated SQL runs on Oracle, or the result comes from Redis if it is already cached.";

const steps = [
  "Login through LDAP / Active Directory",
  "Question in natural language",
  "Semantic retrieval of the best report (MiniLM embedding and cosine similarity)",
  "SQL execution on Oracle, or cached result from Redis",
  "Display of a table, charts and exports, with search time, execution time and a cache indicator"
];

const stack = [
  "Python",
  "Django",
  "Sentence Transformers (MiniLM)",
  "PyTorch",
  "Oracle",
  "Redis",
  "LDAP / Active Directory",
  "Chart.js",
  "Bootstrap"
];

const decisions = [
  {
    "problem": "LLM-generated SQL can be wrong, slow, unsafe or hallucinated.",
    "choice": "pre-validated SQL reports stored in a JSON file; the NLP only routes the question to the right report.",
    "why": "exact business numbers, no SQL injection from user text, no invented queries."
  },
  {
    "problem": "user wording differs from technical report titles.",
    "choice": "each report is indexed with its title, description and example questions.",
    "why": "example questions act as semantic anchors that connect business language to the right report."
  },
  {
    "problem": "finding the right report with a small corpus.",
    "choice": "MiniLM (all-MiniLM-L6-v2) embeddings with cosine similarity, top-1 result.",
    "why": "lightweight and fast on an internal VM without a GPU; designed for sentence similarity; enough for about 41 reports."
  },
  {
    "problem": "do we need a vector database?",
    "choice": "embeddings kept in memory, exact cosine search.",
    "why": "at this size the search is instant and exact, with no extra service to deploy and maintain. A vector store would make sense with thousands of reports."
  },
  {
    "problem": "heavy Oracle queries repeated by several users.",
    "choice": "Redis cache keyed by report and parameters; results limited to 6000 rows.",
    "why": "cached answers are near-instant, and the interface stays responsive and memory is protected."
  },
  {
    "problem": "company accounts already live in Active Directory.",
    "choice": "LDAP login (service bind, user search, user bind) with a mirrored Django user.",
    "why": "no local passwords to manage, and access is limited to company employees."
  },
  {
    "problem": "users need to explore the data after the answer.",
    "choice": "client-side filters, sorting, pagination, CSV/XLSX export and Chart.js analysis.",
    "why": "once the data is loaded, interaction is instant without querying Oracle again."
  }
];

const miniLMReasons = [
  "Light and fast. It's a compact model (6 layers, 384-dimension vectors) that runs on CPU, which suits an internal VM with no GPU.",
  "Built for sentence similarity. Sentence Transformers models are trained so that sentences with the same meaning get close vectors, which is exactly the matching you need (\"rents of active deals\" ≈ \"ongoing deals with amount\").",
  "Small corpus. With ~41 reports, a larger model (MPNet, E5-large) would add CPU and RAM cost for a small gain."
];

const cosineReasons = [
  "Cosine similarity compares the direction of two vectors, not their length. For text embeddings, direction carries the meaning, so it's the natural measure.",
  "Meaning, not magnitude. Two sentences with the same meaning should be close even if the vector lengths differ because of the wording. Cosine ignores the norm; L2 (Euclidean) distance doesn't.",
  "It's the standard for Sentence Transformers. These models are trained and evaluated with cosine similarity (or the dot product on normalized vectors), so it matches how MiniLM was built.",
  "It's easy to read. The score is close to 1 for similar sentences and lower for different ones, which makes it practical for a future confidence threshold."
];

const sections = [
  { id: "the-problem", label: "The problem" },
  { id: "what-i-built", label: "What I built" },
  { id: "how-it-works", label: "How it works" },
  { id: "technical-decisions", label: "Technical decisions" },
  { id: "stack", label: "Stack" },
];
export const Route = createFileRoute("/finorix")({
  component: FinorixCaseStudy,
  head: () => ({ meta: [
    { title: "Finorix, a natural-language chatbot for Oracle reports — Aymen Ouerghi" },
    { name: "description", content: description },
    { property: "og:title", content: "Finorix, a natural-language chatbot for Oracle reports" },
    { property: "og:description", content: description },
    { property: "og:type", content: "article" },
    { name: "twitter:card", content: "summary" },
    { name: "twitter:title", content: "Finorix, a natural-language chatbot for Oracle reports" },
    { name: "twitter:description", content: description },
  ] }),
});
function SectionTitle({ number, children }: { number: string; children: string }) {
  const t = useT(fr);
  return (
    <div className="nudge-section-title">
      <span>{t(number)}</span>
      <h2>{children}</h2>
    </div>
  );
}

function FinorixCaseStudy() {
  const t = useT(fr);
  const [activeSection, setActiveSection] = useState("the-problem");
  const [activeFigure, setActiveFigure] = useState(false);
  const pageRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const page = pageRef.current;
    if (!page) return;

    page.classList.add("nudge-reveal-ready");
    const elements = Array.from(page.querySelectorAll<HTMLElement>(".nudge-reveal"));
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduceMotion) {
      elements.forEach((element) => element.classList.add("is-visible"));
      return () => page.classList.remove("nudge-reveal-ready");
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -35px" },
    );

    elements.forEach((element) => observer.observe(element));
    return () => {
      observer.disconnect();
      page.classList.remove("nudge-reveal-ready");
    };
  }, []);

  useEffect(() => {
    const sectionElements = sections
      .map((section) => document.getElementById(section.id))
      .filter((section): section is HTMLElement => section !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible) setActiveSection(visible.target.id);
      },
      { rootMargin: "-15% 0px -65%", threshold: 0 },
    );

    sectionElements.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (activeFigure && !dialog.open) dialog.showModal();
    if (!activeFigure && dialog.open) dialog.close();

    if (!activeFigure) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [activeFigure]);

  return (
    <div className="nudge-page finorix-page" ref={pageRef}>
      <div className="nudge-topbar container">
        <Link to="/" className="wordmark" aria-label={t("Aymen Ouerghi portfolio")}>{t("aymen")}<span>.</span><span className="wordmark-suffix">{" "}{t("/ portfolio")}</span></Link>
        <LanguageSwitch />
        <Link to="/" className="button button-secondary"><ArrowLeft size={16} />{t("Back to portfolio")}</Link>
      </div>
      <header className="nudge-header container">
        <span className="eyebrow">{t("CASE STUDY")}</span>
        <h1>{t("Finorix, a natural-language chatbot for Oracle reports")}</h1>
        <p className="nudge-role">{t("AI and Web Development Intern")}</p>
        <p className="nudge-period">{t("August – September 2025 · BH Leasing, Tunis, Tunisia")}</p>
        <div className="tags" aria-label={t("Project stack")}>{stack.map(item => <span key={item}>{t(item)}</span>)}</div>
      </header>
      <div className="nudge-layout container">
        <aside className="nudge-side-nav">
          <span className="eyebrow">{t("ON THIS PAGE")}</span>
          <nav aria-label={t("Case study sections")}>{sections.map(section => <a key={section.id} href={`#${section.id}`} aria-current={activeSection === section.id ? "location" : undefined}>{t(section.label)}</a>)}</nav>
        </aside>
        <main>
          <section id="the-problem" className="nudge-section nudge-reveal">
            <SectionTitle number="01">{t("The problem")}</SectionTitle><p className="nudge-problem">{t(description)}</p>
          </section>
          <section id="what-i-built" className="nudge-section nudge-reveal">
            <SectionTitle number="02">{t("What I built")}</SectionTitle><p className="nudge-problem">{t(built)}</p>
          </section>
          <section id="how-it-works" className="nudge-section nudge-reveal">
            <SectionTitle number="03">{t("How it works")}</SectionTitle>
            <figure className="nudge-figure">
              <button type="button" className="nudge-figure-button" onClick={() => setActiveFigure(true)} aria-label={t("Zoom: Finorix report routing pipeline")}>
                <img className="nudge-diagram-preview finorix-diagram-preview" src={pipeline.url} alt={t("Finorix report routing pipeline: LDAP authentication, MiniLM embeddings, cosine similarity, validated Oracle SQL, Redis cache, and table with charts and exports")} width={487} height={1920} loading="lazy" />
                <span className="nudge-zoom-hint"><Expand size={14} />{t("Click to zoom")}</span>
              </button>
              <figcaption>{t(caption)}</figcaption>
            </figure>
            <ol className="finorix-steps">{steps.map(step => <li key={step}>{t(step)}</li>)}</ol>
          </section>
          <section id="technical-decisions" className="nudge-section nudge-reveal">
            <SectionTitle number="04">{t("Technical decisions")}</SectionTitle>
            <div className="nudge-decisions-grid">{decisions.map((decision,index) => <article className="nudge-decision-card" key={decision.problem}>
              <span className="nudge-decision-number">{String(index + 1).padStart(2,"0")}</span>
              <div><span className="nudge-decision-label">{t("Problem")}</span><p>{t(decision.problem)}</p></div>
              <div><span className="nudge-decision-label">{t("My choice")}</span><p>{t(decision.choice)}</p></div>
              <div><span className="nudge-decision-label">{t("Why")}</span><p>{t(decision.why)}</p></div>
            </article>)}</div>
            <details className="nudge-sourcer-details"><summary>{t("Why MiniLM (all-MiniLM-L6-v2) for Finorix")}</summary><div>{miniLMReasons.map(reason => <p className="nudge-problem" key={reason}>{t(reason)}</p>)}</div></details>
            <details className="nudge-sourcer-details"><summary>{t("Why cosine similarity")}</summary><div>{cosineReasons.map(reason => <p className="nudge-problem" key={reason}>{t(reason)}</p>)}</div></details>
          </section>
          <section id="stack" className="nudge-section nudge-reveal">
            <SectionTitle number="05">{t("Stack")}</SectionTitle><div className="tags nudge-stack">{stack.map(item => <span key={item}>{t(item)}</span>)}</div>
          </section>
        </main>
      </div>
      <div className="nudge-bottom container"><Link to="/" className="button button-primary"><ArrowLeft size={16} />{t("Back to portfolio")}</Link></div>
      <dialog ref={dialogRef} className="nudge-lightbox" aria-label={t("Finorix report routing pipeline")} onClose={() => setActiveFigure(false)} onClick={event => { if(event.target === event.currentTarget) dialogRef.current?.close(); }}>
        <div className="nudge-lightbox-content">
          <button type="button" className="icon-button nudge-lightbox-close" onClick={() => dialogRef.current?.close()} aria-label={t("Close image")} autoFocus><X size={20} /></button>
          {activeFigure && <><img className="finorix-lightbox-image" src={pipeline.url} alt={t("Finorix report routing pipeline")} width={487} height={1920} /><p>{t(caption)}</p></>}
        </div>
      </dialog>
    </div>
  );
}
