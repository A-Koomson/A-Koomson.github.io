import { motion } from 'framer-motion'
import type { Skill } from '../types'
import { easeOut } from '../utils/motion'
import { SkillIcon } from './SkillIcon'

interface SkillCardProps {
  skill: Skill
  index: number
}

export function SkillCard({ skill, index }: SkillCardProps) {
  const learning = skill.status === 'learning'

  return (
    <motion.article
      className={`skill-card ${learning ? 'skill-card--learning' : ''}`}
      initial={{ opacity: 0, y: 18, rotateX: -55 }}
      whileInView={{
        opacity: 1,
        y: 0,
        rotateX: 0,
        transition: { duration: 0.6, delay: Math.min(index * 0.06, 0.36), ease: easeOut },
      }}
      whileHover={{ y: -4, rotateX: 6, rotateY: -6, transition: { duration: 0.22, ease: easeOut } }}
      style={{ transformPerspective: 700, transformOrigin: '50% 100%' }}
      viewport={{ once: true, amount: 0.3 }}
    >
      <span className="skill-card__mark" aria-hidden="true">
        <SkillIcon name={skill.name} />
      </span>
      <div className="skill-card__body">
        <h3>{skill.name}</h3>
        {learning ? <p>Currently learning</p> : null}
      </div>
    </motion.article>
  )
}
