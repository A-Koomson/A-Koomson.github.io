/** Generated cover art for projects without an image: grid, kente strip and monogram. */
export function ProjectCover({ name }: { name: string }) {
  const initials = name
    .split(/\s+/)
    .filter((word) => /^[A-Za-z]/.test(word))
    .slice(0, 2)
    .map((word) => word[0].toUpperCase())
    .join('')
  const seed = [...name].reduce((sum, ch) => sum + ch.charCodeAt(0), 0)
  const palette = ['#e8b923', '#3a8f4c', '#e2572c', '#f6f3ec', '#14241c']
  const strip = Array.from({ length: 24 }, (_, i) => palette[(i * 3 + seed) % palette.length])

  return (
    <svg className="project-cover" viewBox="0 0 640 400" role="img" aria-label={`${name} cover`}>
      <defs>
        <pattern id={`grid-${seed}`} width="32" height="32" patternUnits="userSpaceOnUse">
          <path d="M32 0H0V32" fill="none" stroke="rgba(246,243,236,0.07)" strokeWidth="1" />
        </pattern>
        <radialGradient id={`glow-${seed}`} cx="70%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#e8b923" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#e8b923" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="640" height="400" fill="#16382b" />
      <rect width="640" height="400" fill={`url(#grid-${seed})`} />
      <rect width="640" height="400" fill={`url(#glow-${seed})`} />
      <circle cx={420 + (seed % 80)} cy="170" r="92" fill="none" stroke="#e8b923" strokeOpacity="0.45" strokeWidth="2" />
      <circle cx={420 + (seed % 80)} cy="170" r="140" fill="none" stroke="#3a8f4c" strokeOpacity="0.4" strokeWidth="1.5" strokeDasharray="4 10" />
      <text x="56" y="230" fill="#f6f3ec" fontFamily="'Instrument Serif', Georgia, serif" fontSize="150">
        {initials}
      </text>
      {strip.map((color, i) => (
        <rect key={i} x={i * (640 / 24)} y="368" width={640 / 24 + 0.5} height="32" fill={color} />
      ))}
    </svg>
  )
}
