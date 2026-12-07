import { createFileRoute, Link } from "@tanstack/react-router";
import { LanguageSwitch } from "@/components/LanguageSwitch";
import { useT } from "@/i18n";
import { fr } from "@/i18n/fr/embedai";
import { ArrowLeft, BrainCircuit, Expand, FlaskConical, Github, SearchCode, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const title = "EmbedAI, an intelligent assistant for STM32 code development and testing";

const overview =
  "EmbedAI helps embedded developers write, analyze and validate their STM32 code faster, through a web application and a VS Code extension. I was in charge of AI-based bug detection, as well as automated code analysis and testing.";

const headerBadges = [
  "Python",
  "PyTorch",
  "Bi-LSTM",
  "FastAPI",
  "VS Code Extension",
  "Clang",
  "GCC",
  "Unity",
  "CMock",
];

const blocks = [
  {
    icon: BrainCircuit,
    title: "AI — Bi-LSTM",
    text: "Does this code look buggy?",
  },
  {
    icon: SearchCode,
    title: "Clang / GCC / Clang-Tidy",
    text: "Does it compile? What are the exact errors (line, type)?",
  },
  {
    icon: FlaskConical,
    title: "Unity / CMock",
    text: "Does it behave correctly, without a board plugged in?",
  },
];

const flows = [
  {
    title: "3 complementary building blocks",
    caption:
      "The same STM32 code goes through three blocks: the Bi-LSTM (buggy / clean), Clang / GCC with Clang-Tidy (exact errors), and Unity + CMock (unit tests with mocked hardware).",
    diagram: `                        STM32 code
                            │
        ┌───────────────────┼────────────────────┐
        ▼                   ▼                    ▼
    Bi-LSTM            Clang / GCC          Unity + CMock
  buggy / clean        exact errors          unit tests
      (AI)            (+ Clang-Tidy)      (mocked hardware)`,
  },
  {
    title: "Model architecture",
    caption:
      "The Bi-LSTM reads the code in both directions: the meaning of a token often depends on the context before and after it (for example, interpreting == in if (a == b)). The cost is about 2× that of a simple LSTM.",
    diagram: `Tokens (IDs)
     │
     ▼
Embedding (dim 64)
     │
     ▼
Bi-LSTM (hidden 128 × 2 directions)
     │
     ▼
Concat of forward / backward states (256)
     │
     ▼
Linear (256 → 1)  →  Sigmoid
     │
     ▼
score > 0.5: buggy, otherwise: clean`,
  },
];

const dataPrep = [
  "Devign dataset (Hugging Face): C function source code with a label of 1 (buggy) or 0 (clean).",
  "Code tokenization (words and symbols { } ( ) ; ,), a vocabulary of about 10,000 tokens with <PAD> and <UNK>, and sequences truncated or padded to 256 tokens.",
];

const training = [
  "Trained from scratch (no pre-trained model): BCELoss, Adam optimizer, learning rate 1e-3, batch size 64, about 20 epochs.",
  "Improvements: grid search (learning rate × batch size), early stopping (patience 5), oversampling to balance buggy / clean classes.",
  "Evaluation: precision, recall, F1, confusion matrix and ROC-AUC. The model reaches 80% accuracy: it is a helper signal, not a formal proof.",
];

const integration = [
  "FastAPI API: POST /predict receives the code and returns buggy or clean.",
  "VS Code extension: the developer selects code, runs the detection command and sees the verdict directly in the editor.",
];

const analysisTools = [
  ["GCC", "Standard C/C++ compiler, STM32 cross-compilation"],
  ["Clang", "LLVM compiler with very readable diagnostics (file, line, message)"],
  ["Clang-Tidy", "Static analysis: potential bugs, style, best practices"],
];

const diagnostic = `file: main.c          line: 12        severity: error
type: uninitialized variable
message: variable 'a' is uninitialized when used here`;

const testing: [string, string][] = [
  ["Unity", "unit testing framework for C (assertions, runner, PASS / FAIL result)."],
  [
    "CMock",
    "generates mocks from header files to simulate the STM32 HAL (for example HAL_GPIO_WritePin), with no board plugged in.",
  ],
  [
    "GCC",
    "compiles the code under test, the tests and the mocks into a binary run on the host machine.",
  ],
];

const stack = [
  "Python",
  "PyTorch",
  "FastAPI",
  "VS Code Extension",
  "Clang",
  "Clang-Tidy",
  "GCC (arm-none-eabi)",
  "Unity",
  "CMock",
  "STM32 HAL",
  "Hugging Face (Devign)",
];

const sections = [
  { id: "overview", label: "Overview" },
  { id: "architecture", label: "Architecture" },
  { id: "bug-detection", label: "AI bug detection" },
  { id: "static-analysis", label: "Static analysis" },
  { id: "unit-testing", label: "Embedded unit testing" },
  { id: "stack", label: "Stack" },
];

export const Route = createFileRoute("/embedai")({
  component: EmbedaiCaseStudy,
  head: () => ({
    meta: [
      { title: `${title} — Aymen Ouerghi` },
      { name: "description", content: overview },
      { property: "og:title", content: title },
      { property: "og:description", content: overview },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: overview },
    ],
  }),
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

function BulletList({ items }: { items: string[] }) {
  const t = useT(fr);
  return (
    <ul className="finorix-steps case-bullets">
      {items.map((item) => (
        <li key={item}>{t(item)}</li>
      ))}
    </ul>
  );
}

function EmbedaiCaseStudy() {
  const t = useT(fr);
  const [activeSection, setActiveSection] = useState("overview");
  const [zoomed, setZoomed] = useState<number | null>(null);
  const pageRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const zoomedFlow = zoomed === null ? undefined : flows[zoomed];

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
      { threshold: 0.04, rootMargin: "0px 0px -35px" },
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
    const open = zoomed !== null;

    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();

    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [zoomed]);

  const flowFigure = (index: number) => {
    const flow = flows[index];
    if (!flow) return null;
    return (
      <figure className="nudge-figure case-flow">
        <div className="case-flow-frame">
          <div className="case-flow-bar">
            <span>{t(flow.title)}</span>
            <button type="button" onClick={() => setZoomed(index)} aria-label={`${t("Zoom")}: ${t(flow.title)}`}>
              <Expand size={13} />{t("Click to zoom")}</button>
          </div>
          <pre tabIndex={0}>{t(flow.diagram)}</pre>
        </div>
        <figcaption>{t(flow.caption)}</figcaption>
      </figure>
    );
  };

  return (
    <div className="nudge-page anesthesia-page mlops-page embedai-page" ref={pageRef}>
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
        <h1>{t(title)}</h1>
        <p className="nudge-role">{t("Academic project · ESPRIT with ACTIA Group")}</p>
        <p className="nudge-period">{t("January – May 2025")}</p>
        <div className="tags" aria-label={t("Project stack")}>
          {headerBadges.map((item) => (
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
          <section id="overview" className="nudge-section nudge-reveal">
            <SectionTitle number="01">{t("Overview")}</SectionTitle>
            <p className="nudge-problem">{t(overview)}</p>
          </section>

          <section id="architecture" className="nudge-section nudge-reveal">
            <SectionTitle number="02">{t("Architecture: 3 complementary building blocks")}</SectionTitle>
            {flowFigure(0)}
            <h3 className="case-subtitle">{t("Question each block answers")}</h3>
            <div className="nudge-built-grid">
              {blocks.map((block) => (
                <article className="nudge-built-card" key={block.title}>
                  <block.icon size={22} />
                  <h3>{t(block.title)}</h3>
                  <p>{t(block.text)}</p>
                </article>
              ))}
            </div>
          </section>

          <section id="bug-detection" className="nudge-section nudge-reveal">
            <SectionTitle number="03">{t("AI bug detection (Bi-LSTM)")}</SectionTitle>
            <p className="nudge-problem">{t("Binary classification of a C function: buggy (probably incorrect or vulnerable) or clean (probably correct). The model answers “is there a bug?”, not “which kind of error?”.")}</p>
            <h3 className="case-subtitle">{t("Data and preprocessing")}</h3>
            <BulletList items={dataPrep} />
            <h3 className="case-subtitle">{t("Model architecture")}</h3>
            {flowFigure(1)}
            <h3 className="case-subtitle">{t("Training and improvement")}</h3>
            <BulletList items={training} />
            <h3 className="case-subtitle">{t("Integration")}</h3>
            <BulletList items={integration} />
          </section>

          <section id="static-analysis" className="nudge-section nudge-reveal">
            <SectionTitle number="04">{t("Static analysis: GCC, Clang, Clang-Tidy")}</SectionTitle>
            <p className="nudge-problem">{t("In the web application, the user writes or uploads STM32 code. The backend analyzes it with Clang and Clang-Tidy, while GCC remains the reference for the real STM32 toolchain (arm-none-eabi-gcc).")}</p>
            <div className="case-table-wrap">
              <table className="case-table">
                <caption>{t("Analysis tools")}</caption>
                <thead>
                  <tr>
                    <th scope="col">{t("Tool")}</th>
                    <th scope="col">{t("Role")}</th>
                  </tr>
                </thead>
                <tbody>
                  {analysisTools.map((row) => (
                    <tr key={row[0]}>
                      <td>{t(row[0])}</td>
                      <td>{t(row[1])}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="nudge-problem">{t("The result is a structured diagnostic that feeds the interface, a PDF report, error statistics and the analysis history:")}</p>
            <figure className="nudge-figure case-flow">
              <div className="case-flow-frame">
                <div className="case-flow-bar">
                  <span>{t("Structured diagnostic")}</span>
                </div>
                <pre tabIndex={0}>{t(diagnostic)}</pre>
              </div>
            </figure>
            <h3 className="case-subtitle">{t("Complementarity with AI")}</h3>
            <p className="nudge-problem">{t("Clang is deterministic and gives the exact error, but does not catch every logic bug; the Bi-LSTM learns bug patterns and reacts fast, but remains probabilistic.")}</p>
          </section>

          <section id="unit-testing" className="nudge-section nudge-reveal">
            <SectionTitle number="05">{t("Embedded unit testing: Unity and CMock")}</SectionTitle>
            <p className="nudge-problem">{t("Testing every function on a real board is slow and costly. Tests therefore run on a PC (host), with the hardware simulated.")}</p>
            <ul className="finorix-steps case-bullets">
              {testing.map(([name, text]) => (
                <li key={name}>
                  <strong>{t(name)}</strong>: {t(text)}
                </li>
              ))}
              <li>{t("Dataset of STM32 functions paired with their tests (columns: function code, description, test function) for test generation.")}</li>
            </ul>
            <h3 className="case-subtitle">{t("Example")}</h3>
            <p className="nudge-problem">{t("Testing the GPIO interrupt callback. The test calls HAL_GPIO_EXTI_Callback(GPIO_PIN_0) with the GPIO mocked, then checks that the button state has toggled.")}</p>
          </section>

          <section id="stack" className="nudge-section nudge-reveal">
            <SectionTitle number="06">{t("Stack")}</SectionTitle>
            <div className="tags nudge-stack">
              {stack.map((item) => (
                <span key={item}>{t(item)}</span>
              ))}
            </div>
            <a
              href="https://github.com/ymen200/EmbedAI_STM32"
              target="_blank"
              rel="noreferrer"
              className="button button-secondary case-repo-link"
            >
              <Github size={16} />{t("View the project on GitHub")}</a>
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
        aria-label={t(zoomedFlow?.title) ?? t("Diagram")}
        onClose={() => setZoomed(null)}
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
          {zoomedFlow && (
            <>
              <pre className="case-flow-zoom" tabIndex={0}>
                {t(zoomedFlow.diagram)}
              </pre>
              <p>{t(zoomedFlow.caption)}</p>
            </>
          )}
        </div>
      </dialog>
    </div>
  );
}
