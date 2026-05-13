import { useEffect, useRef, useState } from 'react'

/**
 * Animates a number from 0 to `target` over `duration` ms
 * Returns the current animated value as a string
 */
export function useCountUp(target, duration = 800, format = (n) => String(n)) {
  const [value, setValue] = useState(0)
  const rafRef  = useRef(null)
  const startRef = useRef(null)

  useEffect(() => {
    if (target === 0 || target == null) {
      setValue(0)
      return
    }

    const numTarget = parseFloat(target) || 0

    const animate = (timestamp) => {
      if (!startRef.current) startRef.current = timestamp
      const elapsed  = timestamp - startRef.current
      const progress = Math.min(elapsed / duration, 1)
      // ease-out cubic
      const eased    = 1 - Math.pow(1 - progress, 3)
      setValue(Math.round(numTarget * eased))
      if (progress < 1) {
        rafRef.current = requestAnimationFrame(animate)
      } else {
        setValue(numTarget)
      }
    }

    startRef.current = null
    rafRef.current = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(rafRef.current)
  }, [target, duration])

  return format(value)
}
