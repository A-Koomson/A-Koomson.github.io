import { motion } from 'framer-motion'
import { ArrowRight, Download } from 'lucide-react'
import { Link } from 'react-router-dom'
import { PageHeader } from '../components/PageHeader'
import { SectionHeading } from '../components/SectionHeading'
import { Seo } from '../components/Seo'
import { Services } from '../components/Services'
import { TechMarquee } from '../components/TechMarquee'
import { getProfile } from '../services/content'
import { viewportOnce } from '../utils/motion'

const steps = [
  {
    title: 'Understand',
    text: 'Start from the real workflow and the numbers that must be right, then agree on what “done” means.',
  },
  {
    title: 'Design',
    text: 'Sketch the data model, API boundaries and failure cases before writing code.',
  },
  {
    title: 'Build & test',
    text: 'Ship in small, reviewable pieces with automated tests around the critical paths.',
  },
  {
    title: 'Ship & support',
    text: 'Deploy through a pipeline, add logging so issues are visible, and keep improving.',
  },
]

export function ServicesPage() {
  const profile = getProfile()
  const cvHref = `${import.meta.env.BASE_URL}${profile.cvPath.replace(/^\//, '')}`

  return (
    <>
      <Seo
        title="Services — Alexander Baafi Koomson"
        description="Backend and API development, payments and financial workflows, full-stack web applications, database design, CI/CD and system design by Alexander Baafi Koomson."
      />
      <PageHeader
        eyebrow="Services"
        title="What I Build"
        description="Backend systems and the products around them — with a focus on work where data and money have to be right."
        figure="services"
      />

      <section className="section services-page">
        <div className="container">
          <SectionHeading
            index="01"
            eyebrow="Services"
            title="How I can help"
            description="Each service links to real projects where I've done that work."
          />
          <Services detailed />
        </div>
      </section>

      <TechMarquee />

      <section className="section section--olive process">
        <div className="container">
          <SectionHeading
            index="02"
            eyebrow="Process"
            title="How I work"
            description="A simple, repeatable way of turning a problem into a system people can rely on."
          />
          <motion.ol
            className="process__steps"
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.14 } } }}
          >
            <motion.span
              className="process__line"
              aria-hidden="true"
              variants={{ hidden: { scaleX: 0 }, visible: { scaleX: 1, transition: { duration: 1.2, ease: [0.22, 1, 0.36, 1] } } }}
            />
            {steps.map((step, index) => (
              <motion.li
                key={step.title}
                className="process__step"
                variants={{
                  hidden: { opacity: 0, y: 26, rotateX: -35 },
                  visible: { opacity: 1, y: 0, rotateX: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
                }}
                style={{ transformPerspective: 800 }}
              >
                <span className="process__number">{index + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </motion.li>
            ))}
          </motion.ol>
        </div>
      </section>

      <section className="cta-band">
        <div className="container cta-band__inner">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportOnce}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <h2>Have a system in mind?</h2>
            <p>Tell me what you're building. I'm open to remote and on-site roles and projects.</p>
          </motion.div>
          <div className="cta-band__actions">
            <Link className="button button--primary" to="/contact/">
              Start a conversation
              <ArrowRight size={16} strokeWidth={1.8} />
            </Link>
            <a className="button button--secondary cta-band__ghost" href={cvHref} download={profile.cvPath}>
              Download CV
              <Download size={15} strokeWidth={1.8} />
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
