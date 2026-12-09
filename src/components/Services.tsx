import { motion } from 'framer-motion'
import { ArrowUpRight, Boxes, Cable, Cloud, Database, Globe, Network, Server } from 'lucide-react'
import type { ComponentType } from 'react'
import { Link } from 'react-router-dom'
import { getProjectById, getServices } from '../services/content'
import type { Service } from '../types'
import { fadeUp, stagger, viewportOnce } from '../utils/motion'
import { TiltCard } from './TiltCard'

const icons: Record<Service['icon'], ComponentType<{ size?: number; strokeWidth?: number }>> = {
  backend: Server,
  web: Globe,
  api: Cable,
  database: Database,
  architecture: Network,
  cloud: Cloud,
  custom: Boxes,
}

interface ServicesProps {
  /** Show the projects that prove each service (used on the Services page). */
  detailed?: boolean
}

export function Services({ detailed = false }: ServicesProps) {
  const items = getServices()

  return (
    <motion.div
      className={`services__grid${detailed ? ' services__grid--detailed' : ''}`}
      variants={stagger}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
    >
      {items.map((service, index) => {
        const Icon = icons[service.icon]
        const proof = (service.proof ?? [])
          .map((id) => getProjectById(id))
          .filter((project): project is NonNullable<typeof project> => Boolean(project))
        return (
          <motion.article key={service.id} className="service-card-shell" variants={fadeUp}>
            <TiltCard className="service-card" max={8}>
              <div className="service-card__top">
                <span className="service-card__index">{String(index + 1).padStart(2, '0')}</span>
                <span className="service-card__icon" aria-hidden="true">
                  <Icon size={detailed ? 22 : 18} strokeWidth={1.7} />
                </span>
              </div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <div className="service-card__tech">
                {service.technologies.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>
              {detailed && proof.length > 0 ? (
                <div className="service-card__proof">
                  <span className="service-card__proof-label">Seen in</span>
                  <ul>
                    {proof.map((project) => (
                      <li key={project.id}>
                        <Link to={`/projects/${project.id}/`}>
                          {project.name}
                          <ArrowUpRight size={13} strokeWidth={1.8} />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </TiltCard>
          </motion.article>
        )
      })}
    </motion.div>
  )
}
