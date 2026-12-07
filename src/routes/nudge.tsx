import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Expand, Quote, Search, Workflow, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import architecture from "@/assets/nudge-global-architecture.png.asset.json";
import detailedFlow from "@/assets/nudge-detailed-flow.png.asset.json";

const description =
  "A B2B sales team spends hours searching for companies, verifying their information and finding the right contacts. Nudge automates this journey: from an ICP (industry, location, size), the platform produces qualified leads, then hands them over to outreach.";

export const Route = createFileRoute("/nudge")({
  component: NudgeCaseStudy,
  head: () => ({
    meta: [
      { title: "Nudge, an agentic B2B sales platform — Aymen Ouerghi" },
      { name: "description", content: description },
      { property: "og:title", content: "Nudge, an agentic B2B sales platform" },
      { property: "og:description", content: description },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: "Nudge, an agentic B2B sales platform" },
      { name: "twitter:description", content: description },
    ],
  }),
});

const stack = [
  "Python",
  "FastAPI",
  "LangGraph",
  "LangChain",
  "Playwright",
  "BeautifulSoup",
  "Neo4j",
  "MCP",
  "PostgreSQL",
  "SQLite",
  "Docker",
  "Apollo",
  "Gemini",
  "Groq",
  "OpenAI",
];

const sections = [
  { id: "the-problem", label: "The problem" },
  { id: "my-scope", label: "My scope" },
  { id: "what-i-built", label: "What I built" },
  { id: "detailed-flow", label: "Detailed flow" },
  { id: "technical-decisions", label: "Technical decisions" },
  { id: "architecture", label: "Architecture in one sentence" },
  { id: "stack", label: "Stack" },
];

const decisions = [
  {
    problem: "B2B sites built with JavaScript and lazy-loading.",
    choice:
      "Playwright (rendered DOM) instead of requests + BeautifulSoup.",
    why: "Otherwise most of the content is invisible. Falls back to Apollo if scraping fails.",
  },
  {
    problem: "An LLM can hallucinate.",
    choice: "Each field = value + confidence + exact citation.",
    why: "Auditable and filterable by threshold.",
  },
  {
    problem: "Checking that the AI isn't making things up.",
    choice: "XAI metrics: faithfulness, calibration error, evidence density.",
    why: "Objective measure of extraction reliability.",
  },
  {
    problem: "Apollo and the AI contradict each other.",
    choice:
      "The AI replaces Apollo only if confidence is 0.8 or higher; lists are merged by union.",
    why: "Apollo remains the trusted baseline.",
  },
  {
    problem: "Incomplete profile.",
    choice:
      "DQS score (completeness 50%, synergy 30%, AI self-score 20%), a single re-scrape if below 0.55.",
    why: "Bounded correction loop, no uncontrolled cost.",
  },
  {
    problem: "Cost of contact APIs.",
    choice: "Waterfall, cheapest first, escalate only when data is missing.",
    why: "Cost control; a missing contact never blocks the campaign.",
  },
  {
    problem: "Data that changes over time.",
    choice: "Neo4j with CURRENT / ARCHIVED versions.",
    why: "Change history without loss.",
  },
  {
    problem: "Integration with other agents.",
    choice: "Sourcer packaged as an MCP server.",
    why: "Clear tool contract between modules.",
  },
  {
    problem: "Failures of external services.",
    choice: "Gemini model rotation, backoff, invalid JSON never persisted.",
    why: "Resilient pipeline.",
  },
];

const scopeCaption =
  "Global architecture of the platform. My scope is the Sourcer and the Global Orchestrator; the other modules were built by the team.";
const flowCaption =
  "For each company: Apollo enrichment, then website analysis if a site is available (otherwise fall back to Apollo), merging of both sources, discovery and enrichment of personas, collection of intent signals, then storage in Neo4j.";

type FigureId = "scope" | "flow";

function SectionTitle({ number, children }: { number: string; children: string }) {
  return (
    <div className="nudge-section-title">
      <span>{number}</span>
      <h2>{children}</h2>
    </div>
  );
}

function NudgeCaseStudy() {
  const [activeSection, setActiveSection] = useState("the-problem");
  const [activeFigure, setActiveFigure] = useState<FigureId | null>(null);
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

  const figure =
    activeFigure === "scope"
      ? { id: "scope" as const, caption: scopeCaption }
      : activeFigure === "flow"
        ? { id: "flow" as const, caption: flowCaption }
        : null;

  return (
    <div className="nudge-page" ref={pageRef}>
      <div className="nudge-topbar container">
        <Link to="/" className="wordmark" aria-label="Aymen Ouerghi portfolio">
          aymen<span>.</span>
          <span className="wordmark-suffix"> / portfolio</span>
        </Link>
        <Link to="/" className="button button-secondary">
          <ArrowLeft size={16} />
          Back to portfolio
        </Link>
      </div>

      <header className="nudge-header container">
        <span className="eyebrow">CASE STUDY</span>
        <h1>Nudge, an agentic B2B sales platform</h1>
        <p className="nudge-role">AI Developer (Sourcer and Global Orchestrator)</p>
        <p className="nudge-period">
          February – August 2026 · Addvocate, Marsa, Tunisia (part-time)
        </p>
        <div className="tags" aria-label="Project stack">
          {stack.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
      </header>

      <div className="nudge-layout container">
        <aside className="nudge-side-nav">
          <span className="eyebrow">ON THIS PAGE</span>
          <nav aria-label="Case study sections">
            {sections.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                aria-current={activeSection === section.id ? "location" : undefined}
              >
                {section.label}
              </a>
            ))}
          </nav>
        </aside>

        <main>
          <section id="the-problem" className="nudge-section nudge-reveal">
            <SectionTitle number="01">The problem</SectionTitle>
            <p className="nudge-problem">{description}</p>
          </section>

          <section id="my-scope" className="nudge-section nudge-reveal">
            <SectionTitle number="02">My scope</SectionTitle>
            <figure className="nudge-figure">
              <button
                type="button"
                className="nudge-figure-button"
                onClick={() => setActiveFigure("scope")}
                aria-label={`Zoom: ${scopeCaption}`}
              >
                <img
                  className="nudge-diagram-preview"
                  src={architecture.url}
                  alt="Global architecture of the AI Outbound platform: frontend, global orchestrator, qualifier engine, sourcer, outreach engine, data stores and external APIs"
                  width={1536}
                  height={1024}
                  loading="lazy"
                />
                <span className="nudge-zoom-hint">
                  <Expand size={14} /> Click to zoom
                </span>
              </button>
              <figcaption>{scopeCaption}</figcaption>
            </figure>
          </section>

          <section id="what-i-built" className="nudge-section nudge-reveal">
            <SectionTitle number="03">What I built</SectionTitle>
            <div className="nudge-built-grid">
              <article className="nudge-built-card">
                <Search size={22} />
                <h3>Sourcer (Inject &amp; Collect)</h3>
                <p>
                  company discovery, web scraping, extraction, merging, personas, intent signals,
                  Neo4j.
                </p>
              </article>
              <article className="nudge-built-card">
                <Workflow size={22} />
                <h3>Global Orchestrator</h3>
                <p>
                  campaign lifecycle, multi-agent coordination via MCP, state management, timeouts
                  and retries, and an API consumed by the frontend.
                </p>
              </article>
            </div>
          </section>

          <section id="detailed-flow" className="nudge-section nudge-reveal">
            <SectionTitle number="04">Detailed flow</SectionTitle>
            <figure className="nudge-figure">
              <button
                type="button"
                className="nudge-figure-button"
                onClick={() => setActiveFigure("flow")}
                aria-label={`Zoom: ${flowCaption}`}
              >
                <img
                  className="nudge-diagram-preview"
                  src={detailedFlow.url}
                  alt="Detailed flow sequence diagram"
                  width={1399}
                  height={1065}
                  loading="lazy"
                />
                <span className="nudge-zoom-hint">
                  <Expand size={14} /> Click to zoom
                </span>
              </button>
              <figcaption>{flowCaption}</figcaption>
            </figure>
          </section>

          <section id="technical-decisions" className="nudge-section nudge-reveal">
            <SectionTitle number="05">Technical decisions</SectionTitle>
            <div className="nudge-decisions-grid">
              {decisions.map((decision, index) => (
                <article className="nudge-decision-card" key={decision.problem}>
                  <span className="nudge-decision-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <span className="nudge-decision-label">Problem</span>
                    <p>{decision.problem}</p>
                  </div>
                  <div>
                    <span className="nudge-decision-label">My choice</span>
                    <p>{decision.choice}</p>
                  </div>
                  <div>
                    <span className="nudge-decision-label">Why</span>
                    <p>{decision.why}</p>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section id="architecture" className="nudge-section nudge-reveal">
            <SectionTitle number="06">Architecture in one sentence</SectionTitle>
            <blockquote className="nudge-quote">
              <Quote size={27} />
              <p>LangGraph orchestrates inside the Sourcer; MCP orchestrates between modules.</p>
            </blockquote>
          </section>

          <section id="stack" className="nudge-section nudge-reveal">
            <SectionTitle number="07">Stack</SectionTitle>
            <div className="tags nudge-stack">
              {stack.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </section>
        </main>
      </div>

      <div className="nudge-bottom container">
        <Link to="/" className="button button-primary">
          <ArrowLeft size={16} />
          Back to portfolio
        </Link>
      </div>

      <dialog
        ref={dialogRef}
        className="nudge-lightbox"
        aria-label={figure?.caption ?? "Diagram preview"}
        onClose={() => setActiveFigure(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialogRef.current?.close();
        }}
      >
        <div className="nudge-lightbox-content">
          <button
            type="button"
            className="icon-button nudge-lightbox-close"
            onClick={() => dialogRef.current?.close()}
            aria-label="Close image"
            autoFocus
          >
            <X size={20} />
          </button>
          {figure?.id === "flow" ? (
            <img
              className="nudge-lightbox-image"
              src={detailedFlow.url}
              alt="Detailed flow sequence diagram"
              width={1399}
              height={1065}
            />
          ) : (
            <img
              className="nudge-lightbox-image"
              src={architecture.url}
              alt="Global architecture of the AI Outbound platform: frontend, global orchestrator, qualifier engine, sourcer, outreach engine, data stores and external APIs"
              width={1536}
              height={1024}
            />
          )}
          {figure && <p>{figure.caption}</p>}
        </div>
      </dialog>
    </div>
  );
}
