import {
  Atom,
  Box,
  Braces,
  Cloud,
  CheckCircle2,
  Code2,
  Cpu,
  Database,
  FileCode2,
  GitBranch,
  Layers,
  Palette,
  Rocket,
  ScrollText,
  TestTube2,
  Server,
  Terminal,
  Workflow,
} from 'lucide-react'
import type { ComponentType } from 'react'
import { GithubIcon } from './icons'

const icons: Record<string, ComponentType<{ size?: number; strokeWidth?: number }>> = {
  Python: Code2,
  Django: Layers,
  'Django REST Framework': Server,
  'Go / Golang': Workflow,
  'Celery & Redis': Cpu,
  'REST APIs': Server,
  PostgreSQL: Database,
  React: Atom,
  JavaScript: FileCode2,
  HTML: Code2,
  CSS: Palette,
  'HTML & CSS': Palette,
  TypeScript: FileCode2,
  'Next.js': Atom,
  'GitHub Actions': Rocket,
  pytest: TestTube2,
  Vitest: CheckCircle2,
  Playwright: TestTube2,
  'Logging (Grafana Loki)': ScrollText,
  Docker: Box,
  Git: GitBranch,
  GitHub: GithubIcon,
  Linux: Terminal,
  AWS: Cloud,
}

interface SkillIconProps {
  name: string
  size?: number
}

export function SkillIcon({ name, size = 18 }: SkillIconProps) {
  const Icon = icons[name] ?? Braces
  return <Icon size={size} strokeWidth={1.7} />
}
