import type { Service } from '../types'

export const services: Service[] = [
  {
    id: 'backend',
    title: 'Backend & API Development',
    description:
      'REST APIs and business logic in Python, Django and Go — authentication, permissions, validation and clean data models, built to be tested and maintained.',
    technologies: ['Python', 'Django REST Framework', 'Go', 'PostgreSQL'],
    icon: 'backend',
    proof: ['payroll-system', 'paypilot', 'ecommerce-platform'],
  },
  {
    id: 'payments',
    title: 'Payments & Financial Workflows',
    description:
      'Payroll, invoices, reconciliation and payment integrations where every amount has to add up — with idempotency, audit trails and approval steps.',
    technologies: ['PayPal API', 'Reconciliation', 'Audit logs', 'Idempotency'],
    icon: 'api',
    proof: ['paypilot', 'payroll-system'],
  },
  {
    id: 'web',
    title: 'Full-stack Web Applications',
    description:
      'Complete products with a React or Next.js front end on top of a Django API, including admin portals people can run on their own.',
    technologies: ['React', 'TypeScript', 'Next.js', 'Django'],
    icon: 'web',
    proof: ['tower-of-praise', 'paypilot', 'student-performance'],
  },
  {
    id: 'database',
    title: 'Database Design',
    description:
      'Relational models, migrations and queries in PostgreSQL that keep related records consistent as the system grows.',
    technologies: ['PostgreSQL', 'Data modeling', 'Migrations'],
    icon: 'database',
    proof: ['payroll-system', 'student-performance'],
  },
  {
    id: 'cloud',
    title: 'Testing, CI/CD & Deployment',
    description:
      'Automated tests, GitHub Actions pipelines with separate staging and production, and Docker-based deployments.',
    technologies: ['pytest', 'Playwright', 'GitHub Actions', 'Docker'],
    icon: 'cloud',
    proof: ['tower-of-praise', 'paypilot'],
  },
  {
    id: 'architecture',
    title: 'System Design & Architecture',
    description:
      'Thinking through boundaries, background jobs, logging and trade-offs before writing code — and explaining them clearly on Systems by Koomson.',
    technologies: ['Celery & Redis', 'Grafana Loki', 'Architecture'],
    icon: 'architecture',
    proof: ['tower-of-praise', 'payroll-system'],
  },
]
