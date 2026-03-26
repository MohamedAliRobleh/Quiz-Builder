/**
 * Valide la structure d'un quiz importé depuis un fichier JSON.
 * Retourne un objet { valid: boolean, errors: string[] }
 *
 * @param {unknown} data - Données parsées depuis le JSON
 * @returns {{ valid: boolean, errors: string[] }}
 */
function validateQuiz(data) {
  const errors = []

  if (!data || typeof data !== 'object' || Array.isArray(data)) {
    return { valid: false, errors: ['Le fichier ne contient pas un objet JSON valide.'] }
  }

  if (!data.titre || typeof data.titre !== 'string' || !data.titre.trim()) {
    errors.push('Le champ "titre" est manquant ou vide.')
  }

  if (!Array.isArray(data.questions)) {
    errors.push('Le champ "questions" doit être un tableau.')
    return { valid: false, errors }
  }

  if (data.questions.length === 0) {
    errors.push('Le quiz doit contenir au moins une question.')
  }

  data.questions.forEach((q, i) => {
    const num = i + 1

    if (!q.texte || typeof q.texte !== 'string' || !q.texte.trim()) {
      errors.push(`Question ${num} : le champ "texte" est manquant ou vide.`)
    }

    if (!Array.isArray(q.choix) || q.choix.length !== 4) {
      errors.push(`Question ${num} : "choix" doit être un tableau de 4 éléments.`)
    } else {
      q.choix.forEach((c, j) => {
        if (typeof c !== 'string' || !c.trim()) {
          errors.push(`Question ${num} : le choix ${['A', 'B', 'C', 'D'][j]} est vide.`)
        }
      })

      if (!q.bonneReponse || typeof q.bonneReponse !== 'string') {
        errors.push(`Question ${num} : le champ "bonneReponse" est manquant.`)
      } else if (!q.choix.includes(q.bonneReponse)) {
        errors.push(`Question ${num} : "bonneReponse" ne correspond à aucun des choix.`)
      }

      if (q.difficulte !== undefined && !['facile', 'moyen', 'difficile'].includes(q.difficulte)) {
        errors.push(`Question ${num} : "difficulte" doit être "facile", "moyen" ou "difficile".`)
      }

      if (q.categorie !== undefined && (typeof q.categorie !== 'string' || !q.categorie.trim())) {
        errors.push(`Question ${num} : "categorie" doit être une chaîne de caractères non vide.`)
      }
    }
  })

  return { valid: errors.length === 0, errors }
}

export default validateQuiz
