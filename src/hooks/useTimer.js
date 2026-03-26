import { useState, useEffect, useRef, useCallback } from 'react'

function useTimer(initialSeconds, active, onExpire) {
  const [timeLeft, setTimeLeft] = useState(initialSeconds)
  const onExpireRef = useRef(onExpire)

  useEffect(() => {
    onExpireRef.current = onExpire
  })

  useEffect(() => {
    setTimeLeft(initialSeconds)
  }, [initialSeconds])

  useEffect(() => {
    if (!active || initialSeconds === 0) return
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timer)
          onExpireRef.current?.()
          return 0
        }
        return prev - 1
      })
    }, 1000)
    return () => clearInterval(timer)
  }, [active, initialSeconds])

  const reset = useCallback(() => setTimeLeft(initialSeconds), [initialSeconds])

  return { timeLeft, reset }
}

export default useTimer
