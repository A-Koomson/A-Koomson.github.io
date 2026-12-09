import { motion } from 'framer-motion'
import { forwardRef, useState, type ReactNode } from 'react'
import { duration, easeOut } from '../utils/motion'

export const PageEnter = forwardRef<HTMLDivElement, { children: ReactNode }>(function PageEnter(
  { children },
  ref,
) {
  const [settled, setSettled] = useState(false)

  return (
    <motion.div
      ref={ref}
      className="page-enter"
      initial={{ opacity: 0, y: 18, rotateX: 4, filter: 'blur(6px)' }}
      animate={{ opacity: 1, y: 0, rotateX: 0, filter: 'blur(0px)' }}
      exit={{ opacity: 0, y: -8, filter: 'blur(4px)' }}
      style={{ transformPerspective: 1200, transformOrigin: '50% 0%' }}
      transition={{ duration: settled ? duration.fast : duration.normal, ease: easeOut }}
      onAnimationComplete={() => setSettled(true)}
    >
      {children}
    </motion.div>
  )
})
