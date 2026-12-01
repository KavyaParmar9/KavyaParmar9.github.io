import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion'
import type { PointerEvent, ReactNode } from 'react'

const finePointer = typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches

/** Card that tilts toward the cursor in 3D, with a soft light glare. Static on touch screens and for reduced motion. */
export default function Tilt({
  children,
  className = '',
  max = 7,
  glare = true,
  depth = false,
}: {
  children: ReactNode
  className?: string
  max?: number
  glare?: boolean
  /** keep children in 3D space so they can use translateZ for parallax layers */
  depth?: boolean
}) {
  const reduce = useReducedMotion()
  const enabled = finePointer && !reduce

  const px = useMotionValue(0.5)
  const py = useMotionValue(0.5)
  const sx = useSpring(px, { stiffness: 180, damping: 18, mass: 0.6 })
  const sy = useSpring(py, { stiffness: 180, damping: 18, mass: 0.6 })
  const rotateY = useTransform(sx, [0, 1], [-max, max])
  const rotateX = useTransform(sy, [0, 1], [max, -max])
  const gx = useTransform(sx, (v) => `${v * 100}%`)
  const gy = useTransform(sy, (v) => `${v * 100}%`)
  const light = useMotionTemplate`radial-gradient(circle at ${gx} ${gy}, rgb(255 255 255 / 0.22), transparent 55%)`

  const move = (e: PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    px.set((e.clientX - r.left) / r.width)
    py.set((e.clientY - r.top) / r.height)
  }
  const reset = () => {
    px.set(0.5)
    py.set(0.5)
  }

  if (!enabled) return <div className={`relative ${className}`}>{children}</div>

  return (
    <motion.div
      onPointerMove={move}
      onPointerLeave={reset}
      style={{ rotateX, rotateY, transformPerspective: 1000, transformStyle: depth ? 'preserve-3d' : undefined }}
      className={`group/tilt relative will-change-transform ${className}`}
    >
      {children}
      {glare && (
        <motion.span
          aria-hidden
          style={{ background: light }}
          className="pointer-events-none absolute inset-0 z-20 rounded-[inherit] opacity-0 mix-blend-soft-light transition-opacity duration-300 group-hover/tilt:opacity-100"
        />
      )}
    </motion.div>
  )
}
