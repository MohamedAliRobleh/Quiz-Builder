import { useRef, useState } from 'react'

/**
 * QuizForm - Formulaire non-contrôlé pour le titre du quiz
 * Utilise useRef pour lire la valeur au soumission
 * 
 * @param {string} quizTitle - Titre actuel du quiz
 * @param {function} onSetTitle - Callback quand le titre est défini
 */
function QuizForm({ quizTitle, onSetTitle }) {
  const titleRef = useRef(null)
  const [hasSetTitle, setHasSetTitle] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    const titre = titleRef.current.value.trim()
    
    if (!titre) {
      alert('Veuillez entrer un titre pour votre quiz')
      return
    }
    
    onSetTitle(titre)
    setHasSetTitle(true)
    titleRef.current.value = '' // Réinitialise le champ après soumission
  }

  return (
    <section className="quiz-form-section">
      <div className="quiz-form-card">
        <h2>Créer un nouveau quiz</h2>
        
        {hasSetTitle && quizTitle && (
          <div className="quiz-title-display">
            <p>Titre du quiz: <strong>{quizTitle}</strong></p>
            <button 
              className="edit-title-btn"
              onClick={() => setHasSetTitle(false)}
            >
              Modifier le titre
            </button>
          </div>
        )}
        
        {!hasSetTitle && (
          <form onSubmit={handleSubmit} className="quiz-form">
            <div className="form-group">
              <label htmlFor="quiz-title">Titre du Quiz</label>
              <input
                ref={titleRef}
                id="quiz-title"
                type="text"
                placeholder="ex: Quiz JavaScript Avancé"
                defaultValue={quizTitle}
              />
              <small>Format: formulaire non-contrôlé avec useRef</small>
            </div>
            <button type="submit" className="btn-primary">
              Définir le titre
            </button>
          </form>
        )}
      </div>
    </section>
  )
}

export default QuizForm
