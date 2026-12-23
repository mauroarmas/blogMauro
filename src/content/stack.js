// Competencias técnicas agrupadas por los 5 roles definidos en CV Studio (sin nivel
// numérico ni porcentual — RF-005). Solo tecnologías y prácticas de alto valor para
// reclutadores y equipos técnicos.
//
// `featured: true` marca los chips destacados del Hero.

export const stack = [
  // 1. Desarrollo (Full-Stack · Enfoque Backend)
  { name: 'Node.js, NestJS, TypeScript', en: 'Node.js, NestJS, TypeScript', layer: 'desarrollo', featured: true },
  { name: 'Python, FastAPI', en: 'Python, FastAPI', layer: 'desarrollo', featured: true },
  { name: 'Java 21, Spring Boot 3', en: 'Java 21, Spring Boot 3', layer: 'desarrollo', featured: true },
  { name: 'React, Next.js', en: 'React, Next.js', layer: 'desarrollo', featured: true },
  { name: 'PostgreSQL, MySQL, Redis · Testing (JUnit 5, Cypress, BDD)', en: 'PostgreSQL, MySQL, Redis · Testing (JUnit 5, Cypress, BDD)', layer: 'desarrollo', featured: true },

  // 2. IA y Automatizaciones
  { name: 'LangGraph, Sistemas Multiagente', en: 'LangGraph, Multi-Agent Systems', layer: 'ia-automatizaciones', featured: true },
  { name: 'LLMs, RAG, ChromaDB', en: 'LLMs, RAG, ChromaDB', layer: 'ia-automatizaciones' },
  { name: 'n8n, Webhooks, Colas (BullMQ)', en: 'n8n, Webhooks, Queues (BullMQ)', layer: 'ia-automatizaciones' },
  { name: 'Python, TensorFlow / Keras (CNN)', en: 'Python, TensorFlow / Keras (CNN)', layer: 'ia-automatizaciones' },
  { name: 'Spec-Driven Development (SDD)', en: 'Spec-Driven Development (SDD)', layer: 'ia-automatizaciones' },

  // 3. Cloud & DevOps
  { name: 'Docker, Docker Compose', en: 'Docker, Docker Compose', layer: 'cloud-devops', featured: true },
  { name: 'CI/CD (GitHub Actions)', en: 'CI/CD (GitHub Actions)', layer: 'cloud-devops' },
  { name: 'AWS, Google Cloud (GCP)', en: 'AWS, Google Cloud (GCP)', layer: 'cloud-devops' },
  { name: 'Proxmox VE, Linux', en: 'Proxmox VE, Linux', layer: 'cloud-devops' },

  // 4. Redes y Soporte IT
  { name: 'Redes TCP/IP, VLANs, Routing & Switching', en: 'TCP/IP Networking, VLANs, Routing & Switching', layer: 'redes-soporte-it' },
  { name: 'Linux y Windows Server (Usuarios y Permisos)', en: 'Linux & Windows Server (Users & Permissions)', layer: 'redes-soporte-it' },
  { name: 'Seguridad de Red (SDN, Nginx, SSH/TLS)', en: 'Network Security (SDN, Nginx, SSH/TLS)', layer: 'redes-soporte-it' },
  { name: 'Virtualización y Contenedores (Proxmox, LXC)', en: 'Virtualization & Containers (Proxmox, LXC)', layer: 'redes-soporte-it' },

  // 5. Analista Funcional, BI & Datos
  { name: 'SQL y Modelado Relacional (PostgreSQL, MySQL)', en: 'SQL & Relational Modeling (PostgreSQL, MySQL)', layer: 'analista-funcional-bi' },
  { name: 'Power BI, KPIs y OKRs', en: 'Power BI, KPIs & OKRs', layer: 'analista-funcional-bi' },
  { name: 'Análisis Funcional y Requerimientos (BDD / SDD)', en: 'Functional Analysis & Requirements (BDD / SDD)', layer: 'analista-funcional-bi' },
  { name: 'Gestión de Proyectos y Procesos (PMBOK, Scrum, Jira)', en: 'Project & Process Management (PMBOK, Scrum, Jira)', layer: 'analista-funcional-bi' },
];

export const STACK_LAYERS = [
  { key: 'desarrollo', span: 'half', es: 'Desarrollo (Enfoque Backend)', en: 'Development (Backend Focus)' },
  { key: 'ia-automatizaciones', span: 'half', es: 'IA y Automatizaciones', en: 'AI & Automations' },
  { key: 'cloud-devops', span: 'third', es: 'Cloud & DevOps', en: 'Cloud & DevOps' },
  { key: 'redes-soporte-it', span: 'third', es: 'Redes y Soporte IT', en: 'Networking & IT Support' },
  { key: 'analista-funcional-bi', span: 'third', es: 'Analista Funcional, BI & Datos', en: 'Functional, BI & Data Analyst' },
];

// Chips del Hero (RF-003): selección curada, no un slice del array.
export const featuredStack = stack.filter((s) => s.featured);
