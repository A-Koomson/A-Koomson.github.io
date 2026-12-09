import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
import { useTilt } from '../hooks/useTilt'

interface TiltCardProps {
  children: ReactNode
  className?: string
  max?: number
}

/** Wraps content in a pointer-following 3D tilt with a soft light glare. */
export function TiltCard({ children, className = '', max = 7 }: TiltCardProps) {
  const tilt = useTilt(max)
  return (
    <motion.div className={`tilt ${className}`} style={tilt.style} {...tilt.handlers}>
      {children}
      {tilt.enabled ? <motion.span className="tilt__glare" style={{ background: tilt.glare }} aria-hidden="true" /> : null}
    </motion.div>
  )
}
