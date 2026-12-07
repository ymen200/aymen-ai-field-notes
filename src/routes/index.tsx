import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  ArrowDown,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  X,
  Workflow,
  AudioLines,
  Code2,
  GraduationCap,
  Award,
  Gamepad2,
  Check,
  Terminal,
  ArrowRight,
  BookOpen,
} from "lucide-react";
import portrait from "@/assets/aymen-portrait.webp.asset.json";
import cv from "@/assets/aymen-cv.pdf.asset.json";
import social from "@/assets/aymen-social.jpg.asset.json";

const description =
  "Aymen Ouerghi, AI engineering student at ESPRIT, Tunis. Seeking a PFE internship in AI agents and NLP starting January or February 2027. Explore projects, experience, and CV.";
export const Route = createFileRoute("/")({
  component: Portfolio,
  head: () => ({
    meta: [
      { title: "Aymen Ouerghi — AI Engineer · Open to PFE 2027" },
      { name: "description", content: description },
      { property: "og:title", content: "Aymen Ouerghi — AI Agents & NLP" },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:image", content: social.url },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "Aymen Ouerghi" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Aymen Ouerghi — AI Agents & NLP" },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: social.url },
    ],
  }),
});

const NUDGE_CASE_STUDY = "/nudge" as const;

const projects = [
  {
    name: "Nudge / AI Outbound",
    category: "AGENTIC SYSTEMS",
    org: "Addvocate · Part-time",
    date: "Feb – Aug 2026",
    icon: Workflow,
    problem: "Connecting fragmented B2B data to actionable outreach.",
    work: "Built a LangGraph prospecting pipeline, packaged the Sourcer as an MCP server, and developed a FastAPI campaign orchestrator backed by Neo4j.",
    stack: ["LangGraph", "MCP", "FastAPI", "Neo4j"],
    nodes: ["Discover", "Enrich", "Orchestrate"],
    url: "https://github.com/ymen200/ai-outbound-nudge",
    result: "From discovery to agentic outreach",
    caseStudy: NUDGE_CASE_STUDY,
  },
  {
    name: "AnesthesiaGuard",
    category: "LOW-RESOURCE NLP",
    org: "ESPRIT × Ministry of Public Health",
    date: "Sep 2025 – Jan 2026 · Academic",
    icon: AudioLines,
    problem: "Making pre-anesthetic consultations work in Tunisian dialect.",
    work: "Fine-tuned Whisper for Tunisian speech (~13% WER, ~16% CER), built medication OCR, and connected clinical context to protocol retrieval with RAG.",
    stack: ["Whisper", "PyTorch", "OCR", "RAG", "FAISS"],
    nodes: ["Audio / OCR", "Context", "Protocol RAG"],
    url: "https://github.com/ymen200/AnesthesiaGuard",
    result: "~13% WER on Tunisian dialect",
    caseStudy: "/anesthesia" as const,
  },
  {
    name: "EmbedAI",
    category: "DEEP LEARNING · DEVELOPER TOOLS",
    org: "ESPRIT × ACTIA Group",
    date: "Jan – May 2025 · Academic",
    icon: Code2,
    problem: "Bringing AI-assisted C bug detection into the developer workflow.",
    work: "Trained a Bi-LSTM on the Devign dataset (80% accuracy) and delivered predictions through FastAPI and the STM32 Buddy VS Code extension.",
    stack: ["Bi-LSTM", "PyTorch", "FastAPI", "TypeScript"],
    nodes: ["C code", "Bi-LSTM", "VS Code"],
    url: "https://github.com/ymen200/EmbedAI_STM32",
    result: "80% bug-detection accuracy",
    caseStudy: "/embedai" as const,
  },
  {
    name: "Finorix",
    category: "SEMANTIC SEARCH",
    org: "BH Leasing · Internship",
    date: "Aug – Sep 2025",
    icon: Code2,
    problem: "Business teams needed leasing data stored in Oracle, but not everyone knows SQL.",
    work: "An internal web chatbot. The system finds the closest of about 41 predefined SQL reports using semantic search, runs the query on Oracle, caches the result in Redis, and shows a table with charts in a Django interface.",
    stack: ["Python", "Django", "MiniLM", "Oracle", "Redis"],
    nodes: ["Question", "Best report", "Oracle / Redis"],
    url: undefined,
    result: "The question is never turned into SQL",
    caseStudy: "/finorix" as const,
  },
  {
    name: "Churn Prediction / MLOps",
    category: "MLOPS",
    org: "ESPRIT · MLOps",
    date: "Oct – Nov 2026 · Academic",
    icon: Terminal,
    problem: "Taking a churn model beyond a notebook, across the full ML lifecycle.",
    work: "End-to-end MLOps system for bank customer churn: Random Forest on 10k customers, FastAPI serving, Prefect orchestration, MLflow tracking, Docker deployment, ELK monitoring, plus pytest / Flake8 / Bandit quality gates.",
    stack: ["scikit-learn", "FastAPI", "Prefect", "MLflow", "Docker"],
    nodes: ["Train", "Serve", "Monitor"],
    url: "https://github.com/ymen200/MLops-churn-prediction",
    result: "Train → serve → orchestrate → track → monitor",
    caseStudy: "/mlops" as const,
  },
];
const skills = [
  {
    title: "AI & agentic systems",
    icon: Workflow,
    items: ["LangGraph", "LangChain", "MCP", "LLMs", "RAG", "Ollama"],
  },
  {
    title: "Machine learning & NLP",
    icon: AudioLines,
    items: ["PyTorch", "Scikit-learn", "Whisper", "Sentence Transformers", "FAISS", "OpenCV"],
  },
  {
    title: "Engineering & data",
    icon: Code2,
    items: [
      "Python",
      "TypeScript",
      "C/C++",
      "FastAPI",
      "Django",
      "Neo4j",
      "PostgreSQL",
      "Oracle",
      "Redis",
    ],
  },
  {
    title: "MLOps & deployment",
    icon: Terminal,
    items: ["Docker", "MLflow", "Prefect", "Git", "pytest", "Playwright", "Elasticsearch / Kibana"],
  },
];
const certificates = [
  "Building AI Agents with Multimodal Models",
  "Building Transformer-Based Natural Language Processing Applications",
  "Rapid Application Development with Large Language Models (LLMs)",
  "Building LLM Applications With Prompt Engineering",
  "Evaluation and Light Customization of Large Language Models",
  "Generative AI with Diffusion Models",
  "Fundamentals of Deep Learning",
];
const nav = ["Projects", "Experience", "Play", "Skills", "Contact"];
function External({
  href,
  children,
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
    </a>
  );
}
function SectionHeading({
  number,
  title,
  subtitle,
}: {
  number: string;
  title: string;
  subtitle: string;
}) {
  return (
    <div className="section-heading">
      <div>
        <span className="eyebrow">
          <span className="section-number">{number}</span> / {subtitle}
        </span>
        <h2>{title}</h2>
      </div>
    </div>
  );
}
function Portfolio() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    setReady(true);
  }, []);
  return (
    <div className="portfolio">
      <header className="site-header">
        <div className="header-inner">
          <a className="wordmark" href="#home" aria-label="Aymen Ouerghi home">
            aymen<span>.</span>
            <span className="wordmark-suffix"> / portfolio</span>
          </a>
          <nav aria-label="Main navigation" className="desktop-nav">
            {nav.map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`}>
                {item}
              </a>
            ))}
          </nav>
          <a className="header-contact" href="mailto:aymen.ouerghi@esprit.tn">
            Let’s talk <ArrowUpRight size={15} />
          </a>
          <button
            className="menu-toggle"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
        {menuOpen && (
          <nav className="mobile-nav" aria-label="Mobile navigation">
            {nav.map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setMenuOpen(false)}>
                {item}
                <ArrowUpRight size={16} />
              </a>
            ))}
          </nav>
        )}
      </header>
      <main data-testid={ready ? "portfolio-ready" : "portfolio-loading"}>
        <section id="home" className="hero container">
          <div className="hero-copy">
            <div className="availability">
              <span className="status-dot" /> OPEN TO PFE INTERNSHIP{" "}
              <span className="badge-divider">/</span> JAN – FEB 2027
            </div>
            <p className="hero-intro">Hello, I’m Aymen.</p>
            <h1>
              Aymen
              <br />
              <span>Ouerghi</span>
              <span className="name-dot">.</span>
            </h1>
            <p className="hero-role">
              AI Engineer <span>·</span> Agentic Systems
              <br className="role-break" /> <span>·</span> Low-resource NLP
            </p>
            <p className="hero-description">
              Seeking a PFE internship in AI agents / NLP
              <br className="desktop-break" /> starting January or February 2027.
            </p>
            <p className="hero-education">
              <MapPin size={14} /> Tunis, Tunisia <span>·</span> ESPRIT <span>·</span> Graduating
              2027
            </p>
            <div className="hero-actions">
              <a href={cv.url} download="Aymen_Ouerghi_CV.pdf" className="button button-primary">
                <Download size={17} />
                Download CV
              </a>
              <External href="https://github.com/ymen200" className="button button-secondary">
                <Github size={17} />
                GitHub
                <ArrowUpRight size={13} />
              </External>
              <External
                href="https://linkedin.com/in/aymen-ouerghi-980bba246"
                className="icon-button"
              >
                <Linkedin size={19} />
                <span className="sr-only">LinkedIn</span>
              </External>
              <a href="mailto:aymen.ouerghi@esprit.tn" className="icon-button" aria-label="Email">
                <Mail size={19} />
              </a>
            </div>
          </div>
          <div className="portrait-area">
            <div className="portrait-grid" />
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <span className="portrait-coordinate coord-top">&lt; engineer /&gt;</span>
            <div className="portrait-frame">
              <img
                src={portrait.url}
                width={666}
                height={612}
                fetchPriority="high"
                alt="Aymen Ouerghi at ESPRIT"
              />
            </div>
            <span className="floating-label label-agents">
              <Workflow size={14} /> Agentic AI
            </span>
            <span className="floating-label label-nlp">
              <AudioLines size={14} /> Low-resource NLP
            </span>
            <div className="portrait-caption">
              <span className="status-dot" /> Building with purpose.
            </div>
          </div>
          <a className="scroll-hint" href="#projects">
            <ArrowDown size={14} />
            EXPLORE MY WORK
          </a>
          <span className="hero-side-note">DATA → MODELS → AGENTS → DEPLOY</span>
        </section>
        <div className="highlights container" aria-label="Project and learning highlights">
          <div>
            <strong>
              ~13<span>%</span>
            </strong>
            <p>WER on Tunisian Whisper</p>
          </div>
          <div>
            <strong>
              80<span>%</span>
            </strong>
            <p>C bug-detection accuracy</p>
          </div>
          <div>
            <strong>~41</strong>
            <p>Oracle reports, natural language</p>
          </div>
          <div>
            <strong>7</strong>
            <p>NVIDIA DLI certifications</p>
          </div>
        </div>
        <section id="projects" className="section container">
          <div className="heading-row">
            <SectionHeading
              number="01"
              title="Selected work"
              subtitle="PROBLEMS → WORKING SYSTEMS"
            />
            <External href="https://github.com/ymen200?tab=repositories" className="text-link">
              All repositories
              <ArrowUpRight size={15} />
            </External>
          </div>
          <div className="project-grid">
            {projects.map((project, i) => (
              <article className="project-card" key={project.name}>
                <div className={`project-visual visual-${i}`} aria-hidden="true">
                  <div className="visual-topline">
                    <project.icon size={21} />
                    <span>0{i + 1} / SYSTEM OVERVIEW</span>
                  </div>
                  <div className="pipeline">
                    {project.nodes.map((node, j) => (
                      <div className="pipeline-unit" key={node}>
                        <span className="pipeline-node">{node}</span>
                        {j < 2 && <ArrowRight size={13} />}
                      </div>
                    ))}
                  </div>
                  <div className="visual-bottom">
                    <span className="status-dot" />
                    {project.result}
                  </div>
                </div>
                <div className="project-body">
                  <span className="eyebrow project-category">{project.category}</span>
                  <h3>{project.name}</h3>
                  <p className="project-org">{project.org}</p>
                  <p className="project-date">{project.date}</p>
                  <div className="project-problem">
                    <span className="small-label">THE PROBLEM</span>
                    <p>{project.problem}</p>
                  </div>
                  <div className="project-work">
                    <span className="small-label">WHAT I BUILT</span>
                    <p>{project.work}</p>
                  </div>
                  <div className="tags">
                    {project.stack.map((s) => (
                      <span key={s}>{s}</span>
                    ))}
                  </div>
                  {project.url && <External href={project.url} className="project-link">
                    <Github size={15} />
                    View on GitHub
                    <ArrowUpRight size={16} />
                  </External>}
                  {project.caseStudy && (
                    <Link to={project.caseStudy} className="project-link project-case-study">
                      <BookOpen size={15} />
                      {project.caseStudy === NUDGE_CASE_STUDY ? "Read the case study" : "View the case study →"}
                      {project.caseStudy === NUDGE_CASE_STUDY && <ArrowRight size={16} />}
                    </Link>
                  )}
                </div>
              </article>
            ))}
          </div>
          <Link to={NUDGE_CASE_STUDY} className="case-study-band">
            <div className="case-study-copy">
              <span className="eyebrow">
                <BookOpen size={15} /> CASE STUDY
              </span>
              <h3>Inside Nudge: how the Sourcer finds and qualifies B2B leads</h3>
              <p>
                The problem, my scope, what I built, the detailed flow and the technical decisions
                behind the Sourcer and the Global Orchestrator.
              </p>
              <span className="case-study-meta">AI Developer · Feb – Aug 2026 · Addvocate</span>
            </div>
            <span className="case-study-cta">
              Read the case study <ArrowRight size={16} />
            </span>
          </Link>
        </section>
        <section id="experience" className="section container experience-section">
          <SectionHeading number="02" title="Built in the real world" subtitle="EXPERIENCE" />
          <div className="experience-list">
            <article className="experience-row">
              <div className="experience-date">
                Feb – Aug 2026<span>Part-time</span>
              </div>
              <div className="experience-content">
                <div className="experience-title">
                  <h3>AI Developer</h3>
                  <span className="company">Addvocate</span>
                </div>
                <p>
                  Built the Nudge agentic B2B outbound platform: lead discovery and enrichment, an
                  MCP Sourcer server, and a FastAPI orchestrator to coordinate campaigns and
                  multi-agent handoffs.
                </p>
                <div className="experience-tech">LangGraph · MCP · Neo4j · FastAPI · Docker</div>
              </div>
              <Workflow className="experience-icon" size={22} />
            </article>
            <article className="experience-row">
              <div className="experience-date">
                Aug – Sep 2025<span>Internship</span>
              </div>
              <div className="experience-content">
                <div className="experience-title">
                  <h3>AI & Web Intern</h3>
                  <span className="company">BH Leasing</span>
                </div>
                <p>
                  Developed Finorix, a chatbot that lets business teams query ~41 Oracle reports in
                  natural language. Added semantic retrieval, Redis caching, and secure LDAP /
                  Active Directory authentication.
                </p>
                <div className="experience-tech">Python · Django · MiniLM · Oracle · Redis</div>
                <Link to="/finorix" className="project-link project-case-study">View the case study →</Link>
              </div>
              <Code2 className="experience-icon" size={22} />
            </article>
          </div>
        </section>
        <section id="play" className="section container">
          <div className="play-card">
            <div className="play-copy">
              <span className="eyebrow">
                <Gamepad2 size={15} /> A LITTLE LESS SERIOUS. JUST AS CURIOUS.
              </span>
              <h2>
                What if you designed
                <br />
                the reward?
              </h2>
              <p>
                Meet <strong>Reward Designer</strong>. Set a robot’s rewards and watch it learn with
                Q-learning. A hands-on experiment in reinforcement learning, right in your browser.
              </p>
              <External
                href="https://ymen200.github.io/reward-designer/"
                className="button button-secondary"
              >
                Play Reward Designer
                <ArrowUpRight size={17} />
              </External>
              <span className="play-note">Tabular Q-learning · TypeScript · No installation</span>
            </div>
            <div className="game-art" aria-hidden="true">
              <div className="game-top">
                <span>
                  <span className="status-dot" /> REWARD DESIGNER
                </span>
                <span>Q(s, a)</span>
              </div>
              <div className="game-grid">
                {Array.from({ length: 35 }, (_, i) => (
                  <div
                    key={i}
                    className={
                      i === 23
                        ? "game-cell robot-cell"
                        : [4, 11, 18, 19, 20, 21, 22].includes(i)
                          ? "game-cell path-cell"
                          : [8, 9, 15, 26].includes(i)
                            ? "game-cell wall-cell"
                            : "game-cell"
                    }
                  >
                    {i === 23 ? (
                      <Gamepad2 size={27} />
                    ) : i === 4 ? (
                      <span className="goal">★</span>
                    ) : [11, 18, 19, 20, 21, 22].includes(i) ? (
                      <span className="path-dot" />
                    ) : null}
                  </div>
                ))}
              </div>
              <div className="game-bottom">
                EXPLORE<span>→</span>LEARN<span>→</span>ADAPT
              </div>
            </div>
          </div>
        </section>
        <section id="skills" className="section container">
          <SectionHeading number="03" title="My engineering toolkit" subtitle="SKILLS & LEARNING" />
          <div className="skills-grid">
            {skills.map((group) => (
              <div className="skill-group" key={group.title}>
                <group.icon size={20} />
                <h3>{group.title}</h3>
                <div className="tags">
                  {group.items.map((s) => (
                    <span key={s}>{s}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="education-grid">
            <div className="education-card">
              <GraduationCap size={23} />
              <div>
                <span className="eyebrow">EDUCATION</span>
                <h3>AI Engineering · ESPRIT</h3>
                <p>2024 – 2027 · Tunis, Tunisia</p>
                <p className="education-extra">Integrated CS preparatory cycle · 2022 – 2024</p>
              </div>
            </div>
            <details className="certificates">
              <summary>
                <Award size={23} />
                <div>
                  <span className="eyebrow">CONTINUOUS LEARNING</span>
                  <h3>7 NVIDIA DLI certifications</h3>
                  <p>Agents, transformers, LLMs & diffusion models</p>
                </div>
                <span className="details-plus">+</span>
              </summary>
              <ul>
                {certificates.map((c) => (
                  <li key={c}>
                    <Check size={14} />
                    {c}
                  </li>
                ))}
              </ul>
            </details>
          </div>
          <div className="languages">
            <span className="eyebrow">LANGUAGES</span>
            {[
              ["Arabic", "Native"],
              ["English", "B2"],
              ["French", "B2"],
              ["German", "B1"],
            ].map(([language, level]) => (
              <div key={language}>
                {language}
                <span>{level}</span>
              </div>
            ))}
          </div>
        </section>
        <section id="contact" className="contact-section container">
          <span className="eyebrow">
            <span className="status-dot" /> YOUR NEXT AI ENGINEERING INTERN?
          </span>
          <h2>
            Let’s build something
            <br />
            <span>that makes a difference.</span>
          </h2>
          <p>
            I’m looking for a PFE internship in <strong>AI agents / NLP</strong>
            <br />
            starting <strong>January or February 2027.</strong> Let’s talk.
          </p>
          <a className="contact-email" href="mailto:aymen.ouerghi@esprit.tn">
            aymen.ouerghi@esprit.tn
            <ArrowUpRight size={25} />
          </a>
          <div className="contact-socials">
            <External href="https://github.com/ymen200">
              <Github size={17} />
              GitHub
              <ArrowUpRight size={13} />
            </External>
            <External href="https://linkedin.com/in/aymen-ouerghi-980bba246">
              <Linkedin size={17} />
              LinkedIn
              <ArrowUpRight size={13} />
            </External>
            <a href={cv.url} download="Aymen_Ouerghi_CV.pdf">
              <Download size={17} />
              Download CV
            </a>
          </div>
        </section>
      </main>
      <footer className="container site-footer">
        <span>© 2026 Aymen Ouerghi</span>
        <span className="footer-message">Thoughtfully engineered. Always learning.</span>
        <a href="#home">
          Back to top
          <ArrowUpRight size={14} />
        </a>
      </footer>
    </div>
  );
}
