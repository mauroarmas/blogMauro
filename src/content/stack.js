// Competencias técnicas agrupadas en los 3 pilares sinérgicos del perfil (sin nivel
// numérico ni porcentual — RF-005). Orden de lenguajes: TypeScript → Java → Python.
//
// `featured: true` marca los chips destacados del Hero.

export const stack = [
  // 1. Desarrollo Backend, Full-Stack & Bases de Datos
  { name: 'TypeScript', en: 'TypeScript', layer: 'desarrollo', featured: true },
  { name: 'Node.js & NestJS', en: 'Node.js & NestJS', layer: 'desarrollo', featured: true },
  { name: 'Java 21 & Spring Boot 3', en: 'Java 21 & Spring Boot 3', layer: 'desarrollo', featured: true },
  { name: 'Python & FastAPI', en: 'Python & FastAPI', layer: 'desarrollo', featured: true },
  { name: 'PostgreSQL & MySQL (SQL)', en: 'PostgreSQL & MySQL (SQL)', layer: 'desarrollo', featured: true },
  { name: 'React & Next.js', en: 'React & Next.js', layer: 'desarrollo', featured: true },
  { name: 'Prisma, JPA/Hibernate & Flyway', en: 'Prisma, JPA/Hibernate & Flyway', layer: 'desarrollo' },
  { name: 'Redis & BullMQ', en: 'Redis & BullMQ', layer: 'desarrollo' },
  { name: 'JUnit 5, Testcontainers & Cypress', en: 'JUnit 5, Testcontainers & Cypress', layer: 'desarrollo' },

  // 2. IA Aplicada y Automatizaciones
  { name: 'LangGraph & Agentes', en: 'LangGraph & Agents', layer: 'ia-automatizaciones', featured: true },
  { name: 'LLMs & RAG', en: 'LLMs & RAG', layer: 'ia-automatizaciones' },
  { name: 'ChromaDB (Vector DB)', en: 'ChromaDB (Vector DB)', layer: 'ia-automatizaciones' },
  { name: 'n8n, MCP & Webhooks', en: 'n8n, MCP & Webhooks', layer: 'ia-automatizaciones' },
  { name: 'Spec-Driven Development (SDD)', en: 'Spec-Driven Development (SDD)', layer: 'ia-automatizaciones' },
  { name: 'TensorFlow / Keras (CNN)', en: 'TensorFlow / Keras (CNN)', layer: 'ia-automatizaciones' },

  // 3. Cloud, DevOps & Infraestructura
  { name: 'Docker & Compose', en: 'Docker & Compose', layer: 'cloud-devops', featured: true },
  { name: 'AWS', en: 'AWS', layer: 'cloud-devops', featured: true },
  { name: 'GitHub Actions (CI/CD)', en: 'GitHub Actions (CI/CD)', layer: 'cloud-devops' },
  { name: 'Linux (Debian / Ubuntu)', en: 'Linux (Debian / Ubuntu)', layer: 'cloud-devops' },
  { name: 'Proxmox VE & LXC', en: 'Proxmox VE & LXC', layer: 'cloud-devops' },
  { name: 'Nginx, SDN, SSH/TLS & Tailscale', en: 'Nginx, SDN, SSH/TLS & Tailscale', layer: 'cloud-devops' },
];

export const STACK_LAYERS = [
  {
    key: 'desarrollo',
    es: 'Desarrollo (Enfoque Backend) & Bases de Datos',
    en: 'Development (Backend Focus) & Databases',
    subtitle: {
      es: 'APIs, sistemas multi-tenant (TS → Java → Python), modelado y optimización SQL, colas asíncronas e interfaces web.',
      en: 'APIs, multi-tenant systems (TS → Java → Python), SQL modeling & optimization, async queues, and web interfaces.',
    },
  },
  {
    key: 'ia-automatizaciones',
    es: 'IA Aplicada y Automatizaciones',
    en: 'Applied AI & Automations',
    subtitle: {
      es: 'Sistemas multiagente con RAG y supervisión humana, evaluación de respuestas, MCP y flujos automatizados.',
      en: 'Human-supervised RAG multi-agent systems, response evaluation, MCP, and automated workflows.',
    },
  },
  {
    key: 'cloud-devops',
    es: 'Cloud, DevOps & Infraestructura',
    en: 'Cloud, DevOps & Infrastructure',
    subtitle: {
      es: 'Contenedores, pipelines CI/CD, despliegues en AWS, administración Linux, virtualización y seguridad de red.',
      en: 'Containers, CI/CD pipelines, AWS deployments, Linux administration, virtualization, and network security.',
    },
  },
];

// Chips del Hero (RF-003): selección curada, no un slice del array.
export const featuredStack = stack.filter((s) => s.featured);
