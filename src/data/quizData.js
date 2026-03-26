const quizData = {
  titre: "Quiz Général — Culture, Sciences & Programmation",
  questions: [
    // ===== CULTURE GÉNÉRALE =====
    {
      id: "cg-01",
      texte: "Quelle est la capitale de l'Australie ?",
      choix: ["Sydney", "Melbourne", "Canberra", "Brisbane"],
      bonneReponse: "Canberra",
      categorie: "Géographie",
      difficulte: "moyen"
    },
    {
      id: "cg-02",
      texte: "En quelle année a eu lieu la Révolution française ?",
      choix: ["1776", "1789", "1804", "1815"],
      bonneReponse: "1789",
      categorie: "Histoire",
      difficulte: "facile"
    },
    {
      id: "cg-03",
      texte: "Qui a peint la Joconde ?",
      choix: ["Michel-Ange", "Raphaël", "Léonard de Vinci", "Botticelli"],
      bonneReponse: "Léonard de Vinci",
      categorie: "Culture générale",
      difficulte: "facile"
    },
    {
      id: "cg-04",
      texte: "Combien de pays composent l'Union européenne en 2024 ?",
      choix: ["25", "27", "29", "31"],
      bonneReponse: "27",
      categorie: "Culture générale",
      difficulte: "moyen"
    },
    {
      id: "cg-05",
      texte: "Quel est le plus grand océan du monde ?",
      choix: ["Océan Atlantique", "Océan Indien", "Océan Arctique", "Océan Pacifique"],
      bonneReponse: "Océan Pacifique",
      categorie: "Géographie",
      difficulte: "facile"
    },
    {
      id: "cg-06",
      texte: "Quelle est la monnaie officielle du Japon ?",
      choix: ["Yuan", "Won", "Yen", "Baht"],
      bonneReponse: "Yen",
      categorie: "Culture générale",
      difficulte: "facile"
    },
    {
      id: "cg-07",
      texte: "Combien de cordes a une guitare classique ?",
      choix: ["4", "5", "6", "8"],
      bonneReponse: "6",
      categorie: "Culture générale",
      difficulte: "facile"
    },

    // ===== SCIENCES =====
    {
      id: "sc-01",
      texte: "Quelle est la formule chimique de l'eau ?",
      choix: ["CO2", "H2O", "NaCl", "O2"],
      bonneReponse: "H2O",
      categorie: "Sciences",
      difficulte: "facile"
    },
    {
      id: "sc-02",
      texte: "Quelle planète est la plus proche du Soleil ?",
      choix: ["Vénus", "Mars", "Mercure", "Terre"],
      bonneReponse: "Mercure",
      categorie: "Sciences",
      difficulte: "facile"
    },
    {
      id: "sc-03",
      texte: "À quelle vitesse (environ) la lumière se déplace-t-elle dans le vide ?",
      choix: ["150 000 km/s", "300 000 km/s", "450 000 km/s", "1 000 000 km/s"],
      bonneReponse: "300 000 km/s",
      categorie: "Sciences",
      difficulte: "moyen"
    },
    {
      id: "sc-04",
      texte: "Quel gaz les plantes absorbent-elles lors de la photosynthèse ?",
      choix: ["Oxygène", "Azote", "Dioxyde de carbone", "Hydrogène"],
      bonneReponse: "Dioxyde de carbone",
      categorie: "Sciences",
      difficulte: "facile"
    },
    {
      id: "sc-05",
      texte: "Quel est le symbole chimique de l'or ?",
      choix: ["Or", "Go", "Au", "Ag"],
      bonneReponse: "Au",
      categorie: "Sciences",
      difficulte: "moyen"
    },

    // ===== PROGRAMMATION =====
    {
      id: "prog-01",
      texte: "Quel hook React permet de gérer l'état d'un composant ?",
      choix: ["useEffect", "useRef", "useState", "useContext"],
      bonneReponse: "useState",
      categorie: "Programmation",
      difficulte: "facile"
    },
    {
      id: "prog-02",
      texte: "Que signifie l'acronyme HTML ?",
      choix: [
        "HyperText Markup Language",
        "HighText Machine Language",
        "HyperText and links Markup Language",
        "HyperTool Markup Language"
      ],
      bonneReponse: "HyperText Markup Language",
      categorie: "Programmation",
      difficulte: "facile"
    },
    {
      id: "prog-03",
      texte: "Laquelle de ces méthodes JavaScript crée un nouveau tableau sans modifier l'original ?",
      choix: ["push()", "splice()", "map()", "sort()"],
      bonneReponse: "map()",
      categorie: "Programmation",
      difficulte: "moyen"
    },
    {
      id: "prog-04",
      texte: "Que fait le hook useEffect dans React ?",
      choix: [
        "Il gère l'état local du composant",
        "Il exécute du code après le rendu du composant",
        "Il crée une référence vers un élément DOM",
        "Il partage des données entre composants"
      ],
      bonneReponse: "Il exécute du code après le rendu du composant",
      categorie: "Programmation",
      difficulte: "moyen"
    },
    {
      id: "prog-05",
      texte: "Quel langage est principalement utilisé pour styliser les pages web ?",
      choix: ["HTML", "JavaScript", "CSS", "Python"],
      bonneReponse: "CSS",
      categorie: "Programmation",
      difficulte: "facile"
    },
    {
      id: "prog-06",
      texte: "Qu'est-ce que le DOM en développement web ?",
      choix: [
        "Un langage de programmation",
        "Une représentation en arbre de la page HTML",
        "Un serveur web",
        "Un framework JavaScript"
      ],
      bonneReponse: "Une représentation en arbre de la page HTML",
      categorie: "Programmation",
      difficulte: "moyen"
    },
    {
      id: "prog-07",
      texte: "Quel mot-clé JavaScript déclare une variable dont la valeur ne peut pas être réassignée ?",
      choix: ["let", "var", "const", "static"],
      bonneReponse: "const",
      categorie: "Programmation",
      difficulte: "facile"
    },

    // ===== HISTOIRE =====
    {
      id: "hi-01",
      texte: "En quelle année l'Homme a-t-il marché sur la Lune pour la première fois ?",
      choix: ["1965", "1967", "1969", "1972"],
      bonneReponse: "1969",
      categorie: "Histoire",
      difficulte: "facile"
    },
    {
      id: "hi-02",
      texte: "Qui était le premier président des États-Unis ?",
      choix: ["Abraham Lincoln", "Thomas Jefferson", "John Adams", "George Washington"],
      bonneReponse: "George Washington",
      categorie: "Histoire",
      difficulte: "facile"
    },
    {
      id: "hi-03",
      texte: "En quelle année le mur de Berlin est-il tombé ?",
      choix: ["1985", "1987", "1989", "1991"],
      bonneReponse: "1989",
      categorie: "Histoire",
      difficulte: "moyen"
    },

    // ===== SPORT =====
    {
      id: "sp-01",
      texte: "Combien de joueurs compose une équipe de football sur le terrain ?",
      choix: ["9", "10", "11", "12"],
      bonneReponse: "11",
      categorie: "Sport",
      difficulte: "facile"
    },
    {
      id: "sp-02",
      texte: "Quel pays a remporté la Coupe du Monde de football 2018 ?",
      choix: ["Brésil", "Allemagne", "France", "Argentine"],
      bonneReponse: "France",
      categorie: "Sport",
      difficulte: "moyen"
    },
    {
      id: "sp-03",
      texte: "Aux Jeux Olympiques, combien de médailles différentes sont décernées ?",
      choix: ["2", "3", "4", "5"],
      bonneReponse: "3",
      categorie: "Sport",
      difficulte: "facile"
    }
  ]
}

export default quizData
