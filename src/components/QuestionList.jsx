import { useState } from 'react'

/**
 * QuestionList - Affiche la liste des questions en mode aperçu
 * Chaque question est rendue avec map() et une clé unique
 *
 * @param {array} questions - Liste des questions
 * @param {function} onDeleteQuestion - Callback pour supprimer une question
 * @param {boolean} inCreationMode - Si en mode création ou lecture
 */
function QuestionList({ questions, onDeleteQuestion, onEditQuestion, inCreationMode }) {
  const [filtre, setFiltre] = useState('tous')
  const [filtreCategorie, setFiltreCategorie] = useState('toutes')

  if (!questions || questions.length === 0) {
    return null
  }

  const categories = ['toutes', ...new Set(questions.map(q => q.categorie || 'Général'))]

  const questionsFiltrees = questions
    .filter(q => filtre === 'tous' || (q.difficulte || 'moyen') === filtre)
    .filter(q => filtreCategorie === 'toutes' || (q.categorie || 'Général') === filtreCategorie)

  const lettres = ['A', 'B', 'C', 'D']

  return (
    <div className="questions-list">
      {inCreationMode && (
        <div className="filters-bar">
          <div className="difficulty-filter">
            <span className="filter-label">Difficulté :</span>
            {['tous', 'facile', 'moyen', 'difficile'].map(niveau => (
              <button
                key={niveau}
                type="button"
                className={`filter-btn ${filtre === niveau ? 'active' : ''} ${niveau !== 'tous' ? `difficulty-${niveau}` : ''}`}
                onClick={() => setFiltre(niveau)}
              >
                {niveau.charAt(0).toUpperCase() + niveau.slice(1)}
                {niveau !== 'tous' && (
                  <span className="filter-count">
                    {questions.filter(q => (q.difficulte || 'moyen') === niveau).length}
                  </span>
                )}
              </button>
            ))}
          </div>

          <div className="category-filter">
            <span className="filter-label">Catégorie :</span>
            {categories.map(cat => (
              <button
                key={cat}
                type="button"
                className={`filter-btn ${filtreCategorie === cat ? 'active' : ''}`}
                onClick={() => setFiltreCategorie(cat)}
              >
                {cat.charAt(0).toUpperCase() + cat.slice(1)}
                {cat !== 'toutes' && (
                  <span className="filter-count">
                    {questions.filter(q => (q.categorie || 'Général') === cat).length}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>
      )}

      {questionsFiltrees.length === 0 && (
        <p className="filter-empty">Aucune question ne correspond aux filtres sélectionnés.</p>
      )}
      {questionsFiltrees.map((question) => (
        <div key={question.id} className="question-card">
          <div className="question-header">
            <h3>Question {questions.indexOf(question) + 1}</h3>
            <span className={`difficulty-badge difficulty-${question.difficulte || 'moyen'}`}>
              {(question.difficulte || 'moyen').charAt(0).toUpperCase() + (question.difficulte || 'moyen').slice(1)}
            </span>
            <span className="category-badge">
              {question.categorie || 'Général'}
            </span>
            <span className="status-pill">
              {inCreationMode ? 'En création' : 'Question publiée'}
            </span>
            {inCreationMode && (
              <>
                <button
                  className="btn-secondary"
                  onClick={() => onEditQuestion && onEditQuestion(question.id)}
                  title="Modifier cette question"
                >
                  Modifier
                </button>
                <button
                  className="btn-delete"
                  onClick={() => onDeleteQuestion(question.id)}
                  title="Supprimer cette question"
                >
                  Supprimer
                </button>
              </>
            )}
          </div>

          <p className="question-text">{question.texte}</p>

          <div className="choices-display">
            {question.choix.map((choix, index) => (
              <div key={index} className="choice-item">
                <span className="choice-letter">{lettres[index]}</span>
                <span className="choice-text">{choix}</span>
              </div>
            ))}
          </div>

          {inCreationMode && (
            <div className="correct-answer-hint">
              <small>Bonne réponse: {question.bonneReponse}</small>
            </div>
          )}
        </div>
      ))}
    </div>
  )
}

export default QuestionList
