import { createFileRoute, Link } from "@tanstack/react-router";
import { LanguageSwitch } from "@/components/LanguageSwitch";
import { useT } from "@/i18n";
import { fr } from "@/i18n/fr/nudge";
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

// Selected verbatim excerpts from Inject & Collect - Project Features Overview.
const sourcerFeatures = [
  { title: "Intelligent Company Discovery", items: [
    "Searches and identifies companies via Apollo.io API",
    "Filters by industry, location, and size criteria",
    "Retrieves initial company profiles with basic metadata",
  ] },
  { title: "Website Data Extraction & Analysis", items: [
    "Autonomous web scraping using Playwright",
    "Smart lazy-loading and dynamic content handling",
    "HTML to pseudo-Markdown conversion for better AI comprehension",
  ] },
  { title: "Advanced Technical Fingerprinting", items: [
    "Detects HTTP headers and server information",
    "Identifies external scripts and CDN sources",
    "Analyzes CSS patterns and JavaScript global objects",
    "Maintains signature database for 17+ popular tools and services",
  ] },
  { title: "AI-Powered Data Extraction & Enrichment", items: [
    "Uses Google Gemini models (pro and lite tiers with fallback)",
    "Automatically handles retries and model unavailability",
    "Returns confidence-scored JSON for every extracted field",
  ] },
  { title: "Financial Data Intelligence", items: [
    "Automated PDF detection and download from company websites",
    "Vision AI for decoding complex financial tables",
    "Extracts: annual revenue, fiscal year end, funding information",
    "Handles multiple currencies and regional subsidiaries",
  ] },
  { title: "Data Quality & Explainability (XAI)", items: [
    "Assigns confidence scores (0.0-1.0) to every data point (LLM judgment, not a fixed formula)",
    "Tracks evidence sources with exact citations",
    "Generates Data Quality Score (DQS) after merge:",
    "final = completeness×0.5 + synergy×0.3 + ai_score×0.2",
  ] },
  { title: "Data Merging & Conflict Resolution", items: [
    "Threshold-based field replacement (AI only replaces if confidence ≥ 0.8)",
    "Consolidates lists (technologies, funding events, subsidiaries) via union",
    "Preserves exclusive attributes from both sources",
    "Recalculates DQS after merging for final profile quality",
  ] },
  { title: "Persona Discovery & Enrichment", items: [
    "Automated extraction of decision-makers and key personnel from company websites",
    "LinkedIn profile detection and recovery",
    "Hunter.io - Email finder and position verification",
    "Snov.io - Email discovery fallback",
    "Serper - Web search for additional personas",
  ] },
  { title: "Persistent Storage & Querying", items: [
    "Neo4j graph database integration",
    "Stores company profiles with all relationships",
    "Enables complex queries: revenue range, technology stack, location, etc.",
    "Supports time-series tracking of company data changes",
    "Linkage between companies and discovered personas",
  ] },
  { title: "Comparison & Analysis Reports", items: [
    "Generates side-by-side competitor comparisons",
    "Produces full company reports with all enriched data",
    "Quality metrics and data provenance documentation",
    "Exportable JSON and structured output formats",
  ] },
];

function SectionTitle({ number, children }: { number: string; children: string }) {
  const t = useT(fr);
  return (
    <div className="nudge-section-title">
      <span>{t(number)}</span>
      <h2>{children}</h2>
    </div>
  );
}

function NudgeCaseStudy() {
  const t = useT(fr);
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
        <Link to="/" className="wordmark" aria-label={t("Aymen Ouerghi portfolio")}>{t("aymen")}<span>.</span>
          <span className="wordmark-suffix">{" "}{t("/ portfolio")}</span>
        </Link>
        <LanguageSwitch />
        <Link to="/" className="button button-secondary">
          <ArrowLeft size={16} />{t("Back to portfolio")}</Link>
      </div>

      <header className="nudge-header container">
        <span className="eyebrow">{t("CASE STUDY")}</span>
        <h1>{t("Nudge, an agentic B2B sales platform")}</h1>
        <p className="nudge-role">{t("AI Developer (Sourcer and Global Orchestrator)")}</p>
        <p className="nudge-period">{t("February – August 2026 · Addvocate, Marsa, Tunisia (part-time)")}</p>
        <div className="tags" aria-label={t("Project stack")}>
          {stack.map((item) => (
            <span key={item}>{t(item)}</span>
          ))}
        </div>
      </header>

      <div className="nudge-layout container">
        <aside className="nudge-side-nav">
          <span className="eyebrow">{t("ON THIS PAGE")}</span>
          <nav aria-label={t("Case study sections")}>
            {sections.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                aria-current={activeSection === section.id ? "location" : undefined}
              >
                {t(section.label)}
              </a>
            ))}
          </nav>
        </aside>

        <main>
          <section id="the-problem" className="nudge-section nudge-reveal">
            <SectionTitle number="01">{t("The problem")}</SectionTitle>
            <p className="nudge-problem">{t(description)}</p>
          </section>

          <section id="my-scope" className="nudge-section nudge-reveal">
            <SectionTitle number="02">{t("My scope")}</SectionTitle>
            <figure className="nudge-figure">
              <button
                type="button"
                className="nudge-figure-button"
                onClick={() => setActiveFigure("scope")}
                aria-label={`${t("Zoom")}: ${t(scopeCaption)}`}
              >
                <img
                  className="nudge-diagram-preview"
                  src={architecture.url}
                  alt={t("Global architecture of the AI Outbound platform: frontend, global orchestrator, qualifier engine, sourcer, outreach engine, data stores and external APIs")}
                  width={1536}
                  height={1024}
                  loading="lazy"
                />
                <span className="nudge-zoom-hint">
                  <Expand size={14} />{" "}{t("Click to zoom")}</span>
              </button>
              <figcaption>{t(scopeCaption)}</figcaption>
            </figure>
          </section>

          <section id="what-i-built" className="nudge-section nudge-reveal">
            <SectionTitle number="03">{t("What I built")}</SectionTitle>
            <div className="nudge-built-grid">
              <article className="nudge-built-card">
                <Search size={22} />
                <h3>{t("Sourcer (Inject & Collect)")}</h3>
                <p>{t("company discovery, web scraping, extraction, merging, personas, intent signals, Neo4j.")}</p>
              </article>
              <article className="nudge-built-card">
                <Workflow size={22} />
                <h3>{t("Global Orchestrator")}</h3>
                <p>{t("campaign lifecycle, multi-agent coordination via MCP, state management, timeouts and retries, and an API consumed by the frontend.")}</p>
              </article>
            </div>
            <div className="nudge-sourcer-overview">
              <span className="eyebrow">{t("SOURCER · INJECT & COLLECT")}</span>
              <h3>{t("Core Features")}</h3>
              <p>{t("An intelligent company data collection and enrichment system that automatically discovers, analyzes, and stores detailed organizational information from multiple sources into a unified Neo4j database.")}</p>
              <div className="nudge-sourcer-grid">
                {sourcerFeatures.map((feature, index) => (
                  <article className="nudge-sourcer-card" key={feature.title}>
                    <span className="nudge-decision-number">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h4>{t(feature.title)}</h4>
                    <ul>
                      {feature.items.map((item) => <li key={item}>{t(item)}</li>)}
                    </ul>
                  </article>
                ))}
              </div>
              <details className="nudge-sourcer-details">
                <summary>{t("SmartScraperAI — extraction engine & quality metrics")}</summary>
                <div>
                  <p>{t("The")}{" "}<code>smart_scraper_ai.py</code>{" "}{t("module is the intelligent data extraction engine of the system. It orchestrates AI-powered analysis of website content and financial data to extract structured company information with confidence scoring.")}</p>
                  <h4>{t("Dynamic Page Navigation")}</h4>
                  <ul>
                    <li>{t("Smart Scrolling: Auto-scroll with lazy-loading detection")}</li>
                    <li>{t("Missing Field Targeting: AI-driven link selection to find incomplete data")}</li>
                    <li>{t("Recursive Navigation: Follows internal links to gather more information")}</li>
                    <li>{t("Seen URL Tracking: Prevents duplicate processing")}</li>
                  </ul>
                  <h4>{t("XAI (Explainable AI) Metrics Injection")}</h4>
                  <p>{t("Per-field")}{" "}<code>confidence</code>{t(": Assigned by Gemini in [0.0, 1.0] based on extraction certainty (prompt rule; not a closed-form equation).")}</p>
                  <ul>
                    <li>{t("Faithfulness Score:")}{" "}<code>1</code>{" "}{t("if")}{" "}<code>source</code>{" "}{t("is found in raw scraped text, else")}{" "}<code>0</code></li>
                    <li>{t("Calibration Error:")}{" "}<code>abs(confidence − SequenceMatcher(value, source).ratio())</code></li>
                    <li>{t("Evidence Density:")}{" "}<code>len(value) / len(source)</code></li>
                  </ul>
                  <h4>{t("Final data_quality_score (in main_discovery.py after Apollo+AI merge)")}</h4>
                  <pre>{`completeness = filled(name, domain, industry, country, technologies, linkedin_url) / 6
synergy      = 1.0 if Apollo+AI else 0.5 if one source else 0.0
final_score  = completeness×0.5 + synergy×0.3 + ai_original_score×0.2`}</pre>
                  <h4>{t("Confidence-Scored Output")}</h4>
                  <p>{t("Every extracted field includes:")}</p>
                  <pre>{`{
  "field_name": {
    "value": "extracted_data",
    "confidence": 0.85,
    "source": "exact_citation_from_text"
  }
}`}</pre>
                </div>
              </details>
            </div>
          </section>

          <section id="detailed-flow" className="nudge-section nudge-reveal">
            <SectionTitle number="04">{t("Detailed flow")}</SectionTitle>
            <figure className="nudge-figure">
              <button
                type="button"
                className="nudge-figure-button"
                onClick={() => setActiveFigure("flow")}
                aria-label={`${t("Zoom")}: ${t(flowCaption)}`}
              >
                <img
                  className="nudge-diagram-preview"
                  src={detailedFlow.url}
                  alt={t("Detailed flow sequence diagram")}
                  width={1399}
                  height={1065}
                  loading="lazy"
                />
                <span className="nudge-zoom-hint">
                  <Expand size={14} />{" "}{t("Click to zoom")}</span>
              </button>
              <figcaption>{t(flowCaption)}</figcaption>
            </figure>
          </section>

          <section id="technical-decisions" className="nudge-section nudge-reveal">
            <SectionTitle number="05">{t("Technical decisions")}</SectionTitle>
            <div className="nudge-decisions-grid">
              {decisions.map((decision, index) => (
                <article className="nudge-decision-card" key={decision.problem}>
                  <span className="nudge-decision-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <span className="nudge-decision-label">{t("Problem")}</span>
                    <p>{t(decision.problem)}</p>
                  </div>
                  <div>
                    <span className="nudge-decision-label">{t("My choice")}</span>
                    <p>{t(decision.choice)}</p>
                  </div>
                  <div>
                    <span className="nudge-decision-label">{t("Why")}</span>
                    <p>{t(decision.why)}</p>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section id="architecture" className="nudge-section nudge-reveal">
            <SectionTitle number="06">{t("Architecture in one sentence")}</SectionTitle>
            <blockquote className="nudge-quote">
              <Quote size={27} />
              <p>{t("LangGraph orchestrates inside the Sourcer; MCP orchestrates between modules.")}</p>
            </blockquote>
          </section>

          <section id="stack" className="nudge-section nudge-reveal">
            <SectionTitle number="07">{t("Stack")}</SectionTitle>
            <div className="tags nudge-stack">
              {stack.map((item) => (
                <span key={item}>{t(item)}</span>
              ))}
            </div>
          </section>
        </main>
      </div>

      <div className="nudge-bottom container">
        <Link to="/" className="button button-primary">
          <ArrowLeft size={16} />{t("Back to portfolio")}</Link>
      </div>

      <dialog
        ref={dialogRef}
        className="nudge-lightbox"
        aria-label={t(figure?.caption) ?? t("Diagram preview")}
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
            aria-label={t("Close image")}
            autoFocus
          >
            <X size={20} />
          </button>
          {figure?.id === "flow" ? (
            <img
              className="nudge-lightbox-image"
              src={detailedFlow.url}
              alt={t("Detailed flow sequence diagram")}
              width={1399}
              height={1065}
            />
          ) : (
            <img
              className="nudge-lightbox-image"
              src={architecture.url}
              alt={t("Global architecture of the AI Outbound platform: frontend, global orchestrator, qualifier engine, sourcer, outreach engine, data stores and external APIs")}
              width={1536}
              height={1024}
            />
          )}
          {figure && <p>{t(figure.caption)}</p>}
        </div>
      </dialog>
    </div>
  );
}
