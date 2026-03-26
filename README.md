# Quiz Builder — UA2

Projet React réalisé dans le cadre du cours de Programmation Web avancée (Semestre 4).

L'application permet de répondre à un quiz de 25 questions sur des sujets variés : culture générale, sciences, programmation, histoire et sport. À la fin, on voit son score avec le détail de chaque réponse.

## Lancer le projet

```bash
npm install
npm run dev
```

Ouvre ensuite `http://localhost:5173` dans le navigateur.

---

## Ce qui a été fait

### Améliorations obligatoires

1. **Identifiants uniques** — utilisation de `crypto.randomUUID()` à la place de `Date.now()` pour éviter les collisions
2. **Hook personnalisé `useTimer`** — la logique du timer a été extraite dans `src/hooks/useTimer.js` pour garder `App.jsx` propre
3. **Validation JSON** — un utilitaire `validateQuiz.js` vérifie la structure des données avant de les utiliser
4. **Hook `useLocalStorage`** — abstraction de la persistance dans le localStorage avec gestion des erreurs

### Fonctionnalités optionnelles

1. **Thème sombre / clair** — bouton dans le header, le choix est sauvegardé dans le localStorage
2. **Minuterie personnalisable** — choix entre 3 min, 5 min, 10 min ou sans limite avant de commencer
3. **Niveaux de difficulté** — chaque question a un niveau (Facile / Moyen / Difficile) affiché avec un badge coloré
4. **Catégories** — chaque question appartient à une catégorie affichée pendant le quiz

### Bonus

- Formulaire de questions avec **react-hook-form** (`QuestionForm.jsx`)
- Formulaire non contrôlé avec `useRef` (`QuizForm.jsx`)
- Barre de progression en temps réel
- Détail complet des réponses dans le tableau des scores

---

## Structure du projet

```
src/
├── App.jsx
├── data/
│   └── quizData.js          — 25 questions pré-enregistrées
├── components/
│   ├── QuizPlayer.jsx        — interface de réponse
│   ├── ScoreBoard.jsx        — résultats et score
│   ├── QuestionForm.jsx      — formulaire react-hook-form
│   ├── QuestionList.jsx      — liste avec filtres
│   └── QuizForm.jsx          — formulaire non contrôlé
├── hooks/
│   ├── useTimer.js
│   ├── useLocalStorage.js
│   └── useTheme.js
└── utils/
    ├── helpers.js
    └── validateQuiz.js
```

---

## Technologies utilisées

- React 18 + Vite
- react-hook-form
- CSS3 avec variables et thème sombre/clair
