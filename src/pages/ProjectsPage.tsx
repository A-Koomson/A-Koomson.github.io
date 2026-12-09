import { AnimatePresence, LayoutGroup, motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { GithubIcon } from '../components/icons'
import { PageHeader } from '../components/PageHeader'
import { ProjectSpotlight, ProjectTile } from '../components/ProjectShowcase'
import { SectionHeading } from '../components/SectionHeading'
import { Seo } from '../components/Seo'
import { getProjects, getSocialLink } from '../services/content'
import type { ProjectCategory } from '../types'

const filters: Array<'All' | ProjectCategory> = ['All', 'Backend', 'Payments', 'Full-stack', 'Mobile', 'Data & AI']

export function ProjectsPage() {
  const projects = getProjects()
  const featured = projects.filter((project) => project.featured)
  const [filter, setFilter] = useState<(typeof filters)[number]>('All')
  const github = getSocialLink('github')

  const visible = useMemo(
    () => (filter === 'All' ? projects : projects.filter((project) => project.categories.includes(filter))),
    [filter, projects],
  )

  const stats = [
    { value: projects.length, label: 'Projects documented' },
    { value: projects.filter((p) => p.liveUrl).length, label: 'Live sites' },
    { value: projects.filter((p) => p.githubUrl).length, label: 'Open-source repositories' },
  ]

  return (
    <>
      <Seo
        title="Projects — Alexander Baafi Koomson"
        description="Payroll, payments, e-commerce, full-stack and mobile projects by Alexander Baafi Koomson, each with a case study of his contribution."
      />
      <PageHeader
        eyebrow="Projects"
        title="Things I've Built"
        description="Production work, hackathon builds and personal projects. Each one opens as a case study of what I contributed."
        figure="projects"
      />

      <section className="projects-stats" aria-label="Project summary">
        <div className="container projects-stats__inner">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              className="projects-stats__item"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <span className="projects-stats__value">{stat.value}</span>
              <span className="projects-stats__label">{stat.label}</span>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="section spotlights">
        <div className="container">
          <SectionHeading
            index="01"
            eyebrow="Featured"
            title="Selected work"
            description="Two projects that show the work I do best: backend systems where data and money have to be right."
          />
          <div className="spotlights__list">
            {featured.map((project, index) => (
              <ProjectSpotlight key={project.id} project={project} index={index} />
            ))}
          </div>
        </div>
      </section>

      <section className="section section--olive all-projects">
        <div className="container">
          <SectionHeading index="02" eyebrow="Archive" title="All projects" description="Filter by the kind of work." />
          <LayoutGroup>
            <div className="filters" role="tablist" aria-label="Filter projects">
              {filters.map((name) => {
                const count = name === 'All' ? projects.length : projects.filter((p) => p.categories.includes(name)).length
                const active = filter === name
                return (
                  <button
                    key={name}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    className={`filters__chip${active ? ' is-active' : ''}`}
                    onClick={() => setFilter(name)}
                  >
                    {active ? <motion.span layoutId="filter-pill" className="filters__pill" transition={{ type: 'spring', stiffness: 420, damping: 34 }} /> : null}
                    <span className="filters__text">
                      {name}
                      <span className="filters__count">{count}</span>
                    </span>
                  </button>
                )
              })}
            </div>
            <motion.div layout className="tiles">
              <AnimatePresence mode="popLayout">
                {visible.map((project, index) => (
                  <motion.div
                    key={project.id}
                    layout
                    className="tiles__item"
                    initial={{ opacity: 0, scale: 0.92, rotateX: -18, y: 24 }}
                    animate={{ opacity: 1, scale: 1, rotateX: 0, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
                    transition={{ duration: 0.5, delay: Math.min(index * 0.05, 0.3), ease: [0.22, 1, 0.36, 1] }}
                    style={{ transformPerspective: 1000 }}
                  >
                    <ProjectTile project={project} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          </LayoutGroup>
          {github ? (
            <div className="all-projects__more">
              <a className="button button--secondary" href={github.href} target="_blank" rel="noreferrer noopener">
                <GithubIcon size={16} strokeWidth={1.8} />
                More on GitHub
              </a>
              <Link className="section-link" to="/contact/">
                Want to talk about one of these? Get in touch
                <ArrowRight size={14} strokeWidth={1.8} />
              </Link>
            </div>
          ) : null}
        </div>
      </section>
    </>
  )
}
