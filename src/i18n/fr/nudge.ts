import type { Dictionary } from "@/i18n";
import { common } from "./common";

// French texts of this page, keyed by the English text shown in the route file.
export const fr: Dictionary = {
  ...common,
  "Nudge, an agentic B2B sales platform":
    "Nudge, une plateforme agentique de vente B2B",
  "AI Developer (Sourcer and Global Orchestrator)":
    "Développeur IA (Sourcer et Orchestrateur global)",
  "February – August 2026 · Addvocate, Marsa, Tunisia (part-time)":
    "Février – août 2026 · Addvocate, La Marsa, Tunisie (temps partiel)",
  "My scope":
    "Mon périmètre",
  "Detailed flow":
    "Flux détaillé",
  "Architecture in one sentence":
    "L'architecture en une phrase",
  "A B2B sales team spends hours searching for companies, verifying their information and finding the right contacts. Nudge automates this journey: from an ICP (industry, location, size), the platform produces qualified leads, then hands them over to outreach.":
    "Une équipe commerciale B2B passe des heures à chercher des entreprises, à vérifier leurs informations et à trouver les bons contacts. Nudge automatise ce parcours : à partir d'un ICP (secteur, localisation, taille), la plateforme produit des leads qualifiés, puis les transmet à la prospection.",
  "Global architecture of the platform. My scope is the Sourcer and the Global Orchestrator; the other modules were built by the team.":
    "Architecture globale de la plateforme. Mon périmètre est le Sourcer et l'Orchestrateur global ; les autres modules ont été construits par l'équipe.",
  "Global architecture of the AI Outbound platform: frontend, global orchestrator, qualifier engine, sourcer, outreach engine, data stores and external APIs":
    "Architecture globale de la plateforme AI Outbound : frontend, orchestrateur global, moteur de qualification, sourcer, moteur de prospection, bases de données et API externes",
  "company discovery, web scraping, extraction, merging, personas, intent signals, Neo4j.":
    "découverte d'entreprises, web scraping, extraction, fusion, personas, signaux d'intention, Neo4j.",
  "Global Orchestrator":
    "Orchestrateur global",
  "campaign lifecycle, multi-agent coordination via MCP, state management, timeouts and retries, and an API consumed by the frontend.":
    "cycle de vie des campagnes, coordination multi-agents via MCP, gestion d'état, timeouts et nouvelles tentatives, et une API consommée par le frontend.",
  "Core Features":
    "Fonctionnalités principales",
  "An intelligent company data collection and enrichment system that automatically discovers, analyzes, and stores detailed organizational information from multiple sources into a unified Neo4j database.":
    "Un système intelligent de collecte et d'enrichissement de données d'entreprises qui découvre, analyse et stocke automatiquement des informations organisationnelles détaillées, issues de plusieurs sources, dans une base Neo4j unifiée.",
  "Intelligent Company Discovery":
    "Découverte intelligente d'entreprises",
  "Searches and identifies companies via Apollo.io API":
    "Recherche et identifie des entreprises via l'API Apollo.io",
  "Filters by industry, location, and size criteria":
    "Filtre par secteur, localisation et taille",
  "Retrieves initial company profiles with basic metadata":
    "Récupère les profils initiaux des entreprises avec leurs métadonnées de base",
  "Website Data Extraction & Analysis":
    "Extraction et analyse des données de sites web",
  "Autonomous web scraping using Playwright":
    "Web scraping autonome avec Playwright",
  "Smart lazy-loading and dynamic content handling":
    "Gestion intelligente du lazy-loading et du contenu dynamique",
  "HTML to pseudo-Markdown conversion for better AI comprehension":
    "Conversion du HTML en pseudo-Markdown pour une meilleure compréhension par l'IA",
  "Advanced Technical Fingerprinting":
    "Empreinte technique avancée",
  "Detects HTTP headers and server information":
    "Détecte les en-têtes HTTP et les informations du serveur",
  "Identifies external scripts and CDN sources":
    "Identifie les scripts externes et les sources CDN",
  "Analyzes CSS patterns and JavaScript global objects":
    "Analyse les motifs CSS et les objets globaux JavaScript",
  "Maintains signature database for 17+ popular tools and services":
    "Maintient une base de signatures pour plus de 17 outils et services populaires",
  "AI-Powered Data Extraction & Enrichment":
    "Extraction et enrichissement des données par IA",
  "Uses Google Gemini models (pro and lite tiers with fallback)":
    "Utilise les modèles Google Gemini (niveaux pro et lite avec repli)",
  "Automatically handles retries and model unavailability":
    "Gère automatiquement les nouvelles tentatives et l'indisponibilité des modèles",
  "Returns confidence-scored JSON for every extracted field":
    "Renvoie un JSON avec un score de confiance pour chaque champ extrait",
  "Financial Data Intelligence":
    "Intelligence des données financières",
  "Automated PDF detection and download from company websites":
    "Détection et téléchargement automatiques de PDF depuis les sites des entreprises",
  "Vision AI for decoding complex financial tables":
    "IA de vision pour décoder des tableaux financiers complexes",
  "Extracts: annual revenue, fiscal year end, funding information":
    "Extrait : chiffre d'affaires annuel, fin d'exercice fiscal, informations de financement",
  "Handles multiple currencies and regional subsidiaries":
    "Gère plusieurs devises et les filiales régionales",
  "Data Quality & Explainability (XAI)":
    "Qualité des données et explicabilité (XAI)",
  "Assigns confidence scores (0.0-1.0) to every data point (LLM judgment, not a fixed formula)":
    "Attribue un score de confiance (0.0-1.0) à chaque donnée (jugement du LLM, pas une formule fixe)",
  "Tracks evidence sources with exact citations":
    "Trace les sources de preuve avec des citations exactes",
  "Generates Data Quality Score (DQS) after merge:":
    "Génère un score de qualité des données (DQS) après la fusion :",
  "Data Merging & Conflict Resolution":
    "Fusion des données et résolution des conflits",
  "Threshold-based field replacement (AI only replaces if confidence ≥ 0.8)":
    "Remplacement de champ basé sur un seuil (l'IA ne remplace que si la confiance ≥ 0.8)",
  "Consolidates lists (technologies, funding events, subsidiaries) via union":
    "Consolide les listes (technologies, levées de fonds, filiales) par union",
  "Preserves exclusive attributes from both sources":
    "Préserve les attributs exclusifs des deux sources",
  "Recalculates DQS after merging for final profile quality":
    "Recalcule le DQS après la fusion pour la qualité finale du profil",
  "Persona Discovery & Enrichment":
    "Découverte et enrichissement des personas",
  "Automated extraction of decision-makers and key personnel from company websites":
    "Extraction automatisée des décideurs et du personnel clé depuis les sites des entreprises",
  "LinkedIn profile detection and recovery":
    "Détection et récupération des profils LinkedIn",
  "Hunter.io - Email finder and position verification":
    "Hunter.io - Recherche d'e-mails et vérification du poste",
  "Snov.io - Email discovery fallback":
    "Snov.io - Solution de repli pour la découverte d'e-mails",
  "Serper - Web search for additional personas":
    "Serper - Recherche web de personas supplémentaires",
  "Persistent Storage & Querying":
    "Stockage persistant et requêtes",
  "Neo4j graph database integration":
    "Intégration de la base de données graphe Neo4j",
  "Stores company profiles with all relationships":
    "Stocke les profils d'entreprises avec toutes leurs relations",
  "Enables complex queries: revenue range, technology stack, location, etc.":
    "Permet des requêtes complexes : tranche de chiffre d'affaires, stack technologique, localisation, etc.",
  "Supports time-series tracking of company data changes":
    "Prend en charge le suivi dans le temps des changements de données d'entreprise",
  "Linkage between companies and discovered personas":
    "Lien entre les entreprises et les personas découverts",
  "Comparison & Analysis Reports":
    "Rapports de comparaison et d'analyse",
  "Generates side-by-side competitor comparisons":
    "Génère des comparaisons côte à côte entre concurrents",
  "Produces full company reports with all enriched data":
    "Produit des rapports d'entreprise complets avec toutes les données enrichies",
  "Quality metrics and data provenance documentation":
    "Métriques de qualité et documentation de la provenance des données",
  "Exportable JSON and structured output formats":
    "Formats de sortie structurés et JSON exportables",
  "SmartScraperAI — extraction engine & quality metrics":
    "SmartScraperAI — moteur d'extraction et métriques de qualité",
  "The":
    "Le module",
  "module is the intelligent data extraction engine of the system. It orchestrates AI-powered analysis of website content and financial data to extract structured company information with confidence scoring.":
    "est le moteur intelligent d'extraction de données du système. Il orchestre l'analyse par IA du contenu des sites web et des données financières pour extraire des informations d'entreprise structurées, avec un score de confiance.",
  "Dynamic Page Navigation":
    "Navigation dynamique dans les pages",
  "Smart Scrolling: Auto-scroll with lazy-loading detection":
    "Défilement intelligent : défilement automatique avec détection du lazy-loading",
  "Missing Field Targeting: AI-driven link selection to find incomplete data":
    "Ciblage des champs manquants : sélection de liens pilotée par l'IA pour trouver les données incomplètes",
  "Recursive Navigation: Follows internal links to gather more information":
    "Navigation récursive : suit les liens internes pour recueillir plus d'informations",
  "Seen URL Tracking: Prevents duplicate processing":
    "Suivi des URL visitées : évite les traitements en double",
  "XAI (Explainable AI) Metrics Injection":
    "Injection des métriques XAI (IA explicable)",
  "Per-field":
    "Par champ,",
  ": Assigned by Gemini in [0.0, 1.0] based on extraction certainty (prompt rule; not a closed-form equation).":
    " : attribuée par Gemini dans [0.0, 1.0] selon la certitude de l'extraction (règle du prompt ; pas une équation fermée).",
  "Faithfulness Score:":
    "Score de fidélité :",
  "if":
    "si",
  "is found in raw scraped text, else":
    "est trouvée dans le texte brut scrapé, sinon",
  "Calibration Error:":
    "Erreur de calibration :",
  "Evidence Density:":
    "Densité de preuve :",
  "Final data_quality_score (in main_discovery.py after Apollo+AI merge)":
    "data_quality_score final (dans main_discovery.py après la fusion Apollo+IA)",
  "Confidence-Scored Output":
    "Sortie avec score de confiance",
  "Every extracted field includes:":
    "Chaque champ extrait comprend :",
  "For each company: Apollo enrichment, then website analysis if a site is available (otherwise fall back to Apollo), merging of both sources, discovery and enrichment of personas, collection of intent signals, then storage in Neo4j.":
    "Pour chaque entreprise : enrichissement Apollo, puis analyse du site web si un site est disponible (sinon repli sur Apollo), fusion des deux sources, découverte et enrichissement des personas, collecte des signaux d'intention, puis stockage dans Neo4j.",
  "Detailed flow sequence diagram":
    "Diagramme de séquence du flux détaillé",
  "B2B sites built with JavaScript and lazy-loading.":
    "Des sites B2B construits en JavaScript avec du lazy-loading.",
  "Playwright (rendered DOM) instead of requests + BeautifulSoup.":
    "Playwright (DOM rendu) au lieu de requests + BeautifulSoup.",
  "Otherwise most of the content is invisible. Falls back to Apollo if scraping fails.":
    "Sinon, la majeure partie du contenu est invisible. Repli sur Apollo si le scraping échoue.",
  "An LLM can hallucinate.":
    "Un LLM peut halluciner.",
  "Each field = value + confidence + exact citation.":
    "Chaque champ = valeur + confiance + citation exacte.",
  "Auditable and filterable by threshold.":
    "Auditable et filtrable par seuil.",
  "Checking that the AI isn't making things up.":
    "Vérifier que l'IA n'invente rien.",
  "XAI metrics: faithfulness, calibration error, evidence density.":
    "Métriques XAI : fidélité, erreur de calibration, densité de preuve.",
  "Objective measure of extraction reliability.":
    "Mesure objective de la fiabilité de l'extraction.",
  "Apollo and the AI contradict each other.":
    "Apollo et l'IA se contredisent.",
  "The AI replaces Apollo only if confidence is 0.8 or higher; lists are merged by union.":
    "L'IA ne remplace Apollo que si la confiance est de 0.8 ou plus ; les listes sont fusionnées par union.",
  "Apollo remains the trusted baseline.":
    "Apollo reste la référence de confiance.",
  "Incomplete profile.":
    "Profil incomplet.",
  "DQS score (completeness 50%, synergy 30%, AI self-score 20%), a single re-scrape if below 0.55.":
    "Score DQS (complétude 50 %, synergie 30 %, auto-évaluation de l'IA 20 %), un seul re-scraping s'il est inférieur à 0.55.",
  "Bounded correction loop, no uncontrolled cost.":
    "Boucle de correction bornée, pas de coût incontrôlé.",
  "Cost of contact APIs.":
    "Coût des API de contacts.",
  "Waterfall, cheapest first, escalate only when data is missing.":
    "Cascade, la moins chère d'abord, escalade uniquement quand des données manquent.",
  "Cost control; a missing contact never blocks the campaign.":
    "Maîtrise des coûts ; un contact manquant ne bloque jamais la campagne.",
  "Data that changes over time.":
    "Des données qui changent dans le temps.",
  "Neo4j with CURRENT / ARCHIVED versions.":
    "Neo4j avec des versions CURRENT / ARCHIVED.",
  "Change history without loss.":
    "Historique des changements sans perte.",
  "Integration with other agents.":
    "Intégration avec les autres agents.",
  "Sourcer packaged as an MCP server.":
    "Le Sourcer packagé en serveur MCP.",
  "Clear tool contract between modules.":
    "Un contrat d'outils clair entre les modules.",
  "Failures of external services.":
    "Pannes des services externes.",
  "Gemini model rotation, backoff, invalid JSON never persisted.":
    "Rotation des modèles Gemini, backoff, un JSON invalide n'est jamais persisté.",
  "Resilient pipeline.":
    "Pipeline résilient.",
  "LangGraph orchestrates inside the Sourcer; MCP orchestrates between modules.":
    "LangGraph orchestre à l'intérieur du Sourcer ; MCP orchestre entre les modules.",
  "Diagram preview":
    "Aperçu du diagramme",
};
