import { getSkillCategories } from '../services/content'

/** An endlessly scrolling ribbon of the tools Alexander works with. */
export function TechMarquee() {
  const names = getSkillCategories().flatMap((category) => category.skills.map((skill) => skill.name))
  const items = [...names, ...names]
  return (
    <div className="marquee" aria-label="Tools I work with">
      <ul className="marquee__track">
        {items.map((name, i) => (
          <li key={`${name}-${i}`} aria-hidden={i >= names.length ? 'true' : undefined}>
            <span className="marquee__dot" aria-hidden="true" />
            {name}
          </li>
        ))}
      </ul>
    </div>
  )
}
