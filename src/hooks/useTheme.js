import { useState, useEffect } from 'react'

/**
 * useTheme - Gère le thème clair/sombre de l'application.
 * Persiste le choix dans localStorage et applique data-theme sur <html>.
 *
 * @returns {{ theme: string, toggleTheme: function }}
 */
function useTheme() {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('quiz-theme') || 'light'
    } catch {
      return 'light'
    }
  })

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    try {
      localStorage.setItem('quiz-theme', theme)
    } catch {
      console.warn('[localStorage] Impossible de sauvegarder le thème')
    }
  }, [theme])

  const toggleTheme = () => setTheme(prev => prev === 'light' ? 'dark' : 'light')

  return { theme, toggleTheme }
}

export default useTheme
