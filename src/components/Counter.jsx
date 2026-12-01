import { useEffect, useRef } from 'react'
import { useInView, useReducedMotion } from 'framer-motion'

// Counts up from 0 to `to` when scrolled into view.
export default function Counter({ to, duration = 1.6, suffix = '', className = '' }) {
  const reduce = useReducedMotion()
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })

  useEffect(() => {
    if (!inView) return
    if (reduce) { ref.current.textContent = to + suffix; return }

    let raf
    const start = performance.now()
    const tick = (now) => {
      const p = Math.min((now - start) / (duration * 1000), 1)
      const eased = 1 - Math.pow(1 - p, 3) // easeOutCubic
      ref.current.textContent = Math.round(eased * to) + suffix
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, to, duration, reduce, suffix])

  return (
    <span ref={ref} className={className}>
      0{suffix}
    </span>
  )
}
