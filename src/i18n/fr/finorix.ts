import type { Dictionary } from "@/i18n";
import { common } from "./common";

// French texts of this page, keyed by the English text shown in the route file.
export const fr: Dictionary = {
  ...common,
  "Finorix, a natural-language chatbot for Oracle reports":
    "Finorix, un chatbot en langage naturel pour les rapports Oracle",
  "AI and Web Development Intern":
    "Stagiaire en IA et développement web",
  "August – September 2025 · BH Leasing, Tunis, Tunisia":
    "Août – septembre 2025 · BH Leasing, Tunis, Tunisie",
  "Business teams needed leasing data (deals, due dates, risk, durations, rents) stored in Oracle, but not everyone knows SQL, and a heavy BI tool was not the goal. Finorix lets them get a business report by asking a question in natural language, with analysis and export in the interface.":
    "Les équipes métier avaient besoin des données de leasing (affaires, échéances, risque, durées, loyers) stockées dans Oracle, mais tout le monde ne maîtrise pas SQL, et un outil de BI lourd n'était pas l'objectif. Finorix leur permet d'obtenir un rapport métier en posant une question en langage naturel, avec analyse et export dans l'interface.",
  "An internal web chatbot. A user asks a question in French (for example \"ongoing deals with their rents\"). The system finds the closest of about 41 predefined SQL reports using semantic search, runs the query on Oracle, caches the result in Redis, and shows a table with charts in a Django interface. Access is secured through Active Directory (LDAP). The app was deployed on a VM inside BH Leasing's internal network with a fixed IP and automatic startup through the Windows Task Scheduler.":
    "Un chatbot web interne. L'utilisateur pose une question en français (par exemple « affaires en cours avec leurs loyers »). Le système trouve le plus proche parmi environ 41 rapports SQL prédéfinis grâce à la recherche sémantique, exécute la requête sur Oracle, met le résultat en cache dans Redis et affiche un tableau avec graphiques dans une interface Django. L'accès est sécurisé par Active Directory (LDAP). L'application a été déployée sur une VM du réseau interne de BH Leasing, avec une IP fixe et un démarrage automatique via le Planificateur de tâches Windows.",
  "Zoom: Finorix report routing pipeline":
    "Agrandir : pipeline de routage des rapports Finorix",
  "Finorix report routing pipeline: LDAP authentication, MiniLM embeddings, cosine similarity, validated Oracle SQL, Redis cache, and table with charts and exports":
    "Pipeline de routage des rapports Finorix : authentification LDAP, embeddings MiniLM, similarité cosinus, SQL Oracle validé, cache Redis, et tableau avec graphiques et exports",
  "The question is never turned into SQL. It is embedded with MiniLM and compared to the 41 reports; the best report's pre-validated SQL runs on Oracle, or the result comes from Redis if it is already cached.":
    "La question n'est jamais transformée en SQL. Elle est convertie en embedding avec MiniLM et comparée aux 41 rapports ; le SQL pré-validé du meilleur rapport s'exécute sur Oracle, ou le résultat vient de Redis s'il est déjà en cache.",
  "Login through LDAP / Active Directory":
    "Connexion via LDAP / Active Directory",
  "Question in natural language":
    "Question en langage naturel",
  "Semantic retrieval of the best report (MiniLM embedding and cosine similarity)":
    "Recherche sémantique du meilleur rapport (embedding MiniLM et similarité cosinus)",
  "SQL execution on Oracle, or cached result from Redis":
    "Exécution du SQL sur Oracle, ou résultat en cache depuis Redis",
  "Display of a table, charts and exports, with search time, execution time and a cache indicator":
    "Affichage d'un tableau, de graphiques et d'exports, avec le temps de recherche, le temps d'exécution et un indicateur de cache",
  "LLM-generated SQL can be wrong, slow, unsafe or hallucinated.":
    "le SQL généré par un LLM peut être faux, lent, dangereux ou halluciné.",
  "pre-validated SQL reports stored in a JSON file; the NLP only routes the question to the right report.":
    "des rapports SQL pré-validés stockés dans un fichier JSON ; le NLP ne fait qu'orienter la question vers le bon rapport.",
  "exact business numbers, no SQL injection from user text, no invented queries.":
    "des chiffres métier exacts, aucune injection SQL depuis le texte de l'utilisateur, aucune requête inventée.",
  "user wording differs from technical report titles.":
    "la formulation des utilisateurs diffère des titres techniques des rapports.",
  "each report is indexed with its title, description and example questions.":
    "chaque rapport est indexé avec son titre, sa description et des exemples de questions.",
  "example questions act as semantic anchors that connect business language to the right report.":
    "les exemples de questions servent d'ancres sémantiques qui relient le langage métier au bon rapport.",
  "finding the right report with a small corpus.":
    "trouver le bon rapport avec un petit corpus.",
  "MiniLM (all-MiniLM-L6-v2) embeddings with cosine similarity, top-1 result.":
    "embeddings MiniLM (all-MiniLM-L6-v2) avec similarité cosinus, résultat top-1.",
  "lightweight and fast on an internal VM without a GPU; designed for sentence similarity; enough for about 41 reports.":
    "léger et rapide sur une VM interne sans GPU ; conçu pour la similarité de phrases ; suffisant pour environ 41 rapports.",
  "do we need a vector database?":
    "a-t-on besoin d'une base de données vectorielle ?",
  "embeddings kept in memory, exact cosine search.":
    "embeddings gardés en mémoire, recherche cosinus exacte.",
  "at this size the search is instant and exact, with no extra service to deploy and maintain. A vector store would make sense with thousands of reports.":
    "à cette taille, la recherche est instantanée et exacte, sans service supplémentaire à déployer et à maintenir. Une base vectorielle aurait du sens avec des milliers de rapports.",
  "heavy Oracle queries repeated by several users.":
    "des requêtes Oracle lourdes répétées par plusieurs utilisateurs.",
  "Redis cache keyed by report and parameters; results limited to 6000 rows.":
    "cache Redis indexé par rapport et paramètres ; résultats limités à 6000 lignes.",
  "cached answers are near-instant, and the interface stays responsive and memory is protected.":
    "les réponses en cache sont quasi instantanées, l'interface reste réactive et la mémoire est protégée.",
  "company accounts already live in Active Directory.":
    "les comptes de l'entreprise existent déjà dans Active Directory.",
  "LDAP login (service bind, user search, user bind) with a mirrored Django user.":
    "connexion LDAP (bind de service, recherche de l'utilisateur, bind utilisateur) avec un utilisateur Django miroir.",
  "no local passwords to manage, and access is limited to company employees.":
    "aucun mot de passe local à gérer, et l'accès est limité aux employés de l'entreprise.",
  "users need to explore the data after the answer.":
    "les utilisateurs ont besoin d'explorer les données après la réponse.",
  "client-side filters, sorting, pagination, CSV/XLSX export and Chart.js analysis.":
    "filtres, tri et pagination côté client, export CSV/XLSX et analyse avec Chart.js.",
  "once the data is loaded, interaction is instant without querying Oracle again.":
    "une fois les données chargées, l'interaction est instantanée sans réinterroger Oracle.",
  "Why MiniLM (all-MiniLM-L6-v2) for Finorix":
    "Pourquoi MiniLM (all-MiniLM-L6-v2) pour Finorix",
  "Light and fast. It's a compact model (6 layers, 384-dimension vectors) that runs on CPU, which suits an internal VM with no GPU.":
    "Léger et rapide. C'est un modèle compact (6 couches, vecteurs de dimension 384) qui tourne sur CPU, ce qui convient à une VM interne sans GPU.",
  "Built for sentence similarity. Sentence Transformers models are trained so that sentences with the same meaning get close vectors, which is exactly the matching you need (\"rents of active deals\" ≈ \"ongoing deals with amount\").":
    "Conçu pour la similarité de phrases. Les modèles Sentence Transformers sont entraînés pour que des phrases de même sens obtiennent des vecteurs proches, ce qui est exactement la correspondance recherchée (« loyers des affaires actives » ≈ « affaires en cours avec montant »).",
  "Small corpus. With ~41 reports, a larger model (MPNet, E5-large) would add CPU and RAM cost for a small gain.":
    "Petit corpus. Avec ~41 rapports, un modèle plus grand (MPNet, E5-large) ajouterait un coût CPU et RAM pour un faible gain.",
  "Why cosine similarity":
    "Pourquoi la similarité cosinus",
  "Cosine similarity compares the direction of two vectors, not their length. For text embeddings, direction carries the meaning, so it's the natural measure.":
    "La similarité cosinus compare la direction de deux vecteurs, pas leur longueur. Pour les embeddings de texte, la direction porte le sens : c'est donc la mesure naturelle.",
  "Meaning, not magnitude. Two sentences with the same meaning should be close even if the vector lengths differ because of the wording. Cosine ignores the norm; L2 (Euclidean) distance doesn't.":
    "Le sens, pas la magnitude. Deux phrases de même sens doivent être proches même si la longueur des vecteurs diffère à cause de la formulation. Le cosinus ignore la norme ; la distance L2 (euclidienne) non.",
  "It's the standard for Sentence Transformers. These models are trained and evaluated with cosine similarity (or the dot product on normalized vectors), so it matches how MiniLM was built.":
    "C'est le standard pour Sentence Transformers. Ces modèles sont entraînés et évalués avec la similarité cosinus (ou le produit scalaire sur des vecteurs normalisés), ce qui correspond à la façon dont MiniLM a été conçu.",
  "It's easy to read. The score is close to 1 for similar sentences and lower for different ones, which makes it practical for a future confidence threshold.":
    "Elle est facile à lire. Le score est proche de 1 pour des phrases similaires et plus bas pour des phrases différentes, ce qui la rend pratique pour un futur seuil de confiance.",
  "Finorix report routing pipeline":
    "Pipeline de routage des rapports Finorix",
};
