import { useState } from 'react'
import useTimer from './hooks/useTimer'
import useTheme from './hooks/useTheme'
import quizData from './data/quizData'
import QuizPlayer from './components/QuizPlayer'
import ScoreBoard from './components/ScoreBoard'
import './App.css'

const TIMER_PRESETS = [
  { label: '3 min',       value: 180 },
  { label: '5 min',       value: 300 },
  { label: '10 min',      value: 600 },
  { label: 'Sans limite', value: 0   },
]

function App() {
  const [phase, setPhase] = useState('home') // 'home' | 'playing' | 'results'
  const [userAnswers, setUserAnswers] = useState({})
  const [timerDuration, setTimerDuration] = useState(300)

  const { theme, toggleTheme } = useTheme()

  const { timeLeft, reset: resetTimer } = useTimer(
    timerDuration,
    phase === 'playing',
    () => setPhase('results')
  )

  const handleStart = () => {
    setUserAnswers({})
    resetTimer()
    setPhase('playing')
  }

  const handleRestart = () => {
    setUserAnswers({})
    resetTimer()
    setPhase('home')
  }

  const handleSubmit = () => {
    setPhase('results')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleAnswerChange = (questionId, answer) =>
    setUserAnswers(prev => ({ ...prev, [questionId]: answer }))

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Quiz Builder</h1>
        <p className="subtitle">{quizData.titre}</p>
        <button className="theme-toggle" onClick={toggleTheme} title="Changer le thème">
          {theme === 'dark' ? '☀️' : '🌙'}
        </button>
      </header>

      <main className="app-main">
        {phase === 'home' && (
          <section className="import-section">
            <div className="import-container">
              <h2>Prêt à commencer ?</h2>
              <p>
                {quizData.questions.length} questions —
                Catégories : Culture générale, Sciences, Programmation, Histoire, Sport
              </p>

              <div className="timer-selector timer-selector--centered">
                <span className="timer-selector-label">Durée :</span>
                {TIMER_PRESETS.map(({ label, value }) => (
                  <button
                    key={value}
                    type="button"
                    className={`timer-preset ${timerDuration === value ? 'active' : ''}`}
                    onClick={() => setTimerDuration(value)}
                  >
                    {label}
                  </button>
                ))}
              </div>

              <div className="import-buttons">
                <button className="start-quiz-btn" onClick={handleStart}>
                  Commencer le Quiz
                </button>
              </div>
            </div>
          </section>
        )}

        {phase === 'playing' && (
          <section className="playing-section">
            <QuizPlayer
              quiz={quizData}
              userAnswers={userAnswers}
              onAnswerChange={handleAnswerChange}
              onSubmit={handleSubmit}
              onCancel={handleRestart}
              timeLeft={timeLeft}
              timerDuration={timerDuration}
            />
          </section>
        )}

        {phase === 'results' && (
          <section className="playing-section">
            <ScoreBoard
              quiz={quizData}
              userAnswers={userAnswers}
              onRestart={handleRestart}
            />
          </section>
        )}
      </main>
    </div>
  )
}

export default App
