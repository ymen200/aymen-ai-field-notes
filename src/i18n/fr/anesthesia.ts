import type { Dictionary } from "@/i18n";
import { common } from "./common";

// French texts of this page, keyed by the English text shown in the route file.
export const fr: Dictionary = {
  ...common,
  "AnesthesiaGuard, AI for pre-anesthesia consultations":
    "AnesthesiaGuard, l'IA au service des consultations pré-anesthésiques",
  "Academic project, partnership between ESPRIT and the Ministry of Public Health, Tunisia":
    "Projet académique, partenariat entre ESPRIT et le Ministère de la Santé publique, Tunisie",
  "September 2025 – January 2026":
    "Septembre 2025 – janvier 2026",
  "Speech recognition":
    "Reconnaissance vocale",
  "Medication OCR":
    "OCR des médicaments",
  "Audio backend":
    "Backend audio",
  "Known limits":
    "Limites connues",
  "Before an operation, the pre-anesthesia consultation has friction: consultations are spoken and hard to trace, notes are poorly structured, and each patient's medications must be reviewed to know which ones to stop or keep. To avoid building a solution disconnected from reality, we did a field immersion at the Military Hospital of Tunis to map the patient journey and find the friction points.":
    "Avant une opération, la consultation pré-anesthésique comporte des points de friction : les consultations sont orales et difficiles à tracer, les notes sont peu structurées, et les médicaments de chaque patient doivent être passés en revue pour savoir lesquels arrêter ou maintenir. Pour ne pas construire une solution déconnectée de la réalité, nous avons fait une immersion terrain à l'Hôpital Militaire de Tunis afin de cartographier le parcours patient et de repérer les points de friction.",
  "Tunisian speech recognition (TnASR)":
    "Reconnaissance vocale tunisienne (TnASR)",
  "Fine-tuned Whisper-small on the TunSwitchTO Tunisian dialect corpus. Prepared and cleaned the data, trained and evaluated the model (WER about 13%, CER about 16% on the test set), fixed repetition loops, and added explainability analyses.":
    "Fine-tuning de Whisper-small sur le corpus de dialecte tunisien TunSwitchTO. Préparation et nettoyage des données, entraînement et évaluation du modèle (WER d'environ 13 %, CER d'environ 16 % sur le jeu de test), correction des boucles de répétition et ajout d'analyses d'explicabilité.",
  "Audio backend and interfaces":
    "Backend audio et interfaces",
  "A FastAPI backend that converts audio with FFmpeg, transcribes it, and summarizes the consultation with an LLM. Three interfaces: file upload, microphone recording, and live call.":
    "Un backend FastAPI qui convertit l'audio avec FFmpeg, le transcrit et résume la consultation avec un LLM. Trois interfaces : envoi de fichier, enregistrement au micro et appel en direct.",
  "A pipeline that recognizes a medication from a photo of its box and returns its name and category.":
    "Un pipeline qui reconnaît un médicament à partir d'une photo de sa boîte et renvoie son nom et sa catégorie.",
  "A retrieval system that finds the pre-operative instruction for a medication (stop or keep) in a protocol database, and generates a clear answer from the retrieved document.":
    "Un système de recherche qui retrouve la consigne préopératoire d'un médicament (arrêter ou maintenir) dans une base de protocoles, et génère une réponse claire à partir du document retrouvé.",
  "Tunisian speech recognition in detail":
    "La reconnaissance vocale tunisienne en détail",
  "The model was developed in a notebook on Google Colab. Its goal: adapt openai/whisper-small to the TunSwitchTO corpus so it transcribes Tunisian audio better.":
    "Le modèle a été développé dans un notebook sur Google Colab. Son objectif : adapter openai/whisper-small au corpus TunSwitchTO pour mieux transcrire l'audio tunisien.",
  "Steps":
    "Étapes",
  "Libraries and their role: Pandas loads and cleans the CSV data and converts it to a Hugging Face dataset; NumPy handles statistics and the audio segmentation used for occlusion; Torchaudio loads the audio and resamples it to 16 kHz; PyTorch runs the model, the GPU, the training and the inference.":
    "Les bibliothèques et leur rôle : Pandas charge et nettoie les données CSV et les convertit en dataset Hugging Face ; NumPy gère les statistiques et la segmentation audio utilisée pour l'occlusion ; Torchaudio charge l'audio et le rééchantillonne à 16 kHz ; PyTorch fait tourner le modèle, le GPU, l'entraînement et l'inférence.",
  "View the TnASR notebook on GitHub":
    "Voir le notebook TnASR sur GitHub",
  "Medication OCR in detail":
    "L'OCR des médicaments en détail",
  "The OCR answers one question: which medication is on the box? It does not read the medical protocol.":
    "L'OCR répond à une seule question : quel médicament est sur la boîte ? Il ne lit pas le protocole médical.",
  "Pandas looks up the category in the medication list, NumPy turns the image bytes into an array, and the OCR runs on the GPU when one is available.":
    "Pandas recherche la catégorie dans la liste des médicaments, NumPy transforme les octets de l'image en tableau, et l'OCR s'exécute sur le GPU lorsqu'il y en a un.",
  "Protocol RAG in detail":
    "Le RAG des protocoles en détail",
  "The RAG answers a different question: what should be done with this medication before the operation? The answer is not on the photo, so it comes from a protocol database. Without retrieval, the LLM would have to recall or invent the protocol, which is a hallucination risk. With retrieval, it answers from a real document.":
    "Le RAG répond à une autre question : que faut-il faire de ce médicament avant l'opération ? La réponse n'est pas sur la photo, elle vient donc d'une base de protocoles. Sans recherche documentaire, le LLM devrait se souvenir du protocole ou l'inventer, ce qui est un risque d'hallucination. Avec la recherche, il répond à partir d'un vrai document.",
  "Startup (indexing)":
    "Démarrage (indexation)",
  "Each protocol entry of the JSON database is converted into a text that describes the instruction for each day before and on the day of the operation.":
    "Chaque entrée de protocole de la base JSON est convertie en un texte qui décrit la consigne pour chaque jour avant l'opération et le jour même.",
  "The texts are encoded into vectors with a multilingual Sentence Transformers model (paraphrase-multilingual-MiniLM-L12-v2).":
    "Les textes sont encodés en vecteurs avec un modèle Sentence Transformers multilingue (paraphrase-multilingual-MiniLM-L12-v2).",
  "The vectors are stored in an in-memory FAISS index (IndexFlatL2). There is no external vector database.":
    "Les vecteurs sont stockés dans un index FAISS en mémoire (IndexFlatL2). Il n'y a pas de base de données vectorielle externe.",
  "A reranker (BAAI/bge-reranker-base) is loaded.":
    "Un reranker (BAAI/bge-reranker-base) est chargé.",
  "For each question, two retrieval strategies":
    "À chaque question, deux stratégies de recherche",
  "Generation: Mistral 7B, served locally, receives a strict prompt: answer in French and say clearly STOP or KEEP. If the answer says STOP, it is flagged as high risk; otherwise low risk.":
    "Génération : Mistral 7B, servi en local, reçoit un prompt strict : répondre en français et dire clairement STOP ou KEEP. Si la réponse dit STOP, elle est signalée comme risque élevé ; sinon comme risque faible.",
  "How OCR and RAG connect: after the OCR returns a name and a category, the front-end builds the RAG question automatically (\"What is the instruction for this medication before the operation?\"). The user types nothing. A separate chatbot calls the RAG directly with a free-text question, without any photo.":
    "Le lien entre OCR et RAG : une fois que l'OCR a renvoyé un nom et une catégorie, le front-end construit automatiquement la question RAG (« Quelle est la consigne pour ce médicament avant l'opération ? »). L'utilisateur ne tape rien. Un chatbot séparé appelle directement le RAG avec une question libre, sans aucune photo.",
  "OCR ↔ RAG relationship":
    "Relation OCR ↔ RAG",
  "Case 1 · linked to the OCR (scanner)":
    "Cas 1 · lié à l'OCR (scanner)",
  "In MedicationScanner, OCR and RAG are chained:":
    "Dans MedicationScanner, OCR et RAG sont enchaînés :",
  "the front-end builds the RAG question with this result":
    "le front-end construit la question RAG avec ce résultat",
  "the RAG answers this question":
    "le RAG répond à cette question",
  "So here: the OCR prepares the question, the RAG answers.":
    "Donc ici : l'OCR prépare la question, le RAG répond.",
  "Case 2 · without OCR (chatbot / free questions)":
    "Cas 2 · sans OCR (chatbot / questions libres)",
  "The chatbot calls /rag/protocol directly with what the user types:":
    "Le chatbot appelle directement /rag/protocol avec ce que tape l'utilisateur :",
  "No photo, no OCR. Same RAG endpoint, independent question.":
    "Aucune photo, aucun OCR. Même endpoint RAG, question indépendante.",
  "Summary table":
    "Tableau récapitulatif",
  "Usage":
    "Usage",
  "OCR?":
    "OCR ?",
  "RAG?":
    "RAG ?",
  "Scanning a box":
    "Scan d'une boîte",
  "Yes":
    "Oui",
  "Yes (question generated from the OCR)":
    "Oui (question générée depuis l'OCR)",
  "Assistant chat":
    "Chat assistant",
  "No":
    "Non",
  "Yes (free question)":
    "Oui (question libre)",
  "ASA score":
    "Score ASA",
  "No (form)":
    "Non (formulaire)",
  "JSON context + LLM":
    "Contexte JSON + LLM",
  "So: the RAG does not need the OCR, but in the scanner, the RAG questions do come from the OCR result.":
    "Donc : le RAG n'a pas besoin de l'OCR, mais dans le scanner, les questions RAG viennent bien du résultat de l'OCR.",
  "Who does what":
    "Qui fait quoi",
  "Step":
    "Étape",
  "Image to text":
    "Image → texte",
  "Reads the text on the box":
    "Lit le texte sur la boîte",
  "Text to vector":
    "Texte → vecteur",
  "Creates the embeddings":
    "Crée les embeddings",
  "Store and search vectors":
    "Stocker et chercher les vecteurs",
  "Finds the closest protocols":
    "Trouve les protocoles les plus proches",
  "Rerank candidates":
    "Reclasser les candidats",
  "Keeps the best document":
    "Garde le meilleur document",
  "Write the answer":
    "Rédiger la réponse",
  "Rewrites the retrieved protocol clearly":
    "Reformule clairement le protocole retrouvé",
  "FAISS is a similarity search library, not a full vector database like Pinecone or Chroma. Here the index lives in memory and is built at startup from the JSON file.":
    "FAISS est une bibliothèque de recherche par similarité, pas une base de données vectorielle complète comme Pinecone ou Chroma. Ici, l'index vit en mémoire et est construit au démarrage à partir du fichier JSON.",
  "Audio backend and live call":
    "Backend audio et appel en direct",
  "The FastAPI backend receives an audio file, converts it with FFmpeg to WAV mono 16 kHz, transcribes it, and summarizes it with an LLM.":
    "Le backend FastAPI reçoit un fichier audio, le convertit avec FFmpeg en WAV mono 16 kHz, le transcrit et le résume avec un LLM.",
  "Three interfaces (React, TypeScript, Vite): file upload, microphone recording, and live call.":
    "Trois interfaces (React, TypeScript, Vite) : envoi de fichier, enregistrement au micro et appel en direct.",
  "The live call is peer-to-peer WebRTC audio between doctor and patient, joined with a 6-character room code. Supabase Realtime is used only to exchange the signaling messages; the audio does not go through it. The call is recorded locally and sent to the backend when it ends. Transcription is not real time in this version.":
    "L'appel en direct est un flux audio WebRTC pair-à-pair entre le médecin et le patient, rejoint avec un code de salle à 6 caractères. Supabase Realtime sert uniquement à échanger les messages de signalisation ; l'audio n'y transite pas. L'appel est enregistré localement et envoyé au backend à la fin. La transcription n'est pas en temps réel dans cette version.",
  "generic speech models are weak on Tunisian dialect.":
    "les modèles de parole génériques sont faibles sur le dialecte tunisien.",
  "fine-tune Whisper-small on the TunSwitchTO corpus, with the language forced to Arabic.":
    "fine-tuner Whisper-small sur le corpus TunSwitchTO, avec la langue forcée à l'arabe.",
  "adapts the model to the target dialect; measured with WER and CER on a held-out test set.":
    "adapte le modèle au dialecte cible ; mesuré avec le WER et le CER sur un jeu de test mis de côté.",
  "the dataset's audio paths in the CSV files did not match the real file names.":
    "les chemins audio du jeu de données dans les CSV ne correspondaient pas aux vrais noms de fichiers.",
  "normalize the paths, build cleaned train, dev and test files, and check that every audio file exists.":
    "normaliser les chemins, construire des fichiers train, dev et test nettoyés, et vérifier que chaque fichier audio existe.",
  "avoids silent training errors caused by missing audio.":
    "évite des erreurs d'entraînement silencieuses dues à des audios manquants.",
  "Whisper sometimes repeated a word in a loop.":
    "Whisper répétait parfois un mot en boucle.",
  "limit the generated tokens, computed from the audio duration.":
    "limiter les tokens générés, selon un calcul basé sur la durée de l'audio.",
  "stops runaway repetition while keeping normal transcriptions intact.":
    "arrête les répétitions incontrôlées tout en gardant intactes les transcriptions normales.",
  "understanding why the ASR makes mistakes.":
    "comprendre pourquoi l'ASR se trompe.",
  "explainability analyses with per-token confidence and audio segment occlusion.":
    "des analyses d'explicabilité avec la confiance par token et l'occlusion de segments audio.",
  "shows which parts of the audio really influence a prediction.":
    "montre quelles parties de l'audio influencent réellement une prédiction.",
  "audio comes in many formats.":
    "l'audio arrive dans de nombreux formats.",
  "convert everything to WAV mono 16 kHz with FFmpeg before transcription.":
    "tout convertir en WAV mono 16 kHz avec FFmpeg avant la transcription.",
  "16 kHz is the standard input for most speech models.":
    "16 kHz est l'entrée standard de la plupart des modèles de parole.",
  "live consultation without sending audio through a server.":
    "une consultation en direct sans faire passer l'audio par un serveur.",
  "peer-to-peer WebRTC audio, with Supabase Realtime used only for signaling; the call is recorded locally and transcribed after it ends.":
    "audio WebRTC pair-à-pair, Supabase Realtime ne servant qu'à la signalisation ; l'appel est enregistré localement et transcrit une fois terminé.",
  "the audio never goes through the signaling service. Transcription is not real time in this version.":
    "l'audio ne passe jamais par le service de signalisation. La transcription n'est pas en temps réel dans cette version.",
  "OCR often misreads text on medication boxes.":
    "l'OCR lit souvent mal le texte des boîtes de médicaments.",
  "keep only plausible words, then match them against a medication list with exact and fuzzy matching and a voting score.":
    "ne garder que les mots plausibles, puis les comparer à une liste de médicaments avec une correspondance exacte et approximative et un score de vote.",
  "recovers near-misses such as a misread suffix, and picks the medication with the most votes.":
    "récupère les quasi-correspondances, comme un suffixe mal lu, et choisit le médicament qui a le plus de votes.",
  "knowing the medication does not tell you what to do before surgery.":
    "connaître le médicament ne dit pas quoi faire avant la chirurgie.",
  "keep OCR and RAG as two separate steps; the OCR identifies, and the RAG retrieves the protocol from a document base.":
    "garder l'OCR et le RAG comme deux étapes séparées ; l'OCR identifie, et le RAG retrouve le protocole dans une base documentaire.",
  "the LLM answers from a real retrieved document, which reduces hallucination risk in a medical context.":
    "le LLM répond à partir d'un vrai document retrouvé, ce qui réduit le risque d'hallucination dans un contexte médical.",
  "one retrieval method does not fit every question.":
    "une seule méthode de recherche ne convient pas à toutes les questions.",
  "fuzzy match to the exact protocol when a medication name is detected; otherwise FAISS top-5 search followed by a cross-encoder reranker, and only the best document goes to the LLM.":
    "correspondance approximative vers le protocole exact quand un nom de médicament est détecté ; sinon recherche FAISS top-5 suivie d'un reranker cross-encoder, et seul le meilleur document va au LLM.",
  "exact match when the name is known, semantic search otherwise, and a small, precise context for the LLM.":
    "correspondance exacte quand le nom est connu, recherche sémantique sinon, et un contexte réduit et précis pour le LLM.",
  "how to store the protocol vectors.":
    "comment stocker les vecteurs des protocoles.",
  "an in-memory FAISS index built at startup, with no external vector database.":
    "un index FAISS en mémoire construit au démarrage, sans base de données vectorielle externe.",
  "the protocol base is small, so this avoids extra infrastructure to deploy and maintain.":
    "la base de protocoles est petite, ce qui évite une infrastructure supplémentaire à déployer et à maintenir.",
  "the answer must be unambiguous.":
    "la réponse doit être sans ambiguïté.",
  "a strict prompt that forces a clear STOP or KEEP, with the answer flagged high or low risk.":
    "un prompt strict qui impose un STOP ou un KEEP clair, avec une réponse signalée à risque élevé ou faible.",
  "gives the user a clear instruction instead of free-form text.":
    "donne à l'utilisateur une consigne claire au lieu d'un texte libre.",
  "Known limits and next steps":
    "Limites connues et prochaines étapes",
  "Limits":
    "Limites",
  "OCR quality depends on the quality of the photo.":
    "La qualité de l'OCR dépend de la qualité de la photo.",
  "RAG answers depend on the coverage of the protocol database.":
    "Les réponses du RAG dépendent de la couverture de la base de protocoles.",
  "Dialect speech recognition can still be improved.":
    "La reconnaissance vocale du dialecte peut encore être améliorée.",
  "This is an academic prototype, not a certified medical device; any output needs medical validation.":
    "Il s'agit d'un prototype académique, pas d'un dispositif médical certifié ; tout résultat nécessite une validation médicale.",
  "Next steps":
    "Prochaines étapes",
  "Integrate the fine-tuned Whisper model into the application backend":
    "Intégrer le modèle Whisper fine-tuné au backend de l'application",
  "Enrich the protocol database":
    "Enrichir la base de protocoles",
  "Improve the OCR matching":
    "Améliorer la correspondance de l'OCR",
  "Monitor error rates in real conditions":
    "Suivre les taux d'erreur en conditions réelles",
  "cross-encoder reranker":
    "reranker cross-encoder",
  "Mistral 7B (served locally)":
    "Mistral 7B (servi en local)",
  "Speech pipeline":
    "Pipeline de la parole",
  "Audio is normalized to 16 kHz mono WAV, transcribed in Tunisian dialect, then summarized by an LLM.":
    "L'audio est normalisé en WAV mono 16 kHz, transcrit en dialecte tunisien, puis résumé par un LLM.",
  "OCR → RAG chain":
    "Chaîne OCR → RAG",
  "The OCR identifies the medication; the RAG retrieves its protocol. The LLM rewrites the retrieved document and does not invent the protocol.":
    "L'OCR identifie le médicament ; le RAG retrouve son protocole. Le LLM reformule le document retrouvé et n'invente pas le protocole.",
  "Data understanding and preparation.":
    "Compréhension et préparation des données.",
  "Loaded the audio corpus and its CSV files (audio file, transcription, duration). Found a problem: the audio paths written in the CSV files did not match the real file names.":
    "Chargement du corpus audio et de ses fichiers CSV (fichier audio, transcription, durée). Un problème est apparu : les chemins audio écrits dans les CSV ne correspondaient pas aux vrais noms de fichiers.",
  "Cleaning.":
    "Nettoyage.",
  "Normalized the paths, produced cleaned train, dev and test files, and checked that every audio file exists.":
    "Normalisation des chemins, production de fichiers train, dev et test nettoyés, et vérification de l'existence de chaque fichier audio.",
  "Exploration.":
    "Exploration.",
  "Looked at the distribution of audio durations, the length of transcriptions (about 8 words on average), and listened to examples.":
    "Étude de la distribution des durées audio, de la longueur des transcriptions (environ 8 mots en moyenne), et écoute d'exemples.",
  "Fine-tuning.":
    "Fine-tuning.",
  "Whisper-small with the language forced to Arabic. Audio is converted to a log-Mel spectrogram (the model input) and text to tokens (the labels). A custom data collator handles padding. Training ran for about 10 epochs with batch size 8, learning rate 1e-4 and mixed precision (fp16). The fine-tuned model was saved.":
    "Whisper-small avec la langue forcée à l'arabe. L'audio est converti en spectrogramme log-Mel (l'entrée du modèle) et le texte en tokens (les étiquettes). Un data collator personnalisé gère le padding. L'entraînement a duré environ 10 époques avec une taille de batch de 8, un taux d'apprentissage de 1e-4 et la précision mixte (fp16). Le modèle fine-tuné a été sauvegardé.",
  "Evaluation.":
    "Évaluation.",
  "On the test set: WER about 13% (about 13 wrong words out of 100) and CER about 16% (about 16 wrong characters out of 100), which is reasonable for spoken dialect.":
    "Sur le jeu de test : WER d'environ 13 % (environ 13 mots faux sur 100) et CER d'environ 16 % (environ 16 caractères faux sur 100), ce qui est raisonnable pour un dialecte parlé.",
  "Fixing repetitions.":
    "Correction des répétitions.",
  "Whisper sometimes repeated a word in a loop. The number of generated tokens is now limited and computed from the audio duration, because this dataset contains roughly 5 to 8 tokens per second.":
    "Whisper répétait parfois un mot en boucle. Le nombre de tokens générés est désormais limité et calculé à partir de la durée de l'audio, car ce jeu de données contient environ 5 à 8 tokens par seconde.",
  "Explainability (XAI).":
    "Explicabilité (XAI).",
  "Per-token confidence shows whether the model is sure of each word. Segment occlusion masks parts of the audio to see which parts really influence the prediction.":
    "La confiance par token montre si le modèle est sûr de chaque mot. L'occlusion de segments masque des parties de l'audio pour voir lesquelles influencent réellement la prédiction.",
  "Summary.":
    "Résumé.",
  "After transcription, a Llama model summarizes the consultation in Tunisian dialect.":
    "Après la transcription, un modèle Llama résume la consultation en dialecte tunisien.",
  "TnASR pipeline (Tunisian Whisper)":
    "Pipeline TnASR (Whisper tunisien)",
  "Image decoding.":
    "Décodage de l'image.",
  "The uploaded photo is decoded with OpenCV into an image the OCR can read. OpenCV only decodes the image here; it does not apply blur, contrast or cropping.":
    "La photo envoyée est décodée avec OpenCV en une image que l'OCR peut lire. OpenCV ne fait ici que décoder l'image ; il n'applique ni flou, ni contraste, ni recadrage.",
  "Text extraction.":
    "Extraction du texte.",
  "EasyOCR (French and English models) detects and reads the text on the box, converted to uppercase.":
    "EasyOCR (modèles français et anglais) détecte et lit le texte sur la boîte, converti en majuscules.",
  "Word filtering.":
    "Filtrage des mots.",
  "Only plausible words are kept: uppercase words of 3 to 15 letters.":
    "Seuls les mots plausibles sont conservés : des mots en majuscules de 3 à 15 lettres.",
  "Matching with a voting system.":
    "Correspondance avec un système de vote.",
  "Each word is compared with a medication list (name and category). An exact match gives 100 points. A fuzzy match (rapidfuzz) with a similarity of at least 80 gives points proportional to the score. For example, a misread \"FLUDEXLP\" still matches \"FLUDEX\". The medication with the most points wins.":
    "Chaque mot est comparé à une liste de médicaments (nom et catégorie). Une correspondance exacte donne 100 points. Une correspondance approximative (rapidfuzz) avec une similarité d'au moins 80 donne des points proportionnels au score. Par exemple, un « FLUDEXLP » mal lu correspond quand même à « FLUDEX ». Le médicament qui a le plus de points l'emporte.",
  "Result.":
    "Résultat.",
  "The system returns the medication name, its category and a confidence value.":
    "Le système renvoie le nom du médicament, sa catégorie et une valeur de confiance.",
  "OCR pipeline (/ocr/scan)":
    "Pipeline OCR (/ocr/scan)",
  "RAG pipeline (/rag/protocol): A. At startup (indexing)":
    "Pipeline RAG (/rag/protocol) : A. Au démarrage (indexation)",
  "Medication name detected (priority).":
    "Nom de médicament détecté (prioritaire).",
  "The name in the question is fuzzy-matched against the protocol titles. If the score is above 85, the exact document is used, with no embedding needed.":
    "Le nom présent dans la question est comparé de façon approximative aux titres des protocoles. Si le score dépasse 85, le document exact est utilisé, sans embedding.",
  "Otherwise, classic RAG.":
    "Sinon, RAG classique.",
  "The question is embedded, FAISS returns the top 5 candidates, a cross-encoder reranker picks the best one, and that single document is the only context sent to the LLM.":
    "La question est convertie en embedding, FAISS renvoie les 5 meilleurs candidats, un reranker cross-encoder choisit le meilleur, et ce seul document est l'unique contexte envoyé au LLM.",
  "RAG pipeline (/rag/protocol): B. For each question":
    "Pipeline RAG (/rag/protocol) : B. À chaque question",
};
