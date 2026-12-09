import { useMotionTemplate, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { useCallback, useEffect, useState, type PointerEvent } from 'react'
import { usePrefersReducedMotion } from './usePrefersReducedMotion'

/**
 * 3D tilt that follows the pointer, with a soft glare position.
 * Disabled for touch devices and for people who prefer reduced motion.
 */
export function useTilt(maxDegrees = 7) {
  const reducedMotion = usePrefersReducedMotion()
  const [finePointer, setFinePointer] = useState(false)

  useEffect(() => {
    const media = window.matchMedia('(hover: hover) and (pointer: fine)')
    const update = () => setFinePointer(media.matches)
    update()
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])

  const enabled = finePointer && !reducedMotion
  const px = useMotionValue(0.5)
  const py = useMotionValue(0.5)
  const spring = { stiffness: 180, damping: 18, mass: 0.6 }
  const rotateX = useSpring(useTransform(py, [0, 1], [maxDegrees, -maxDegrees]), spring)
  const rotateY = useSpring(useTransform(px, [0, 1], [-maxDegrees, maxDegrees]), spring)
  const glareX = useTransform(px, [0, 1], ['0%', '100%'])
  const glareY = useTransform(py, [0, 1], ['0%', '100%'])
  const glare = useMotionTemplate`radial-gradient(circle at ${glareX} ${glareY}, rgba(255, 255, 255, 0.22), transparent 55%)`

  const onPointerMove = useCallback(
    (event: PointerEvent<HTMLElement>) => {
      if (!enabled) return
      const rect = event.currentTarget.getBoundingClientRect()
      px.set((event.clientX - rect.left) / rect.width)
      py.set((event.clientY - rect.top) / rect.height)
    },
    [enabled, px, py],
  )

  const onPointerLeave = useCallback(() => {
    px.set(0.5)
    py.set(0.5)
  }, [px, py])

  return {
    enabled,
    handlers: { onPointerMove, onPointerLeave },
    style: enabled ? { rotateX, rotateY, transformPerspective: 900 } : undefined,
    glare,
  }
}
