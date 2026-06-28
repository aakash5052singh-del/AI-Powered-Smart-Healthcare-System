import { useEffect, useState } from 'react'
import { useInView } from './useInView'

export function useAnimatedCounter(end, duration = 2000, suffix = '') {
  const [ref, isInView] = useInView({ threshold: 0.5 })
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!isInView) return

    const isNumeric = typeof end === 'number'
    if (!isNumeric) return

    let startTime = null
    let animationFrame

    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(Math.floor(eased * end))

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate)
      }
    }

    animationFrame = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(animationFrame)
  }, [isInView, end, duration])

  const display = typeof end === 'number' ? `${count}${suffix}` : end

  return [ref, display, isInView]
}
