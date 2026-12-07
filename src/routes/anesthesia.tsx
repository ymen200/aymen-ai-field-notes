import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, AudioLines, BookOpen, Camera, Expand, Github, Server, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const title = "AnesthesiaGuard, AI for pre-anesthesia consultations";

const problem =
  "Before an operation, the pre-anesthesia consultation has friction: consultations are spoken and hard to trace, notes are poorly structured, and each patient's medications must be reviewed to know which ones to stop or keep. To avoid building a solution disconnected from reality, we did a field immersion at the Military Hospital of Tunis to map the patient journey and find the friction points.";

const headerBadges = [
  "PyTorch",
  "Whisper",
  "EasyOCR",
  "OpenCV",
  "FAISS",
  "Sentence Transformers",
  "FastAPI",
  "React",
  "WebRTC",
];

const built = [
  {
    icon: AudioLines,
    title: "Tunisian speech recognition (TnASR)",
    text: "Fine-tuned Whisper-small on the TunSwitchTO Tunisian dialect corpus. Prepared and cleaned the data, trained and evaluated the model (WER about 13%, CER about 16% on the test set), fixed repetition loops, and added explainability analyses.",
  },
  {
    icon: Server,
    title: "Audio backend and interfaces",
    text: "A FastAPI backend that converts audio with FFmpeg, transcribes it, and summarizes the consultation with an LLM. Three interfaces: file upload, microphone recording, and live call.",
  },
  {
    icon: Camera,
    title: "Medication OCR",
    text: "A pipeline that recognizes a medication from a photo of its box and returns its name and category.",
  },
  {
    icon: BookOpen,
    title: "Protocol RAG",
    text: "A retrieval system that finds the pre-operative instruction for a medication (stop or keep) in a protocol database, and generates a clear answer from the retrieved document.",
  },
];

type Flow = { id: string; title: string; caption?: string; diagram: string };

const speechFlow: Flow = {
  id: "speech",
  title: "Speech pipeline",
  caption:
    "Audio is normalized to 16 kHz mono WAV, transcribed in Tunisian dialect, then summarized by an LLM.",
  diagram: `Audio (file upload, microphone recording, or live call)
        │
        ▼
FFmpeg → WAV mono 16 kHz
        │
        ▼
ASR → transcription in Tunisian dialect
        │
        ▼
Llama 3.1 → summary of the consultation`,
};

const ocrRagFlow: Flow = {
  id: "ocr-rag",
  title: "OCR → RAG chain",
  caption:
    "The OCR identifies the medication; the RAG retrieves its protocol. The LLM rewrites the retrieved document and does not invent the protocol.",
  diagram: `Photo
  → /ocr/scan → drugName: "BISOPROLOL", subCategory: "Beta-bloquants"
  → the front-end builds the question:
     "Quelle est la consigne pour le médicament Beta-bloquants (BISOPROLOL) avant l'opération ?"
  → /rag/protocol → fuzzy match → protocol D-2 / D-1 / D0
  → Mistral → "KEEP the treatment…" → green card`,
};

const tnasrFlow: Flow = {
  id: "tnasr",
  title: "TnASR pipeline (Tunisian Whisper)",
  diagram: `TunSwitchTO dataset (~2240 wav + CSV)
        │
        ▼
[1] Data understanding
    • Install librosa, pandas, 7zip → unzip TunSwitchTO.zip
    • Explore the CSV files: ID, wav, wrd (transcription), duration
    • Problem: CSV paths (11_15:19_...) ≠ real files (11_15_19_...)
        │
        ▼
[2] Cleaning (Pandas)
    • Replace ":" with "_"
    • Remove the "audio_files/" prefix → wav_normalized column
    • Clean CSV files: train 2128 / dev 67 / test 344
    • Check that every audio file exists
        │
        ▼
[3] Data exploration (NumPy)
    • Duration histograms, transcription length (~8 words)
    • Listening to examples, duration ↔ number of tokens correlation
        │
        ▼
[4] Dataset preparation
    • Dataset.from_pandas(...) → Hugging Face Dataset
    • torchaudio: loading + resampling to 16 kHz
    • Audio → log-Mel spectrogram (input_features, tensor)
    • Text → tokens (labels)
    • CustomDataCollator (padding)
        │
        ▼
[5] Fine-tuning (PyTorch)
    • openai/whisper-small, language="ar", task="transcribe"
    • ~10 epochs, batch 8, lr 1e-4, fp16, GPU
    • Saved as: whisper_finetuned_ar/
        │
        ▼
[6] Evaluation on the test set
    • WER ≈ 13.08 %   •   CER ≈ 15.65 %
        │
        ▼
[7] Tests + anti-repetition
    • Problem: Whisper sometimes loops on a word
    • Solution: limit max_new_tokens ≈ duration × ~6.4 × margin
        │
        ▼
[8] XAI (explainability)
    • Per-token confidence
    • Occlusion of audio segments: which parts matter?
        │
        ▼
[9] LLM summary
    • Transcription → Llama 3.1 (TokenFactory) → summary in Tunisian dialect`,
};

const ocrFlow: Flow = {
  id: "ocr",
  title: "OCR pipeline (/ocr/scan)",
  diagram: `Photo of the medication box
        │
        ▼
[1] Reception: file.read() → bytes
        │
        ▼
[2] NumPy + OpenCV
    • np.frombuffer(bytes, np.uint8)
    • cv2.imdecode(..., cv2.IMREAD_COLOR) → BGR image
    (OpenCV only decodes: no blur / contrast / crop)
        │
        ▼
[3] EasyOCR (FR + EN, GPU if CUDA is available)
    • reader.readtext(img) → detected text
    • Everything in uppercase → full_ocr
        │
        ▼
[4] Word filtering
    • Regex: words of 3 to 15 uppercase letters (FLUDEX, BISOPROLOL…)
        │
        ▼
[5] Matching against the CSV (Pandas): voting system
    • Exact (OCR word = normalized drug_name) → +100
    • Fuzzy (rapidfuzz, score ≥ 80)           → +15 × score/100
      (e.g. FLUDEXLP → FLUDEX)
    • The medication with the most votes wins
        │
        ▼
[6] Sub-category (Pandas)
    • df_drugs[df_drugs['drug_name'] == winner] → sub_category
        │
        ▼
[7] JSON response
    { "drugName": "FLUDEX", "subCategory": "Diurétiques", "confidence": 0.87 }`,
};

const ragIndexFlow: Flow = {
  id: "rag-index",
  title: "RAG pipeline (/rag/protocol): A. At startup (indexing)",
  diagram: `data_anesthesie.json
        │
        ▼
Each entry → text
 "PROTOCOL FOR: BETA-BLOCKERS. ... D-2: KEEP. D-1: KEEP. D0: KEEP..."
        │
        ▼
SentenceTransformer (paraphrase-multilingual-MiniLM-L12-v2, PyTorch)
 → embeddings (vectors)
        │
        ▼
FAISS IndexFlatL2 (in-memory index)
        │
        ▼
Reranker ready: BAAI/bge-reranker-base (CrossEncoder)`,
};

const ragQueryFlow: Flow = {
  id: "rag-query",
  title: "RAG pipeline (/rag/protocol): B. For each question",
  diagram: `Question (from the OCR via the front-end, or free text via the chatbot)
        │
        ▼
Choice of the retrieval strategy:

 A. ASA / score / diabetes / obesity question
    → all the ASA definitions are forced into the context

 B. Medication name detected (priority)
    → fuzzy match of the name vs "PROTOCOL FOR: ..."
    → score > 85 → exact document (no embedding)

 C. Otherwise: classic RAG
    1. Embedding of the question (SentenceTransformer)
    2. FAISS top 5 (L2 similarity)
    3. CrossEncoder rerank → best document
        │
        ▼
The selected document = the only context sent to the LLM
        │
        ▼
Mistral 7B (local GGUF, ctransformers)
 • Strict prompt: answer in French, say clearly STOP or KEEP
        │
        ▼
Post-processing
 • "STOP" in the answer → riskLevel: High
 • Otherwise → riskLevel: Low`,
};

const flows = [speechFlow, ocrRagFlow, tnasrFlow, ocrFlow, ragIndexFlow, ragQueryFlow];

const speechSteps: [string, string][] = [
  [
    "Data understanding and preparation.",
    "Loaded the audio corpus and its CSV files (audio file, transcription, duration). Found a problem: the audio paths written in the CSV files did not match the real file names.",
  ],
  [
    "Cleaning.",
    "Normalized the paths, produced cleaned train, dev and test files, and checked that every audio file exists.",
  ],
  [
    "Exploration.",
    "Looked at the distribution of audio durations, the length of transcriptions (about 8 words on average), and listened to examples.",
  ],
  [
    "Fine-tuning.",
    "Whisper-small with the language forced to Arabic. Audio is converted to a log-Mel spectrogram (the model input) and text to tokens (the labels). A custom data collator handles padding. Training ran for about 10 epochs with batch size 8, learning rate 1e-4 and mixed precision (fp16). The fine-tuned model was saved.",
  ],
  [
    "Evaluation.",
    "On the test set: WER about 13% (about 13 wrong words out of 100) and CER about 16% (about 16 wrong characters out of 100), which is reasonable for spoken dialect.",
  ],
  [
    "Fixing repetitions.",
    "Whisper sometimes repeated a word in a loop. The number of generated tokens is now limited and computed from the audio duration, because this dataset contains roughly 5 to 8 tokens per second.",
  ],
  [
    "Explainability (XAI).",
    "Per-token confidence shows whether the model is sure of each word. Segment occlusion masks parts of the audio to see which parts really influence the prediction.",
  ],
  ["Summary.", "After transcription, a Llama model summarizes the consultation in Tunisian dialect."],
];

const ocrSteps: [string, string][] = [
  [
    "Image decoding.",
    "The uploaded photo is decoded with OpenCV into an image the OCR can read. OpenCV only decodes the image here; it does not apply blur, contrast or cropping.",
  ],
  [
    "Text extraction.",
    "EasyOCR (French and English models) detects and reads the text on the box, converted to uppercase.",
  ],
  ["Word filtering.", "Only plausible words are kept: uppercase words of 3 to 15 letters."],
  [
    "Matching with a voting system.",
    'Each word is compared with a medication list (name and category). An exact match gives 100 points. A fuzzy match (rapidfuzz) with a similarity of at least 80 gives points proportional to the score. For example, a misread "FLUDEXLP" still matches "FLUDEX". The medication with the most points wins.',
  ],
  ["Result.", "The system returns the medication name, its category and a confidence value."],
];

const ragIndexSteps = [
  "Each protocol entry of the JSON database is converted into a text that describes the instruction for each day before and on the day of the operation.",
  "The texts are encoded into vectors with a multilingual Sentence Transformers model (paraphrase-multilingual-MiniLM-L12-v2).",
  "The vectors are stored in an in-memory FAISS index (IndexFlatL2). There is no external vector database.",
  "A reranker (BAAI/bge-reranker-base) is loaded.",
];

const ragQuerySteps: [string, string][] = [
  [
    "Medication name detected (priority).",
    "The name in the question is fuzzy-matched against the protocol titles. If the score is above 85, the exact document is used, with no embedding needed.",
  ],
  [
    "Otherwise, classic RAG.",
    "The question is embedded, FAISS returns the top 5 candidates, a cross-encoder reranker picks the best one, and that single document is the only context sent to the LLM.",
  ],
];

const usageRows = [
  ["Scanning a box", "Yes", "Yes (question generated from the OCR)"],
  ["Assistant chat", "No", "Yes (free question)"],
  ["ASA score", "No (form)", "JSON context + LLM"],
];

const whoDoesWhat = [
  ["Image to text", "EasyOCR", "Reads the text on the box"],
  ["Text to vector", "Sentence Transformers (PyTorch)", "Creates the embeddings"],
  ["Store and search vectors", "FAISS", "Finds the closest protocols"],
  ["Rerank candidates", "Cross-encoder (PyTorch)", "Keeps the best document"],
  ["Write the answer", "Mistral 7B", "Rewrites the retrieved protocol clearly"],
];

const decisions = [
  {
    problem: "generic speech models are weak on Tunisian dialect.",
    choice: "fine-tune Whisper-small on the TunSwitchTO corpus, with the language forced to Arabic.",
    why: "adapts the model to the target dialect; measured with WER and CER on a held-out test set.",
  },
  {
    problem: "the dataset's audio paths in the CSV files did not match the real file names.",
    choice:
      "normalize the paths, build cleaned train, dev and test files, and check that every audio file exists.",
    why: "avoids silent training errors caused by missing audio.",
  },
  {
    problem: "Whisper sometimes repeated a word in a loop.",
    choice: "limit the generated tokens, computed from the audio duration.",
    why: "stops runaway repetition while keeping normal transcriptions intact.",
  },
  {
    problem: "understanding why the ASR makes mistakes.",
    choice: "explainability analyses with per-token confidence and audio segment occlusion.",
    why: "shows which parts of the audio really influence a prediction.",
  },
  {
    problem: "audio comes in many formats.",
    choice: "convert everything to WAV mono 16 kHz with FFmpeg before transcription.",
    why: "16 kHz is the standard input for most speech models.",
  },
  {
    problem: "live consultation without sending audio through a server.",
    choice:
      "peer-to-peer WebRTC audio, with Supabase Realtime used only for signaling; the call is recorded locally and transcribed after it ends.",
    why: "the audio never goes through the signaling service. Transcription is not real time in this version.",
  },
  {
    problem: "OCR often misreads text on medication boxes.",
    choice:
      "keep only plausible words, then match them against a medication list with exact and fuzzy matching and a voting score.",
    why: "recovers near-misses such as a misread suffix, and picks the medication with the most votes.",
  },
  {
    problem: "knowing the medication does not tell you what to do before surgery.",
    choice:
      "keep OCR and RAG as two separate steps; the OCR identifies, and the RAG retrieves the protocol from a document base.",
    why: "the LLM answers from a real retrieved document, which reduces hallucination risk in a medical context.",
  },
  {
    problem: "one retrieval method does not fit every question.",
    choice:
      "fuzzy match to the exact protocol when a medication name is detected; otherwise FAISS top-5 search followed by a cross-encoder reranker, and only the best document goes to the LLM.",
    why: "exact match when the name is known, semantic search otherwise, and a small, precise context for the LLM.",
  },
  {
    problem: "how to store the protocol vectors.",
    choice: "an in-memory FAISS index built at startup, with no external vector database.",
    why: "the protocol base is small, so this avoids extra infrastructure to deploy and maintain.",
  },
  {
    problem: "the answer must be unambiguous.",
    choice:
      "a strict prompt that forces a clear STOP or KEEP, with the answer flagged high or low risk.",
    why: "gives the user a clear instruction instead of free-form text.",
  },
];

const limits = [
  "OCR quality depends on the quality of the photo.",
  "RAG answers depend on the coverage of the protocol database.",
  "Dialect speech recognition can still be improved.",
  "This is an academic prototype, not a certified medical device; any output needs medical validation.",
];

const nextSteps = [
  "Integrate the fine-tuned Whisper model into the application backend",
  "Enrich the protocol database",
  "Improve the OCR matching",
  "Monitor error rates in real conditions",
];

const stack = [
  "Python",
  "PyTorch",
  "Torchaudio",
  "Whisper (Hugging Face)",
  "Pandas",
  "NumPy",
  "OpenCV",
  "EasyOCR",
  "rapidfuzz",
  "Sentence Transformers",
  "FAISS",
  "cross-encoder reranker",
  "Mistral 7B (served locally)",
  "Llama 3.1",
  "FastAPI",
  "FFmpeg",
  "React",
  "TypeScript",
  "Vite",
  "WebRTC",
  "Supabase Realtime",
];

const sections = [
  { id: "the-problem", label: "The problem" },
  { id: "what-i-built", label: "What I built" },
  { id: "how-it-works", label: "How it works" },
  { id: "speech-recognition", label: "Speech recognition" },
  { id: "medication-ocr", label: "Medication OCR" },
  { id: "protocol-rag", label: "Protocol RAG" },
  { id: "audio-backend", label: "Audio backend" },
  { id: "technical-decisions", label: "Technical decisions" },
  { id: "known-limits", label: "Known limits" },
  { id: "stack", label: "Stack" },
];

export const Route = createFileRoute("/anesthesia")({
  component: AnesthesiaCaseStudy,
  head: () => ({
    meta: [
      { title: `${title} — Aymen Ouerghi` },
      { name: "description", content: problem },
      { property: "og:title", content: title },
      { property: "og:description", content: problem },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: problem },
    ],
  }),
});

function SectionTitle({ number, children }: { number: string; children: string }) {
  return (
    <div className="nudge-section-title">
      <span>{number}</span>
      <h2>{children}</h2>
    </div>
  );
}

function FlowFigure({ flow, onZoom }: { flow: Flow; onZoom: (id: string) => void }) {
  return (
    <figure className="nudge-figure case-flow">
      <div className="case-flow-frame">
        <div className="case-flow-bar">
          <span>{flow.title}</span>
          <button type="button" onClick={() => onZoom(flow.id)} aria-label={`Zoom: ${flow.title}`}>
            <Expand size={13} />
            Click to zoom
          </button>
        </div>
        <pre tabIndex={0}>{flow.diagram}</pre>
      </div>
      {flow.caption && <figcaption>{flow.caption}</figcaption>}
    </figure>
  );
}

function LabeledSteps({ steps }: { steps: [string, string][] }) {
  return (
    <ol className="finorix-steps">
      {steps.map(([label, text]) => (
        <li key={label}>
          <strong>{label}</strong> {text}
        </li>
      ))}
    </ol>
  );
}

function AnesthesiaCaseStudy() {
  const [activeSection, setActiveSection] = useState("the-problem");
  const [activeFlowId, setActiveFlowId] = useState<string | null>(null);
  const pageRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const activeFlow = flows.find((flow) => flow.id === activeFlowId);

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

    if (activeFlowId && !dialog.open) dialog.showModal();
    if (!activeFlowId && dialog.open) dialog.close();

    if (!activeFlowId) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [activeFlowId]);

  return (
    <div className="nudge-page anesthesia-page" ref={pageRef}>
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
        <h1>{title}</h1>
        <p className="nudge-role">
          Academic project, partnership between ESPRIT and the Ministry of Public Health, Tunisia
        </p>
        <p className="nudge-period">September 2025 – January 2026</p>
        <div className="tags" aria-label="Project stack">
          {headerBadges.map((item) => (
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
            <p className="nudge-problem">{problem}</p>
          </section>

          <section id="what-i-built" className="nudge-section nudge-reveal">
            <SectionTitle number="02">What I built</SectionTitle>
            <div className="nudge-built-grid">
              {built.map((block) => (
                <article className="nudge-built-card" key={block.title}>
                  <block.icon size={22} />
                  <h3>{block.title}</h3>
                  <p>{block.text}</p>
                </article>
              ))}
            </div>
          </section>

          <section id="how-it-works" className="nudge-section nudge-reveal">
            <SectionTitle number="03">How it works</SectionTitle>
            <FlowFigure flow={speechFlow} onZoom={setActiveFlowId} />
            <FlowFigure flow={ocrRagFlow} onZoom={setActiveFlowId} />
          </section>

          <section id="speech-recognition" className="nudge-section nudge-reveal">
            <SectionTitle number="04">Tunisian speech recognition in detail</SectionTitle>
            <p className="nudge-problem">
              The model was developed in a notebook on Google Colab. Its goal: adapt
              openai/whisper-small to the TunSwitchTO corpus so it transcribes Tunisian audio
              better.
            </p>
            <h3 className="case-subtitle">Steps</h3>
            <LabeledSteps steps={speechSteps} />
            <p className="nudge-problem">
              Libraries and their role: Pandas loads and cleans the CSV data and converts it to a
              Hugging Face dataset; NumPy handles statistics and the audio segmentation used for
              occlusion; Torchaudio loads the audio and resamples it to 16 kHz; PyTorch runs the
              model, the GPU, the training and the inference.
            </p>
            <FlowFigure flow={tnasrFlow} onZoom={setActiveFlowId} />
            <a
              href="https://github.com/ymen200/tunisian-asr"
              target="_blank"
              rel="noreferrer"
              className="button button-secondary case-repo-link"
            >
              <Github size={16} />
              View the TnASR notebook on GitHub
            </a>
          </section>

          <section id="medication-ocr" className="nudge-section nudge-reveal">
            <SectionTitle number="05">Medication OCR in detail</SectionTitle>
            <p className="nudge-problem">
              The OCR answers one question: which medication is on the box? It does not read the
              medical protocol.
            </p>
            <h3 className="case-subtitle">Steps</h3>
            <LabeledSteps steps={ocrSteps} />
            <p className="nudge-problem">
              Pandas looks up the category in the medication list, NumPy turns the image bytes into
              an array, and the OCR runs on the GPU when one is available.
            </p>
            <FlowFigure flow={ocrFlow} onZoom={setActiveFlowId} />
          </section>

          <section id="protocol-rag" className="nudge-section nudge-reveal">
            <SectionTitle number="06">Protocol RAG in detail</SectionTitle>
            <p className="nudge-problem">
              The RAG answers a different question: what should be done with this medication before
              the operation? The answer is not on the photo, so it comes from a protocol database.
              Without retrieval, the LLM would have to recall or invent the protocol, which is a
              hallucination risk. With retrieval, it answers from a real document.
            </p>
            <h3 className="case-subtitle">Startup (indexing)</h3>
            <ol className="finorix-steps">
              {ragIndexSteps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
            <FlowFigure flow={ragIndexFlow} onZoom={setActiveFlowId} />
            <h3 className="case-subtitle">For each question, two retrieval strategies</h3>
            <LabeledSteps steps={ragQuerySteps} />
            <p className="nudge-problem">
              Generation: Mistral 7B, served locally, receives a strict prompt: answer in French and
              say clearly STOP or KEEP. If the answer says STOP, it is flagged as high risk;
              otherwise low risk.
            </p>
            <FlowFigure flow={ragQueryFlow} onZoom={setActiveFlowId} />
            <p className="nudge-problem">
              How OCR and RAG connect: after the OCR returns a name and a category, the front-end
              builds the RAG question automatically ("What is the instruction for this medication
              before the operation?"). The user types nothing. A separate chatbot calls the RAG
              directly with a free-text question, without any photo.
            </p>

            <h3 className="case-subtitle">OCR ↔ RAG relationship</h3>
            <div className="nudge-built-grid case-relation-grid">
              <article className="nudge-built-card">
                <span className="nudge-decision-label">Case 1 · linked to the OCR (scanner)</span>
                <p>In MedicationScanner, OCR and RAG are chained:</p>
                <ol>
                  <li>OCR → BISOPROLOL / Beta-bloquants</li>
                  <li>the front-end builds the RAG question with this result</li>
                  <li>the RAG answers this question</li>
                </ol>
                <p>So here: the OCR prepares the question, the RAG answers.</p>
              </article>
              <article className="nudge-built-card">
                <span className="nudge-decision-label">
                  Case 2 · without OCR (chatbot / free questions)
                </span>
                <p>The chatbot calls /rag/protocol directly with what the user types:</p>
                <p lang="fr">« Est-ce que j’arrête les diurétiques le matin ? »</p>
                <p>No photo, no OCR. Same RAG endpoint, independent question.</p>
              </article>
            </div>
            <div className="case-table-wrap">
              <table className="case-table">
                <caption>Summary table</caption>
                <thead>
                  <tr>
                    <th scope="col">Usage</th>
                    <th scope="col">OCR?</th>
                    <th scope="col">RAG?</th>
                  </tr>
                </thead>
                <tbody>
                  {usageRows.map((row) => (
                    <tr key={row[0]}>
                      {row.map((cell) => (
                        <td key={cell}>{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="nudge-problem">
              So: the RAG does not need the OCR, but in the scanner, the RAG questions do come from
              the OCR result.
            </p>

            <h3 className="case-subtitle">Who does what</h3>
            <div className="case-table-wrap">
              <table className="case-table">
                <thead>
                  <tr>
                    <th scope="col">Step</th>
                    <th scope="col">Tool</th>
                    <th scope="col">Role</th>
                  </tr>
                </thead>
                <tbody>
                  {whoDoesWhat.map((row) => (
                    <tr key={row[0]}>
                      {row.map((cell) => (
                        <td key={cell}>{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="nudge-problem">
              FAISS is a similarity search library, not a full vector database like Pinecone or
              Chroma. Here the index lives in memory and is built at startup from the JSON file.
            </p>
          </section>

          <section id="audio-backend" className="nudge-section nudge-reveal">
            <SectionTitle number="07">Audio backend and live call</SectionTitle>
            <p className="nudge-problem">
              The FastAPI backend receives an audio file, converts it with FFmpeg to WAV mono 16
              kHz, transcribes it, and summarizes it with an LLM.
            </p>
            <p className="nudge-problem">
              Three interfaces (React, TypeScript, Vite): file upload, microphone recording, and
              live call.
            </p>
            <p className="nudge-problem">
              The live call is peer-to-peer WebRTC audio between doctor and patient, joined with a
              6-character room code. Supabase Realtime is used only to exchange the signaling
              messages; the audio does not go through it. The call is recorded locally and sent to
              the backend when it ends. Transcription is not real time in this version.
            </p>
          </section>

          <section id="technical-decisions" className="nudge-section nudge-reveal">
            <SectionTitle number="08">Technical decisions</SectionTitle>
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

          <section id="known-limits" className="nudge-section nudge-reveal">
            <SectionTitle number="09">Known limits and next steps</SectionTitle>
            <div className="nudge-built-grid case-relation-grid">
              <article className="nudge-built-card">
                <span className="nudge-decision-label">Limits</span>
                <ul>
                  {limits.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
              <article className="nudge-built-card">
                <span className="nudge-decision-label">Next steps</span>
                <ul>
                  {nextSteps.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            </div>
          </section>

          <section id="stack" className="nudge-section nudge-reveal">
            <SectionTitle number="10">Stack</SectionTitle>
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
        aria-label={activeFlow?.title ?? "Pipeline"}
        onClose={() => setActiveFlowId(null)}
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
          {activeFlow && (
            <>
              <pre className="case-flow-zoom" tabIndex={0}>
                {activeFlow.diagram}
              </pre>
              <p>{activeFlow.caption ?? activeFlow.title}</p>
            </>
          )}
        </div>
      </dialog>
    </div>
  );
}
