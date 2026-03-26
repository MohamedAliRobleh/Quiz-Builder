export const LETTRES = ['A', 'B', 'C', 'D']

export const capitalize = (str) => str.charAt(0).toUpperCase() + str.slice(1)

export const formatTime = (seconds) => {
  const m = String(Math.floor(seconds / 60)).padStart(2, '0')
  const s = String(seconds % 60).padStart(2, '0')
  return `${m}:${s}`
}
