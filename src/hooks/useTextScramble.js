import { useState, useEffect, useCallback, useRef } from 'react'

const CHARS = '!<>-_\\/[]{}—=+*^?#________ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'

export function useTextScramble(finalText, options = {}) {
  const { speed = 25, scrambleDuration = 600, autoStart = true } = options
  const [displayText, setDisplayText] = useState(finalText)
  const isAnimatingRef = useRef(false)
  const frameRef = useRef(null)

  const scramble = useCallback(() => {
    if (isAnimatingRef.current) return
    isAnimatingRef.current = true

    const startTime = Date.now()
    const length = finalText.length

    const update = () => {
      const elapsed = Date.now() - startTime
      const progress = Math.min(elapsed / scrambleDuration, 1)

      let result = ''
      for (let i = 0; i < length; i++) {
        if (finalText[i] === ' ') {
          result += ' '
        } else if (i < Math.floor(progress * length)) {
          result += finalText[i]
        } else {
          result += CHARS[Math.floor(Math.random() * CHARS.length)]
        }
      }

      setDisplayText(result)

      if (progress < 1) {
        frameRef.current = setTimeout(update, speed)
      } else {
        setDisplayText(finalText)
        isAnimatingRef.current = false
      }
    }

    update()
  }, [finalText, speed, scrambleDuration])

  useEffect(() => {
    if (autoStart) {
      scramble()
    }
    return () => {
      if (frameRef.current) clearTimeout(frameRef.current)
    }
  }, [finalText, autoStart, scramble])

  return { displayText, scramble }
}
