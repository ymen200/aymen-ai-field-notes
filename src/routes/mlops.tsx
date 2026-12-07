import { createFileRoute, Link } from "@tanstack/react-router";
import { LanguageSwitch } from "@/components/LanguageSwitch";
import { useT } from "@/i18n";
import { fr } from "@/i18n/fr/mlops";
import {
  Activity,
  ArrowLeft,
  Boxes,
  Expand,
  FlaskConical,
  Github,
  Server,
  TreeDeciduous,
  Workflow,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

const title = "Customer Churn Prediction, an end-to-end MLOps pipeline";

const overview =
  "A full MLOps system that predicts bank customer churn, from data preparation and model training to API serving, orchestration, experiment tracking, containerization, and monitoring.";

const intro =
  "This project turns a classic churn classification problem into a complete ML lifecycle.";

const headerBadges = [
  "Python",
  "scikit-learn",
  "FastAPI",
  "Prefect",
  "MLflow",
  "Docker",
  "Elasticsearch",
  "Kibana",
  "pytest",
];

const built = [
  {
    icon: TreeDeciduous,
    title: "Model",
    text: "Train and evaluate a Random Forest classifier on the Churn_Modelling dataset.",
  },
  {
    icon: Server,
    title: "Serving",
    text: "Serve predictions through a FastAPI REST API.",
  },
  {
    icon: Workflow,
    title: "Orchestration",
    text: "Orchestrate training, testing, and deployment with Prefect.",
  },
  {
    icon: FlaskConical,
    title: "Experiment tracking",
    text: "Track experiments, parameters, and artifacts with MLflow.",
  },
  {
    icon: Boxes,
    title: "Containerization",
    text: "Containerize the API with Docker.",
  },
  {
    icon: Activity,
    title: "Monitoring",
    text: "Monitor model metrics with Elasticsearch + Kibana.",
  },
];

const keyFeatures = [
  "Modular ML pipeline: preprocessing, train/test split, training, evaluation, and model serialization",
  "CLI to train or evaluate the model in one command",
  "REST endpoints for real-time prediction (POST /predict) and on-demand retraining (POST /retrain)",
  "Prefect flows for code quality checks, tests, training, evaluation, and API launch",
  "Optional MLflow experiment tracking",
  "Optional metric logging to Elasticsearch with Kibana dashboards",
  "Dockerized API for reproducible deployment",
];

const architecture = {
  title: "Architecture",
  caption:
    "From the dataset to the model pipeline, then to the FastAPI service running in a Docker container, with Prefect, MLflow and Elasticsearch → Kibana around it.",
  diagram: `Churn_Modelling.csv
        │
        ▼
model_pipeline.py  ◄──  main.py / pipeline_prefect.py
        │                         │
        │                         └──► Prefect (orchestration)
        ├── classifier.joblib
        ├── MLflow (experiments & artifacts)
        └── Elasticsearch → Kibana (monitoring)
        │
        ▼
app.py (FastAPI)  →  POST /predict  ·  POST /retrain
        │
        ▼
Docker (API container)`,
};

const preprocessing = [
  "Drop non-predictive identifiers: RowNumber, CustomerId, Surname, Geography",
  "Encode Gender with LabelEncoder (Female → 0, Male → 1)",
  "80/20 train/test split (random_state=1)",
  "Feature scaling with StandardScaler",
];

const features = [
  "CreditScore",
  "Gender",
  "Age",
  "Tenure",
  "Balance",
  "NumOfProducts",
  "HasCrCard",
  "IsActiveMember",
  "EstimatedSalary",
];

const hyperparameters = [
  "n_estimators (default: 100)",
  "max_depth (default: None)",
  "random_state (default: 42)",
];

const qualityTools = [
  ["Black", "Auto-formats Python source for a consistent style"],
  ["Flake8", "Static analysis for style issues, unused imports, and common bugs"],
  [
    "Bandit",
    "Security scanner that flags risky patterns (e.g. unsafe calls, hard-coded secrets)",
  ],
  ["pytest", "Automated unit tests for the ML pipeline"],
];

const tests: [string, string][] = [
  ["test_data_preparation", "checks that prepare_data() returns non-empty train/test sets"],
  ["test_model_training", "verifies that train_model() successfully fits a Random Forest"],
  ["test_model_prediction", "asserts that predictions match the test-set length"],
];

const endpoints = [
  ["GET /", "health / welcome"],
  [
    "POST /predict",
    "churn prediction from customer features (credit score, age, tenure, balance, products, activity, salary, etc.)",
  ],
  ["POST /retrain", "trigger model retraining with configurable hyperparameters"],
  ["/docs", "Interactive docs"],
];

const demonstrates = [
  "End-to-end MLOps thinking beyond a notebook",
  "Classical ML for binary churn classification with a Random Forest",
  "Production-minded API design for model serving and retraining",
  "Workflow orchestration and reproducible pipelines",
  "Automated quality gates (pytest, Flake8, Bandit, Black)",
  "Experiment tracking and operational monitoring",
  "Container-based deployment practices",
];

const stackLayers = [
  ["ML", "Python, pandas, scikit-learn, joblib"],
  ["API", "FastAPI, Uvicorn, Pydantic"],
  ["Orchestration", "Prefect"],
  ["Experiment Tracking", "MLflow"],
  ["Monitoring", "Elasticsearch, Kibana"],
  ["DevOps", "Docker, Docker Compose"],
  ["Quality", "pytest, Black, Flake8, Bandit"],
];

const stack = [
  "Python",
  "scikit-learn",
  "Random Forest",
  "FastAPI",
  "Prefect",
  "MLflow",
  "Docker",
  "Elasticsearch",
  "Kibana",
  "pytest",
  "Flake8",
  "Bandit",
  "MLOps",
];

const sections = [
  { id: "overview", label: "Overview" },
  { id: "what-i-built", label: "What I built" },
  { id: "architecture", label: "Architecture" },
  { id: "the-model", label: "The model" },
  { id: "code-quality", label: "Code quality & testing" },
  { id: "api", label: "API" },
  { id: "what-this-demonstrates", label: "What this demonstrates" },
  { id: "stack", label: "Stack" },
];

export const Route = createFileRoute("/mlops")({
  component: MlopsCaseStudy,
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

function TwoColumnTable({
  caption,
  head,
  rows,
}: {
  caption: string;
  head: [string, string];
  rows: string[][];
}) {
  const t = useT(fr);
  return (
    <div className="case-table-wrap">
      <table className="case-table">
        <caption>{t(caption)}</caption>
        <thead>
          <tr>
            <th scope="col">{t(head[0])}</th>
            <th scope="col">{t(head[1])}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row[0]}>
              <td>{t(row[0])}</td>
              <td>{t(row[1])}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function MlopsCaseStudy() {
  const t = useT(fr);
  const [activeSection, setActiveSection] = useState("overview");
  const [zoomed, setZoomed] = useState(false);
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

    if (zoomed && !dialog.open) dialog.showModal();
    if (!zoomed && dialog.open) dialog.close();

    if (!zoomed) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [zoomed]);

  return (
    <div className="nudge-page anesthesia-page mlops-page" ref={pageRef}>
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
        <p className="nudge-role">{t("Academic project · MLOps (ESPRIT)")}</p>
        <p className="nudge-period">{t("October – November 2026")}</p>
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
            <p className="nudge-problem">{t("Built as part of an Advanced ML Engineering & Operations curriculum (ESPRIT).")}</p>
            <p className="nudge-problem">{t("Status: educational MLOps project focused on the full lifecycle (train → serve → orchestrate → track → monitor). Not intended as a hardened production service.")}</p>
          </section>

          <section id="what-i-built" className="nudge-section nudge-reveal">
            <SectionTitle number="02">{t("What I built")}</SectionTitle>
            <p className="nudge-problem">{t(intro)}</p>
            <div className="nudge-built-grid">
              {built.map((block) => (
                <article className="nudge-built-card" key={block.title}>
                  <block.icon size={22} />
                  <h3>{t(block.title)}</h3>
                  <p>{t(block.text)}</p>
                </article>
              ))}
            </div>
            <h3 className="case-subtitle">{t("Key features")}</h3>
            <BulletList items={keyFeatures} />
          </section>

          <section id="architecture" className="nudge-section nudge-reveal">
            <SectionTitle number="03">{t("Architecture")}</SectionTitle>
            <figure className="nudge-figure case-flow">
              <div className="case-flow-frame">
                <div className="case-flow-bar">
                  <span>{t(architecture.title)}</span>
                  <button
                    type="button"
                    onClick={() => setZoomed(true)}
                    aria-label={`${t("Zoom")}: ${t(architecture.title)}`}
                  >
                    <Expand size={13} />{t("Click to zoom")}</button>
                </div>
                <pre tabIndex={0}>{t(architecture.diagram)}</pre>
              </div>
              <figcaption>{t(architecture.caption)}</figcaption>
            </figure>
          </section>

          <section id="the-model" className="nudge-section nudge-reveal">
            <SectionTitle number="04">{t("The model")}</SectionTitle>
            <p className="nudge-problem">{t("Algorithm: RandomForestClassifier (scikit-learn ensemble).")}</p>
            <p className="nudge-problem">{t("Dataset: Churn_Modelling.csv, 10,000 bank customers, 14 raw columns. The target is Exited (1 = churned, 0 = stayed).")}</p>
            <h3 className="case-subtitle">{t("Preprocessing")}</h3>
            <BulletList items={preprocessing} />
            <h3 className="case-subtitle">{t("Input features used by the model")}</h3>
            <div className="tags nudge-stack">
              {features.map((item) => (
                <span key={item}>{t(item)}</span>
              ))}
            </div>
            <h3 className="case-subtitle">{t("Configurable hyperparameters (via CLI / API /retrain)")}</h3>
            <BulletList items={hyperparameters} />
            <h3 className="case-subtitle">{t("Evaluation")}</h3>
            <p className="nudge-problem">{t("Accuracy, classification report, and confusion matrix. The trained model is serialized to classifier.joblib and can be logged as an MLflow artifact.")}</p>
          </section>

          <section id="code-quality" className="nudge-section nudge-reveal">
            <SectionTitle number="05">{t("Code quality & testing")}</SectionTitle>
            <p className="nudge-problem">{t("Quality gates are integrated into the Prefect orchestration flow so formatting, linting, security, and tests run before training and serving.")}</p>
            <TwoColumnTable
              caption="Quality tools"
              head={["Tool", "Role in this project"]}
              rows={qualityTools}
            />
            <h3 className="case-subtitle">{t("pytest coverage (test_model.py)")}</h3>
            <ul className="finorix-steps case-bullets">
              {tests.map(([name, text]) => (
                <li key={name}>
                  <strong>{t(name)}</strong> {t(text)}
                </li>
              ))}
            </ul>
            <p className="nudge-problem">{t("Together, these tools enforce a basic CI-style quality loop: format → lint → security scan → unit tests → train / deploy.")}</p>
          </section>

          <section id="api" className="nudge-section nudge-reveal">
            <SectionTitle number="06">{t("API highlights")}</SectionTitle>
            <TwoColumnTable caption="Endpoints" head={["Endpoint", "Role"]} rows={endpoints} />
          </section>

          <section id="what-this-demonstrates" className="nudge-section nudge-reveal">
            <SectionTitle number="07">{t("What this demonstrates")}</SectionTitle>
            <BulletList items={demonstrates} />
          </section>

          <section id="stack" className="nudge-section nudge-reveal">
            <SectionTitle number="08">{t("Stack")}</SectionTitle>
            <TwoColumnTable caption="Tech stack" head={["Layer", "Tools"]} rows={stackLayers} />
            <div className="tags nudge-stack case-stack-tags">
              {stack.map((item) => (
                <span key={item}>{t(item)}</span>
              ))}
            </div>
            <a
              href="https://github.com/ymen200/MLops-churn-prediction"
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
        aria-label={t(architecture.title)}
        onClose={() => setZoomed(false)}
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
          {zoomed && (
            <>
              <pre className="case-flow-zoom" tabIndex={0}>
                {t(architecture.diagram)}
              </pre>
              <p>{t(architecture.caption)}</p>
            </>
          )}
        </div>
      </dialog>
    </div>
  );
}
