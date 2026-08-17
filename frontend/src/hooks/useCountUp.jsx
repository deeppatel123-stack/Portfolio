import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'framer-motion'

export function useCountUp(target, { duration = 1400, start = 0, decimals = 0 } = {}) {
  const [display, setDisplay] = useState(() =>
    decimals ? target.toFixed(decimals) : String(target)
  )
  const ref = useRef(null)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    if (reduceMotion) {
      setDisplay(decimals ? target.toFixed(decimals) : String(target))
      return
    }

    const el = ref.current
    if (!el) return

    let raf = 0
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        observer.disconnect()

        const t0 = performance.now()
        const tick = (now) => {
          const progress = Math.min((now - t0) / duration, 1)
          const eased = 1 - Math.pow(1 - progress, 3)
          const value = start + (target - start) * eased
          setDisplay(decimals ? value.toFixed(decimals) : Math.round(value).toLocaleString('en-IN'))
          if (progress < 1) raf = requestAnimationFrame(tick)
        }
        raf = requestAnimationFrame(tick)
      },
      { threshold: 0.4 }
    )

    observer.observe(el)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [target, duration, start, decimals, reduceMotion])

  return [ref, display]
}

export default function CountUp({ value, decimals = 0, suffix = '', className = '' }) {
  const [ref, display] = useCountUp(value, { decimals })
  return (
    <span ref={ref} className={className}>
      {display}
      {suffix}
    </span>
  )
}
