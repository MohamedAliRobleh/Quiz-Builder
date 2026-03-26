import { useEffect } from 'react'
import { useForm } from 'react-hook-form'

/**
 * QuestionForm - Formulaire de création/édition de questions
 * Utilise react-hook-form (Version 4 — formulaire avec librairie)
 *
 * Avantages par rapport au formulaire contrôlé manuel :
 * - Validation déclarative directement sur register()
 * - Pas de gestion manuelle des erreurs (useState)
 * - reset() intégré pour réinitialiser le formulaire
 * - watch() pour observer les valeurs en temps réel
 *
 * @param {function} onAddQuestion       - Callback quand une question est ajoutée
 * @param {function} onUpdateQuestion    - Callback quand une question est modifiée
 * @param {object|null} editingQuestion  - Question en cours d'édition
 * @param {function} onCancelEdit        - Annule l'édition
 * @param {string[]} existingCategories  - Catégories déjà utilisées (pour le datalist)
 */
function QuestionForm({ onAddQuestion, onUpdateQuestion, editingQuestion, onCancelEdit, existingCategories = [] }) {
  const {
    register,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { errors }
  } = useForm({
    defaultValues: {
      texte: '',
      choix: ['', '', '', ''],
      bonneReponse: '',
      difficulte: 'moyen',
      categorie: 'Général'
    }
  })

  // Observe les choix en temps réel pour les radios "Bonne réponse"
  const watchChoix = watch('choix', ['', '', '', ''])
  const watchDifficulte = watch('difficulte', 'moyen')

  // Pré-remplit le formulaire quand on édite une question existante
  useEffect(() => {
    if (editingQuestion) {
      reset({
        texte: editingQuestion.texte,
        choix: editingQuestion.choix,
        bonneReponse: editingQuestion.bonneReponse,
        difficulte: editingQuestion.difficulte || 'moyen',
        categorie: editingQuestion.categorie || 'Général'
      })
    }
  }, [editingQuestion, reset])

  const onSubmit = (data) => {
    const questionPayload = {
      texte: data.texte.trim(),
      choix: data.choix.map(c => c.trim()),
      bonneReponse: data.bonneReponse,
      difficulte: data.difficulte,
      categorie: (data.categorie || 'Général').trim()
    }

    if (editingQuestion && onUpdateQuestion) {
      onUpdateQuestion({ ...editingQuestion, ...questionPayload })
    } else {
      onAddQuestion(questionPayload)
      reset({
        texte: '',
        choix: ['', '', '', ''],
        bonneReponse: '',
        difficulte: 'moyen',
        categorie: 'Général'
      })
    }
  }

  const lettres = ['A', 'B', 'C', 'D']
  const DEFAULT_CATEGORIES = ['Général', 'Mathématiques', 'Sciences', 'Histoire', 'Géographie', 'Sport', 'Culture', 'Technologie']

  return (
    <section className="question-form-section">
      <div className="question-form-card">
        <h2>{editingQuestion ? 'Modifier la question' : 'Ajouter une question'}</h2>

        <form onSubmit={handleSubmit(onSubmit)} className="question-form">

          {/* Texte de la question */}
          <div className="form-group">
            <label htmlFor="question-text">Texte de la question *</label>
            <textarea
              id="question-text"
              rows="3"
              placeholder="Entrez votre question ici..."
              {...register('texte', {
                required: 'La question est requise',
                minLength: { value: 5, message: 'La question doit contenir au moins 5 caractères' }
              })}
            />
            {errors.texte && <span className="error">{errors.texte.message}</span>}
            <small>Minimum 5 caractères</small>
          </div>

          {/* Choix A, B, C, D */}
          <div className="form-group choices-grid">
            <label>Choix *</label>
            {lettres.map((lettre, index) => (
              <div key={index} className="choice-input">
                <label htmlFor={`choice-${index}`}>Choix {lettre}</label>
                <input
                  id={`choice-${index}`}
                  type="text"
                  placeholder={`Réponse option ${lettre}`}
                  {...register(`choix.${index}`, {
                    required: `Le choix ${lettre} est requis`
                  })}
                />
                {errors.choix?.[index] && (
                  <span className="error">{errors.choix[index].message}</span>
                )}
              </div>
            ))}
          </div>

          {/* Catégorie */}
          <div className="form-group">
            <label htmlFor="question-categorie">Catégorie</label>
            <input
              id="question-categorie"
              type="text"
              list="categories-list"
              placeholder="Ex: Histoire, Sciences, Sport..."
              {...register('categorie')}
            />
            <datalist id="categories-list">
              {DEFAULT_CATEGORIES.map(cat => (
                <option key={cat} value={cat} />
              ))}
              {existingCategories
                .filter(cat => !DEFAULT_CATEGORIES.includes(cat))
                .map(cat => (
                  <option key={cat} value={cat} />
                ))}
            </datalist>
          </div>

          {/* Difficulté — géré via setValue car c'est un groupe de boutons */}
          <div className="form-group">
            <label>Difficulté</label>
            <div className="difficulty-selector">
              {['facile', 'moyen', 'difficile'].map(niveau => (
                <button
                  key={niveau}
                  type="button"
                  className={`difficulty-btn difficulty-${niveau} ${watchDifficulte === niveau ? 'active' : ''}`}
                  onClick={() => setValue('difficulte', niveau)}
                >
                  {niveau.charAt(0).toUpperCase() + niveau.slice(1)}
                </button>
              ))}
            </div>
            <input type="hidden" {...register('difficulte')} />
          </div>

          {/* Bonne réponse — radio dynamique basé sur les choix saisis */}
          <div className="form-group">
            <label>Bonne réponse *</label>
            <div className="radio-group">
              {lettres.map((lettre, index) => (
                <div key={index} className="radio-item">
                  <input
                    id={`answer-${index}`}
                    type="radio"
                    value={watchChoix[index]}
                    {...register('bonneReponse', {
                      required: 'Sélectionnez la bonne réponse'
                    })}
                  />
                  <label htmlFor={`answer-${index}`}>{lettre}</label>
                </div>
              ))}
            </div>
            {errors.bonneReponse && (
              <span className="error">{errors.bonneReponse.message}</span>
            )}
          </div>

          {/* Actions */}
          <div className="form-actions">
            <button type="submit" className="btn-primary">
              {editingQuestion ? 'Mettre à jour' : 'Ajouter la question'}
            </button>
            {editingQuestion && (
              <button type="button" className="btn-secondary" onClick={onCancelEdit}>
                Annuler
              </button>
            )}
          </div>

        </form>
      </div>
    </section>
  )
}

export default QuestionForm
