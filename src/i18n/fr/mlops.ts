import type { Dictionary } from "@/i18n";
import { common } from "./common";

// French texts of this page, keyed by the English text shown in the route file.
export const fr: Dictionary = {
  ...common,
  "Customer Churn Prediction, an end-to-end MLOps pipeline":
    "Prédiction du churn client, un pipeline MLOps de bout en bout",
  "Academic project · MLOps (ESPRIT)":
    "Projet académique · MLOps (ESPRIT)",
  "October – November 2026":
    "Octobre – novembre 2026",
  "The model":
    "Le modèle",
  "Code quality & testing":
    "Qualité du code et tests",
  "What this demonstrates":
    "Ce que ce projet démontre",
  "A full MLOps system that predicts bank customer churn, from data preparation and model training to API serving, orchestration, experiment tracking, containerization, and monitoring.":
    "Un système MLOps complet qui prédit le churn des clients d'une banque, de la préparation des données et l'entraînement du modèle jusqu'au service par API, l'orchestration, le suivi des expériences, la conteneurisation et la supervision.",
  "Built as part of an Advanced ML Engineering & Operations curriculum (ESPRIT).":
    "Réalisé dans le cadre d'un cursus Advanced ML Engineering & Operations (ESPRIT).",
  "Status: educational MLOps project focused on the full lifecycle (train → serve → orchestrate → track → monitor). Not intended as a hardened production service.":
    "Statut : projet MLOps pédagogique centré sur le cycle de vie complet (entraîner → servir → orchestrer → suivre → superviser). Il n'est pas conçu comme un service de production durci.",
  "This project turns a classic churn classification problem into a complete ML lifecycle.":
    "Ce projet transforme un problème classique de classification du churn en un cycle de vie ML complet.",
  "Model":
    "Modèle",
  "Train and evaluate a Random Forest classifier on the Churn_Modelling dataset.":
    "Entraîner et évaluer un classifieur Random Forest sur le jeu de données Churn_Modelling.",
  "Serving":
    "Service",
  "Serve predictions through a FastAPI REST API.":
    "Servir les prédictions via une API REST FastAPI.",
  "Orchestration":
    "Orchestration",
  "Orchestrate training, testing, and deployment with Prefect.":
    "Orchestrer l'entraînement, les tests et le déploiement avec Prefect.",
  "Experiment tracking":
    "Suivi des expériences",
  "Track experiments, parameters, and artifacts with MLflow.":
    "Suivre les expériences, les paramètres et les artefacts avec MLflow.",
  "Containerization":
    "Conteneurisation",
  "Containerize the API with Docker.":
    "Conteneuriser l'API avec Docker.",
  "Monitoring":
    "Supervision",
  "Monitor model metrics with Elasticsearch + Kibana.":
    "Superviser les métriques du modèle avec Elasticsearch + Kibana.",
  "Key features":
    "Fonctionnalités clés",
  "From the dataset to the model pipeline, then to the FastAPI service running in a Docker container, with Prefect, MLflow and Elasticsearch → Kibana around it.":
    "Du jeu de données au pipeline du modèle, puis au service FastAPI exécuté dans un conteneur Docker, avec Prefect, MLflow et Elasticsearch → Kibana autour.",
  "Algorithm: RandomForestClassifier (scikit-learn ensemble).":
    "Algorithme : RandomForestClassifier (ensemble scikit-learn).",
  "Dataset: Churn_Modelling.csv, 10,000 bank customers, 14 raw columns. The target is Exited (1 = churned, 0 = stayed).":
    "Jeu de données : Churn_Modelling.csv, 10 000 clients bancaires, 14 colonnes brutes. La cible est Exited (1 = parti, 0 = resté).",
  "Preprocessing":
    "Prétraitement",
  "Input features used by the model":
    "Variables d'entrée utilisées par le modèle",
  "Configurable hyperparameters (via CLI / API /retrain)":
    "Hyperparamètres configurables (via CLI / API /retrain)",
  "Evaluation":
    "Évaluation",
  "Accuracy, classification report, and confusion matrix. The trained model is serialized to classifier.joblib and can be logged as an MLflow artifact.":
    "Exactitude (accuracy), rapport de classification et matrice de confusion. Le modèle entraîné est sérialisé dans classifier.joblib et peut être enregistré comme artefact MLflow.",
  "Quality gates are integrated into the Prefect orchestration flow so formatting, linting, security, and tests run before training and serving.":
    "Les contrôles qualité sont intégrés au flux d'orchestration Prefect : formatage, lint, sécurité et tests s'exécutent avant l'entraînement et le service.",
  "pytest coverage (test_model.py)":
    "Couverture pytest (test_model.py)",
  "checks that prepare_data() returns non-empty train/test sets":
    "vérifie que prepare_data() renvoie des jeux train/test non vides",
  "verifies that train_model() successfully fits a Random Forest":
    "vérifie que train_model() entraîne correctement un Random Forest",
  "asserts that predictions match the test-set length":
    "vérifie que les prédictions ont la même longueur que le jeu de test",
  "Together, these tools enforce a basic CI-style quality loop: format → lint → security scan → unit tests → train / deploy.":
    "Ensemble, ces outils imposent une boucle qualité de type CI : formatage → lint → analyse de sécurité → tests unitaires → entraînement / déploiement.",
  "API highlights":
    "Points clés de l'API",
  "Modular ML pipeline: preprocessing, train/test split, training, evaluation, and model serialization":
    "Pipeline ML modulaire : prétraitement, séparation train/test, entraînement, évaluation et sérialisation du modèle",
  "CLI to train or evaluate the model in one command":
    "CLI pour entraîner ou évaluer le modèle en une seule commande",
  "REST endpoints for real-time prediction (POST /predict) and on-demand retraining (POST /retrain)":
    "Endpoints REST pour la prédiction en temps réel (POST /predict) et le réentraînement à la demande (POST /retrain)",
  "Prefect flows for code quality checks, tests, training, evaluation, and API launch":
    "Flows Prefect pour les contrôles de qualité du code, les tests, l'entraînement, l'évaluation et le lancement de l'API",
  "Optional MLflow experiment tracking":
    "Suivi optionnel des expériences avec MLflow",
  "Optional metric logging to Elasticsearch with Kibana dashboards":
    "Envoi optionnel des métriques vers Elasticsearch avec des tableaux de bord Kibana",
  "Dockerized API for reproducible deployment":
    "API dockerisée pour un déploiement reproductible",
  "Drop non-predictive identifiers: RowNumber, CustomerId, Surname, Geography":
    "Suppression des identifiants non prédictifs : RowNumber, CustomerId, Surname, Geography",
  "Encode Gender with LabelEncoder (Female → 0, Male → 1)":
    "Encodage de Gender avec LabelEncoder (Female → 0, Male → 1)",
  "80/20 train/test split (random_state=1)":
    "Séparation train/test 80/20 (random_state=1)",
  "Feature scaling with StandardScaler":
    "Mise à l'échelle des variables avec StandardScaler",
  "n_estimators (default: 100)":
    "n_estimators (par défaut : 100)",
  "max_depth (default: None)":
    "max_depth (par défaut : None)",
  "random_state (default: 42)":
    "random_state (par défaut : 42)",
  "Quality tools":
    "Outils de qualité",
  "Role in this project":
    "Rôle dans ce projet",
  "Auto-formats Python source for a consistent style":
    "Formate automatiquement le code Python pour un style cohérent",
  "Static analysis for style issues, unused imports, and common bugs":
    "Analyse statique des problèmes de style, des imports inutilisés et des bugs courants",
  "Security scanner that flags risky patterns (e.g. unsafe calls, hard-coded secrets)":
    "Scanner de sécurité qui signale les motifs risqués (ex. appels dangereux, secrets codés en dur)",
  "Automated unit tests for the ML pipeline":
    "Tests unitaires automatisés pour le pipeline ML",
  "health / welcome":
    "état de santé / accueil",
  "churn prediction from customer features (credit score, age, tenure, balance, products, activity, salary, etc.)":
    "prédiction du churn à partir des caractéristiques du client (score de crédit, âge, ancienneté, solde, produits, activité, salaire, etc.)",
  "trigger model retraining with configurable hyperparameters":
    "déclenche le réentraînement du modèle avec des hyperparamètres configurables",
  "Interactive docs":
    "Documentation interactive",
  "End-to-end MLOps thinking beyond a notebook":
    "Une approche MLOps de bout en bout, au-delà du notebook",
  "Classical ML for binary churn classification with a Random Forest":
    "ML classique pour la classification binaire du churn avec un Random Forest",
  "Production-minded API design for model serving and retraining":
    "Une conception d'API pensée pour la production, pour servir et réentraîner le modèle",
  "Workflow orchestration and reproducible pipelines":
    "Orchestration de workflows et pipelines reproductibles",
  "Automated quality gates (pytest, Flake8, Bandit, Black)":
    "Contrôles qualité automatisés (pytest, Flake8, Bandit, Black)",
  "Experiment tracking and operational monitoring":
    "Suivi des expériences et supervision opérationnelle",
  "Container-based deployment practices":
    "Pratiques de déploiement par conteneurs",
  "Tech stack":
    "Stack technique",
  "Layer":
    "Couche",
  "Tools":
    "Outils",
  "Experiment Tracking":
    "Suivi des expériences",
  "Quality":
    "Qualité",
};
