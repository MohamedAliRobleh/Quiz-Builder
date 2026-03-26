import { useMemo } from 'react'
import { LETTRES } from '../utils/helpers'

const MESSAGES = [
  { min: 100, text: 'Excellent ! Vous avez une maîtrise parfaite !'        },
  { min: 80,  text: 'Bravo ! Vous avez bien réussi ce quiz !'              },
  { min: 60,  text: 'Pas mal ! Continuez vos efforts pour vous améliorer.' },
  { min: 40,  text: 'Vous pouvez faire mieux. Réessayez pour progresser !' },
  { min: 0,   text: 'Prenez du temps pour réviser et réessayez bientôt !'  },
]

function ScoreBoard({ quiz, userAnswers, onRestart }) {
  const { results, correctCount } = useMemo(() => {
    return quiz.questions.reduce(
      (acc, question) => {
        const isCorrect = userAnswers[question.id] === question.bonneReponse
        acc.results.push({
          id: question.id,
          texte: question.texte,
          reponseUtilisateur: userAnswers[question.id],
          bonneReponse: question.bonneReponse,
          isCorrect,
          choix: question.choix,
        })
        if (isCorrect) acc.correctCount++
        return acc
      },
      { results: [], correctCount: 0 }
    )
  }, [quiz, userAnswers])

  const totalQuestions = quiz.questions.length
  const percentage = Math.round((correctCount / totalQuestions) * 100)
  const message = MESSAGES.find(m => percentage >= m.min).text

  return (
    <div className="scoreboard-container">
      <div className="score-summary">
        <h2>Résultats du quiz</h2>
        <h3>{quiz.titre}</h3>
        <p className="status-pill status-info">Score calculé</p>

        <div className="score-display">
          <div className="score-circle">
            <span className="score-number">{correctCount}</span>
            <span className="score-total">/ {totalQuestions}</span>
          </div>
          <div className="score-info">
            <div className="percentage">
              <span className="percentage-number">{percentage}%</span>
            </div>
            <p className="motivational-message">{message}</p>
          </div>
        </div>
      </div>

      <section className="detailed-results">
        <h3>Détail des résultats</h3>
        {results.map((result, index) => (
          <div
            key={result.id}
            className={`result-card ${result.isCorrect ? 'correct' : 'incorrect'}`}
          >
            <div className="result-header">
              <span className="result-number">Question {index + 1}</span>
              <span className="result-status">{result.isCorrect ? 'Correct' : 'Incorrect'}</span>
            </div>

            <p className="result-question">{result.texte}</p>

            <div className="result-answer">
              <div className="your-answer">
                <strong>Votre réponse :</strong>
                <p>{result.reponseUtilisateur}</p>
              </div>
              {!result.isCorrect && (
                <div className="correct-answer">
                  <strong>Bonne réponse :</strong>
                  <p>{result.bonneReponse}</p>
                </div>
              )}
            </div>

            <div className="all-choices">
              {result.choix.map((choix, choixIndex) => {
                const isUserChoice    = choix === result.reponseUtilisateur
                const isCorrectChoice = choix === result.bonneReponse
                const className = [
                  'all-choice-item',
                  isCorrectChoice                    ? 'correct-choice' : '',
                  isUserChoice && !isCorrectChoice   ? 'wrong-choice'   : '',
                ].filter(Boolean).join(' ')

                return (
                  <div key={choixIndex} className={className}>
                    <span className="letter">{LETTRES[choixIndex]}</span>
                    <span className="text">{choix}</span>
                    {isCorrectChoice              && <span className="indicator">Correct</span>}
                    {isUserChoice && !isCorrectChoice && <span className="indicator">Votre choix</span>}
                  </div>
                )
              })}
            </div>
          </div>
        ))}
      </section>

      <div className="scoreboard-actions">
        <button className="btn-primary" onClick={onRestart}>
          ↺ Recommencer le quiz
        </button>
      </div>
    </div>
  )
}

export default ScoreBoard
