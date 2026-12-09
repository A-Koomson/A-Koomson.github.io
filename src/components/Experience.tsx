import { motion } from 'framer-motion'
import { TiltCard } from './TiltCard'
import { getExperience } from '../services/content'
import { displayText, isPlaceholder } from '../utils/placeholders'
import { stagger, viewportOnce } from '../utils/motion'

export function Experience() {
  const entries = getExperience()

  return (
    <section className="section experience">
      <div className="container">
        <div className="timeline-wrap">
          <motion.ol
            className="timeline"
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
          >
            {entries.map((entry, index) => {
              const responsibilities = entry.responsibilities.filter((item) => !isPlaceholder(item))
              const number = String(index + 1).padStart(2, '0')
              return (
                <motion.li
                  key={entry.id}
                  className="timeline__item"
                  initial={{ opacity: 0, x: 40, rotateY: -14 }}
                  whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  style={{ transformPerspective: 1100 }}
                >
                  <div className="timeline__index-col">
                    <span className="timeline__index">{number}</span>
                    {entry.chapter ? <p className="timeline__chapter">{entry.chapter}</p> : null}
                  </div>
                  <div className="timeline__rail" aria-hidden="true">
                    <motion.span
                      className="timeline__marker"
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true, amount: 1 }}
                      transition={{ type: 'spring', stiffness: 320, damping: 14, delay: 0.2 }}
                    />
                    {index < entries.length - 1 ? (
                      <motion.span
                        className="timeline__segment timeline__segment--draw"
                        initial={{ scaleY: 0 }}
                        whileInView={{ scaleY: 1 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
                      />
                    ) : null}
                  </div>
                  <TiltCard className="timeline__tilt" max={4}>
                  <article className="timeline__card">
                    <p className="timeline__meta">{displayText(entry.dates, 'Dates to be added')}</p>
                    <h2>{entry.company}</h2>
                    <p className="timeline__role">{displayText(entry.role, 'Role details coming soon')}</p>
                    {entry.summary && !isPlaceholder(entry.summary) ? (
                      <p className="timeline__summary">{entry.summary}</p>
                    ) : null}
                    {responsibilities.length > 0 ? (
                      <ul>
                        {responsibilities.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    ) : (
                      <p className="timeline__placeholder">Responsibilities will be added here.</p>
                    )}
                  </article>
                  </TiltCard>
                </motion.li>
              )
            })}
          </motion.ol>
        </div>
      </div>
    </section>
  )
}
