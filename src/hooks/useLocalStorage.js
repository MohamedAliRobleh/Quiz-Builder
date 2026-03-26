import { useState, useEffect } from 'react'

/**
 * useLocalStorage - Custom hook pour lire/écrire/supprimer dans localStorage
 * avec gestion d'erreur centralisée (navigation privée, quota dépassé, etc.)
 *
 * @param {string} key - Clé localStorage
 * @param {*} initialValue - Valeur par défaut si rien n'est stocké
 * @returns {[*, function, function]} [value, setValue, removeValue]
 */
function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const stored = localStorage.getItem(key)
      return stored ? JSON.parse(stored) : initialValue
    } catch {
      console.warn(`[localStorage] Impossible de charger "${key}"`)
      return initialValue
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch (error) {
      const message = error.name === 'QuotaExceededError'
        ? 'Espace de stockage plein. Certaines données ne seront pas sauvegardées.'
        : 'Impossible de sauvegarder les données localement.'
      console.warn(`[localStorage] ${message}`, error)
    }
  }, [key, value])

  const removeValue = () => {
    try {
      localStorage.removeItem(key)
    } catch {
      console.warn(`[localStorage] Impossible de supprimer "${key}"`)
    }
    setValue(initialValue)
  }

  return [value, setValue, removeValue]
}

export default useLocalStorage
