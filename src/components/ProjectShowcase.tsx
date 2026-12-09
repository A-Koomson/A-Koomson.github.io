import { motion } from 'framer-motion'
import { ArrowRight, ExternalLink, Lock } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { Project } from '../types'
import { GithubIcon } from './icons'
import { ProjectCover } from './ProjectCover'
import { TiltCard } from './TiltCard'

const ease = [0.22, 1, 0.36, 1] as const

function ProjectMedia({ project }: { project: Project }) {
  return project.image ? (
    <img src={project.image} alt="" loading="lazy" decoding="async" />
  ) : (
    <ProjectCover name={project.name} />
  )
}

/** Live / open-source / private badges derived from the project's links. */
export function ProjectBadges({ project }: { project: Project }) {
  return (
    <span className="project-badges">
      {project.liveUrl ? (
        <span className="project-badge project-badge--live">
          <span className="project-badge__pulse" aria-hidden="true" />
          Live
        </span>
      ) : null}
      {project.githubUrl ? (
        <span className="project-badge project-badge--open">Open source</span>
      ) : (
        <span className="project-badge project-badge--private">
          <Lock size={11} strokeWidth={2} aria-hidden="true" />
          Private code
        </span>
      )}
    </span>
  )
}

function ProjectLinks({ project, compact = false }: { project: Project; compact?: boolean }) {
  return (
    <span className="project-links">
      {project.liveUrl ? (
        <a href={project.liveUrl} target="_blank" rel="noreferrer noopener" aria-label={`${project.name} live site`}>
          <ExternalLink size={15} strokeWidth={1.8} />
          {compact ? null : 'Live site'}
        </a>
      ) : null}
      {project.githubUrl ? (
        <a href={project.githubUrl} target="_blank" rel="noreferrer noopener" aria-label={`${project.name} source code`}>
          <GithubIcon size={15} strokeWidth={1.8} />
          {compact ? null : 'Code'}
        </a>
      ) : null}
    </span>
  )
}

/** Large alternating row for featured work. */
export function ProjectSpotlight({ project, index }: { project: Project; index: number }) {
  const reverse = index % 2 === 1
  return (
    <motion.article
      className={`spotlight${reverse ? ' spotlight--reverse' : ''}`}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.75, ease }}
    >
      <motion.div
        className="spotlight__media-wrap"
        initial={{ opacity: 0, rotateY: reverse ? -18 : 18, x: reverse ? 40 : -40 }}
        whileInView={{ opacity: 1, rotateY: 0, x: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.9, ease }}
        style={{ transformPerspective: 1200 }}
      >
        <TiltCard className={`spotlight__media${project.image && project.id === 'payroll-system' ? ' spotlight__media--logo' : ''}`} max={6}>
          <ProjectMedia project={project} />
        </TiltCard>
      </motion.div>
      <div className="spotlight__body">
        <p className="spotlight__context">{project.context}</p>
        <h3 className="spotlight__title">{project.name}</h3>
        <ProjectBadges project={project} />
        <p className="spotlight__description">{project.description}</p>
        <ul className="tech-list spotlight__tech">
          {project.technologies.map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
        </ul>
        <div className="spotlight__actions">
          <Link className="button button--primary" to={`/projects/${project.id}/`}>
            Read case study
            <ArrowRight size={16} strokeWidth={1.8} />
          </Link>
          <ProjectLinks project={project} />
        </div>
      </div>
    </motion.article>
  )
}

/** Uniform grid card used in the filterable list. */
export function ProjectTile({ project }: { project: Project }) {
  const shown = project.technologies.slice(0, 4)
  const more = project.technologies.length - shown.length
  return (
    <TiltCard className="tile" max={7}>
      <div className="tile__media">
        <ProjectMedia project={project} />
        <ProjectBadges project={project} />
      </div>
      <div className="tile__body">
        <p className="tile__context">{project.context}</p>
        <h3 className="tile__title">
          <Link to={`/projects/${project.id}/`} className="tile__link">
            {project.name}
          </Link>
        </h3>
        <p className="tile__description">{project.description}</p>
        <ul className="tech-list tile__tech">
          {shown.map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
          {more > 0 ? <li className="tile__more">+{more}</li> : null}
        </ul>
        <div className="tile__footer">
          <span className="tile__cta">
            Case study
            <ArrowRight size={14} strokeWidth={1.8} />
          </span>
          <ProjectLinks project={project} compact />
        </div>
      </div>
    </TiltCard>
  )
}
