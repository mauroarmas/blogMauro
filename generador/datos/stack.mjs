// Repositorio maestro de competencias técnicas y metodológicas para CV Studio.
// Independiente de `src/content/stack.js` (web pública).

export const stack = [
  // Backend
  { name: 'Node.js, NestJS, Express', en: 'Node.js, NestJS, Express', layer: 'backend' },
  { name: 'Python, FastAPI', en: 'Python, FastAPI', layer: 'backend' },
  { name: 'TypeScript', en: 'TypeScript', layer: 'backend' },
  { name: 'Java, Spring Boot', en: 'Java, Spring Boot', layer: 'backend' },

  // Frontend
  { name: 'React', en: 'React', layer: 'frontend' },
  { name: 'Next.js', en: 'Next.js', layer: 'frontend' },
  { name: 'Vite', en: 'Vite', layer: 'frontend' },
  { name: 'HTML5, CSS3, Thymeleaf, HTMX', en: 'HTML5, CSS3, Thymeleaf, HTMX', layer: 'frontend' },

  // Datos
  { name: 'PostgreSQL, MySQL', en: 'PostgreSQL, MySQL', layer: 'datos' },
  { name: 'MongoDB, Redis', en: 'MongoDB, Redis', layer: 'datos' },
  { name: 'ChromaDB (Vector DB)', en: 'ChromaDB (Vector DB)', layer: 'datos' },
  { name: 'Prisma, Hibernate/JPA, Flyway', en: 'Prisma, Hibernate/JPA, Flyway', layer: 'datos' },

  // Cloud & DevOps
  { name: 'Proxmox VE, LXC', en: 'Proxmox VE, LXC', layer: 'cloud' },
  { name: 'Docker, OCI', en: 'Docker, OCI', layer: 'cloud' },
  { name: 'AWS, GCP', en: 'AWS, GCP', layer: 'cloud' },
  { name: 'CI/CD, GitHub Actions, TrueNAS', en: 'CI/CD, GitHub Actions, TrueNAS', layer: 'cloud' },

  // Redes & Sistemas
  { name: 'Redes TCP/IP, SDN', en: 'TCP/IP Networking, SDN', layer: 'redes' },
  { name: 'Administración de Sistemas Linux', en: 'Linux Systems Administration', layer: 'redes' },
  { name: 'Nginx, systemd, Tailscale, SSH/TLS', en: 'Nginx, systemd, Tailscale, SSH/TLS', layer: 'redes' },

  // IA y automatización
  { name: 'LangGraph, LangChain, Sistemas Multiagente', en: 'LangGraph, LangChain, Multi-Agent Systems', layer: 'ia' },
  { name: 'RAG, LLMs', en: 'RAG, LLMs', layer: 'ia' },
  { name: 'Spec-Driven Development (SDD)', en: 'Spec-Driven Development (SDD)', layer: 'ia' },
  { name: 'n8n, BullMQ', en: 'n8n, BullMQ', layer: 'ia' },

  // QA y Testing de Software
  { name: 'Pruebas Unitarias y E2E Automatizadas, Cypress, Postman', en: 'Automated Unit & E2E Testing, Cypress, Postman', layer: 'qa' },
  { name: 'Cucumber (BDD), JUnit 5', en: 'Cucumber (BDD), JUnit 5', layer: 'qa' },

  // Gestión de Proyectos y Procesos
  { name: 'Gestión de Proyectos (PMBOK)', en: 'Project Management (PMBOK)', layer: 'metodo' },
  { name: 'Gestión y Mejora de Procesos (Fichas de Procesos, KPIs/OKRs)', en: 'Process Management & Improvement (Process Sheets, KPIs/OKRs)', layer: 'metodo' },
  { name: 'Scrum, Jira', en: 'Scrum, Jira', layer: 'metodo' },
];

export const STACK_LAYERS = [
  { key: 'backend', es: 'Desarrollo de Software Backend', en: 'Backend Software Development' },
  { key: 'frontend', es: 'Desarrollo de Software Frontend', en: 'Frontend Software Development' },
  { key: 'datos', es: 'Datos y Bases de Datos', en: 'Data & Databases' },
  { key: 'cloud', es: 'Cloud & DevOps', en: 'Cloud & DevOps' },
  { key: 'redes', es: 'Redes & Sistemas', en: 'Networking & Systems' },
  { key: 'ia', es: 'IA y Automatización', en: 'AI & Automation' },
  { key: 'qa', es: 'QA y Testing de Software', en: 'QA & Software Testing' },
  { key: 'metodo', es: 'Gestión de Proyectos y Procesos', en: 'Project & Process Management' },
];
