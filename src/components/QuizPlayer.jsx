import { useMemo } from 'react'
import { LETTRES, capitalize, formatTime } from '../utils/helpers'

function QuizPlayer({ quiz, userAnswers, onAnswerChange, onSubmit, onCancel, timeLeft, timerDuration }) {
  const totalQuestions = quiz.questions.length
  const answeredQuestions = useMemo(() => Object.keys(userAnswers).length, [userAnswers])
  const progressPercent = (answeredQuestions / totalQuestions) * 100

  const handleSubmit = (e) => {
    e.preventDefault()
    if (answeredQuestions < totalQuestions) {
      alert(`Veuillez répondre à toutes les questions (${answeredQuestions}/${totalQuestions})`)
      return
    }
    onSubmit()
  }

  return (
    <div className="quiz-player-container">
      <div className="quiz-player-header">
        <h2>{quiz.titre}</h2>
        {timerDuration > 0 && (
          <div className="time-info">Temps restant : {formatTime(timeLeft)}</div>
        )}
        <div className="progress">
          <span className="progress-text">
            Progression : {answeredQuestions} / {totalQuestions}
          </span>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${progressPercent}%` }} />
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="quiz-form-player">
        {quiz.questions.map((question, index) => {
          const difficulte = question.difficulte || 'moyen'
          return (
            <div key={question.id} className="question-player-card">
              <div className="question-number">
                Question {index + 1} / {totalQuestions}
                <span className={`difficulty-badge difficulty-${difficulte}`}>
                  {capitalize(difficulte)}
                </span>
                <span className="category-badge">{question.categorie || 'Général'}</span>
              </div>
              <h3>{question.texte}</h3>

              <div className="radio-answers-group">
                {question.choix.map((choix, choixIndex) => (
                  <div key={choixIndex} className="answer-option">
                    <input
                      id={`q${question.id}-${choixIndex}`}
                      type="radio"
                      name={`question-${question.id}`}
                      value={choix}
                      checked={userAnswers[question.id] === choix}
                      onChange={() => onAnswerChange(question.id, choix)}
                    />
                    <label htmlFor={`q${question.id}-${choixIndex}`}>
                      <span className="letter">{LETTRES[choixIndex]}</span>
                      <span className="text">{choix}</span>
                    </label>
                  </div>
                ))}
              </div>
            </div>
          )
        })}

        <div className="quiz-player-actions">
          <button type="button" className="btn-secondary" onClick={onCancel}>
            ← Recommencer
          </button>
          <button
            type="submit"
            className="btn-primary"
            disabled={answeredQuestions < totalQuestions}
          >
            Valider le quiz ({answeredQuestions}/{totalQuestions})
          </button>
        </div>
      </form>
    </div>
  )
}

export default QuizPlayer
