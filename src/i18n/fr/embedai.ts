import type { Dictionary } from "@/i18n";
import { common } from "./common";

// French texts of this page, keyed by the English text shown in the route file.
export const fr: Dictionary = {
  ...common,
  "EmbedAI, an intelligent assistant for STM32 code development and testing":
    "EmbedAI, un assistant intelligent pour le développement et le test de code STM32",
  "Academic project · ESPRIT with ACTIA Group":
    "Projet académique · ESPRIT avec ACTIA Group",
  "January – May 2025":
    "Janvier – mai 2025",
  "VS Code Extension":
    "Extension VS Code",
  "AI bug detection":
    "Détection de bugs par IA",
  "Static analysis":
    "Analyse statique",
  "Embedded unit testing":
    "Tests unitaires embarqués",
  "EmbedAI helps embedded developers write, analyze and validate their STM32 code faster, through a web application and a VS Code extension. I was in charge of AI-based bug detection, as well as automated code analysis and testing.":
    "EmbedAI aide les développeurs embarqués à écrire, analyser et valider leur code STM32 plus rapidement, grâce à une application web et une extension VS Code. J'étais responsable de la détection de bugs par IA, ainsi que de l'analyse et des tests automatisés du code.",
  "Architecture: 3 complementary building blocks":
    "Architecture : 3 briques complémentaires",
  "3 complementary building blocks":
    "3 briques complémentaires",
  "The same STM32 code goes through three blocks: the Bi-LSTM (buggy / clean), Clang / GCC with Clang-Tidy (exact errors), and Unity + CMock (unit tests with mocked hardware).":
    "Le même code STM32 passe par trois briques : le Bi-LSTM (buggy / clean), Clang / GCC avec Clang-Tidy (erreurs exactes), et Unity + CMock (tests unitaires avec matériel simulé).",
  "Question each block answers":
    "La question à laquelle répond chaque brique",
  "AI — Bi-LSTM":
    "IA — Bi-LSTM",
  "Does this code look buggy?":
    "Ce code semble-t-il bogué ?",
  "Does it compile? What are the exact errors (line, type)?":
    "Est-ce qu'il compile ? Quelles sont les erreurs exactes (ligne, type) ?",
  "Does it behave correctly, without a board plugged in?":
    "Se comporte-t-il correctement, sans carte branchée ?",
  "AI bug detection (Bi-LSTM)":
    "Détection de bugs par IA (Bi-LSTM)",
  "Binary classification of a C function: buggy (probably incorrect or vulnerable) or clean (probably correct). The model answers “is there a bug?”, not “which kind of error?”.":
    "Classification binaire d'une fonction C : buggy (probablement incorrecte ou vulnérable) ou clean (probablement correcte). Le modèle répond à « y a-t-il un bug ? », pas à « quel type d'erreur ? ».",
  "Data and preprocessing":
    "Données et prétraitement",
  "Model architecture":
    "Architecture du modèle",
  "The Bi-LSTM reads the code in both directions: the meaning of a token often depends on the context before and after it (for example, interpreting == in if (a == b)). The cost is about 2× that of a simple LSTM.":
    "Le Bi-LSTM lit le code dans les deux sens : le sens d'un token dépend souvent du contexte avant et après lui (par exemple, interpréter == dans if (a == b)). Le coût est d'environ 2× celui d'un LSTM simple.",
  "Training and improvement":
    "Entraînement et amélioration",
  "Integration":
    "Intégration",
  "Static analysis: GCC, Clang, Clang-Tidy":
    "Analyse statique : GCC, Clang, Clang-Tidy",
  "In the web application, the user writes or uploads STM32 code. The backend analyzes it with Clang and Clang-Tidy, while GCC remains the reference for the real STM32 toolchain (arm-none-eabi-gcc).":
    "Dans l'application web, l'utilisateur écrit ou importe du code STM32. Le backend l'analyse avec Clang et Clang-Tidy, tandis que GCC reste la référence pour la vraie chaîne de compilation STM32 (arm-none-eabi-gcc).",
  "Analysis tools":
    "Outils d'analyse",
  "Standard C/C++ compiler, STM32 cross-compilation":
    "Compilateur C/C++ standard, compilation croisée STM32",
  "LLVM compiler with very readable diagnostics (file, line, message)":
    "Compilateur LLVM aux diagnostics très lisibles (fichier, ligne, message)",
  "Static analysis: potential bugs, style, best practices":
    "Analyse statique : bugs potentiels, style, bonnes pratiques",
  "The result is a structured diagnostic that feeds the interface, a PDF report, error statistics and the analysis history:":
    "Le résultat est un diagnostic structuré qui alimente l'interface, un rapport PDF, les statistiques d'erreurs et l'historique des analyses :",
  "Structured diagnostic":
    "Diagnostic structuré",
  "Complementarity with AI":
    "Complémentarité avec l'IA",
  "Clang is deterministic and gives the exact error, but does not catch every logic bug; the Bi-LSTM learns bug patterns and reacts fast, but remains probabilistic.":
    "Clang est déterministe et donne l'erreur exacte, mais ne détecte pas tous les bugs de logique ; le Bi-LSTM apprend des motifs de bugs et réagit vite, mais reste probabiliste.",
  "Embedded unit testing: Unity and CMock":
    "Tests unitaires embarqués : Unity et CMock",
  "Testing every function on a real board is slow and costly. Tests therefore run on a PC (host), with the hardware simulated.":
    "Tester chaque fonction sur une vraie carte est lent et coûteux. Les tests s'exécutent donc sur un PC (hôte), avec le matériel simulé.",
  "unit testing framework for C (assertions, runner, PASS / FAIL result).":
    "framework de tests unitaires pour le C (assertions, runner, résultat PASS / FAIL).",
  "generates mocks from header files to simulate the STM32 HAL (for example HAL_GPIO_WritePin), with no board plugged in.":
    "génère des mocks à partir des fichiers d'en-tête pour simuler la HAL STM32 (par exemple HAL_GPIO_WritePin), sans carte branchée.",
  "compiles the code under test, the tests and the mocks into a binary run on the host machine.":
    "compile le code testé, les tests et les mocks en un binaire exécuté sur la machine hôte.",
  "Dataset of STM32 functions paired with their tests (columns: function code, description, test function) for test generation.":
    "Jeu de données de fonctions STM32 associées à leurs tests (colonnes : code de la fonction, description, fonction de test) pour la génération de tests.",
  "Example":
    "Exemple",
  "Testing the GPIO interrupt callback. The test calls HAL_GPIO_EXTI_Callback(GPIO_PIN_0) with the GPIO mocked, then checks that the button state has toggled.":
    "Test du callback d'interruption GPIO. Le test appelle HAL_GPIO_EXTI_Callback(GPIO_PIN_0) avec le GPIO simulé, puis vérifie que l'état du bouton a basculé.",
  "Diagram":
    "Diagramme",
  "Devign dataset (Hugging Face): C function source code with a label of 1 (buggy) or 0 (clean).":
    "Jeu de données Devign (Hugging Face) : code source de fonctions C avec une étiquette 1 (buggy) ou 0 (clean).",
  "Code tokenization (words and symbols { } ( ) ; ,), a vocabulary of about 10,000 tokens with <PAD> and <UNK>, and sequences truncated or padded to 256 tokens.":
    "Tokenisation du code (mots et symboles { } ( ) ; ,), un vocabulaire d'environ 10 000 tokens avec <PAD> et <UNK>, et des séquences tronquées ou complétées à 256 tokens.",
  "Trained from scratch (no pre-trained model): BCELoss, Adam optimizer, learning rate 1e-3, batch size 64, about 20 epochs.":
    "Entraîné à partir de zéro (sans modèle pré-entraîné) : BCELoss, optimiseur Adam, taux d'apprentissage 1e-3, taille de batch 64, environ 20 époques.",
  "Improvements: grid search (learning rate × batch size), early stopping (patience 5), oversampling to balance buggy / clean classes.":
    "Améliorations : grid search (taux d'apprentissage × taille de batch), early stopping (patience 5), sur-échantillonnage pour équilibrer les classes buggy / clean.",
  "Evaluation: precision, recall, F1, confusion matrix and ROC-AUC. The model reaches 80% accuracy: it is a helper signal, not a formal proof.":
    "Évaluation : précision, rappel, F1, matrice de confusion et ROC-AUC. Le modèle atteint 80 % d'exactitude : c'est un signal d'aide, pas une preuve formelle.",
  "FastAPI API: POST /predict receives the code and returns buggy or clean.":
    "API FastAPI : POST /predict reçoit le code et renvoie buggy ou clean.",
  "VS Code extension: the developer selects code, runs the detection command and sees the verdict directly in the editor.":
    "Extension VS Code : le développeur sélectionne du code, lance la commande de détection et voit le verdict directement dans l'éditeur.",
};
