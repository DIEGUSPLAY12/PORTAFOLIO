import { useRef } from 'react'
import { m as motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion'

// Wraps a child so it's magnetically attracted toward the cursor.
export default function Magnetic({ children, strength = 0.4, className = '' }) {
  const reduce = useReducedMotion()
  const ref = useRef(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 250, damping: 18, mass: 0.4 })
  const sy = useSpring(y, { stiffness: 250, damping: 18, mass: 0.4 })

  const rectRef = useRef(null)
  const handleEnter = () => { rectRef.current = ref.current.getBoundingClientRect() }

  const handleMove = (e) => {
    if (reduce) return
    const rect = rectRef.current || (rectRef.current = ref.current.getBoundingClientRect())
    const cx = rect.left + rect.width / 2
    const cy = rect.top + rect.height / 2
    x.set((e.clientX - cx) * strength)
    y.set((e.clientY - cy) * strength)
  }

  const reset = () => {
    rectRef.current = null
    x.set(0)
    y.set(0)
  }

  return (
    <motion.div
      ref={ref}
      onMouseEnter={handleEnter}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      style={{ x: sx, y: sy, willChange: 'transform' }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
