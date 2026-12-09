import { motion } from 'framer-motion'
import { ArrowRight, Download } from 'lucide-react'
import { lazy, Suspense } from 'react'
import { Link } from 'react-router-dom'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import { getProfile, getSocialLinks } from '../services/content'
import { fadeUpDelay } from '../utils/motion'
import { BandDecor, BandWavesBottom } from './BandDecor'
import { ProfileImage } from './ProfileImage'
import { SocialLinks } from './SocialLinks'
import { WordReveal } from './WordReveal'

const HeroScene = lazy(() => import('./HeroScene'))

export function Hero() {
  const profile = getProfile()
  const social = getSocialLinks()
  const reducedMotion = usePrefersReducedMotion()
  const cvHref = `${import.meta.env.BASE_URL}${profile.cvPath.replace(/^\//, '')}`

  return (
    <section className="hero">
      <BandDecor patternId="hero-grid" />
      <div className="container hero__inner">
        <div className="hero__copy">
          <motion.p className="hero__kicker page-kicker" variants={fadeUpDelay(0.12)} initial="hidden" animate="visible">
            Home
          </motion.p>
          <WordReveal className="hero__name" text={profile.fullName} delay={0.16} accentLast />
          <motion.p className="hero__role" variants={fadeUpDelay(0.28)} initial="hidden" animate="visible">
            {profile.title}
          </motion.p>
          <motion.p className="hero__tagline" variants={fadeUpDelay(0.34)} initial="hidden" animate="visible">
            {profile.tagline}
          </motion.p>
          <motion.p className="hero__support" variants={fadeUpDelay(0.38)} initial="hidden" animate="visible">
            {profile.supportingStatement}
          </motion.p>
          <motion.div className="hero__actions" variants={fadeUpDelay(0.44)} initial="hidden" animate="visible">
            <Link className="button button--primary" to="/projects/">
              View My Work
              <ArrowRight size={16} strokeWidth={1.8} />
            </Link>
            <Link className="button button--secondary" to="/about/">
              About Me
            </Link>
            <a className="button button--ghost" href={cvHref} download={profile.cvPath}>
              Download CV
              <Download size={15} strokeWidth={1.8} />
            </a>
          </motion.div>
          <motion.div variants={fadeUpDelay(0.52)} initial="hidden" animate="visible">
            <SocialLinks links={social} />
          </motion.div>
        </div>

        <motion.div
          className="hero__portrait"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        >
          <Suspense fallback={null}>
            <HeroScene reducedMotion={reducedMotion} />
          </Suspense>
          <div className="page-header__orb hero__orb">
            <ProfileImage />
          </div>
        </motion.div>
      </div>
      <BandWavesBottom />
    </section>
  )
}
