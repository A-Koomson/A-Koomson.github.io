import type { SkillCategory } from '../types'

export const skillCategories: SkillCategory[] = [
  {
    id: 'backend',
    title: 'Backend',
    skills: [
      { name: 'Python' },
      { name: 'Django' },
      { name: 'Django REST Framework' },
      { name: 'Go / Golang' },
      { name: 'REST APIs' },
      { name: 'PostgreSQL' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    skills: [
      { name: 'React' },
      { name: 'TypeScript' },
      { name: 'Next.js' },
      { name: 'JavaScript' },
      { name: 'HTML & CSS' },
    ],
  },
  {
    id: 'devops',
    title: 'DevOps / Cloud',
    skills: [
      { name: 'Docker' },
      { name: 'Celery & Redis' },
      { name: 'Git' },
      { name: 'GitHub Actions' },
      { name: 'Linux' },
      { name: 'AWS', status: 'learning' },
    ],
  },
  {
    id: 'testing',
    title: 'Testing & Quality',
    skills: [{ name: 'pytest' }, { name: 'Vitest' }, { name: 'Playwright' }, { name: 'Logging (Grafana Loki)' }],
  },
]
