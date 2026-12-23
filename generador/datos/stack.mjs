// Repositorio maestro de competencias técnicas para CV Studio.
// Orden de lenguajes: TypeScript → Java → Python. Nube pública principal: AWS.

export const stack = [
  // Backend (TS → Java → Python)
  { name: 'TypeScript, Node.js, NestJS, Express', en: 'TypeScript, Node.js, NestJS, Express', layer: 'backend' },
  { name: 'Java 21, Spring Boot 3, Spring Security', en: 'Java 21, Spring Boot 3, Spring Security', layer: 'backend' },
  { name: 'Python, FastAPI', en: 'Python, FastAPI', layer: 'backend' },
  { name: 'Arquitectura Limpia, APIs REST, JWT, RBAC', en: 'Clean Architecture, REST APIs, JWT, RBAC', layer: 'backend' },

  // Frontend
  { name: 'React, Next.js, Vite', en: 'React, Next.js, Vite', layer: 'frontend' },
  { name: 'HTML5, CSS3, Tailwind CSS, Thymeleaf, HTMX', en: 'HTML5, CSS3, Tailwind CSS, Thymeleaf, HTMX', layer: 'frontend' },

  // Bases de Datos SQL y Caché
  { name: 'PostgreSQL, MySQL 8 (SQL, Optimización y Respaldos)', en: 'PostgreSQL, MySQL 8 (SQL, Optimization & Backups)', layer: 'datos' },
  { name: 'Prisma, Hibernate/JPA, Flyway', en: 'Prisma, Hibernate/JPA, Flyway', layer: 'datos' },
  { name: 'Redis, BullMQ, MongoDB, ChromaDB (Vector DB)', en: 'Redis, BullMQ, MongoDB, ChromaDB (Vector DB)', layer: 'datos' },

  // IA Aplicada y Automatización
  { name: 'LangGraph, LangChain, Sistemas Multiagente', en: 'LangGraph, LangChain, Multi-Agent Systems', layer: 'ia' },
  { name: 'LLMs, RAG, Spec-Driven Development (SDD)', en: 'LLMs, RAG, Spec-Driven Development (SDD)', layer: 'ia' },
  { name: 'n8n, MCP, Webhooks, TensorFlow / Keras (CNN)', en: 'n8n, MCP, Webhooks, TensorFlow / Keras (CNN)', layer: 'ia' },

  // Cloud, DevOps e Infraestructura
  { name: 'AWS, Docker, Docker Compose, Imágenes OCI', en: 'AWS, Docker, Docker Compose, OCI Images', layer: 'cloud' },
  { name: 'CI/CD con GitHub Actions, Linux (Debian / Ubuntu)', en: 'GitHub Actions CI/CD, Linux (Debian / Ubuntu)', layer: 'cloud' },
  { name: 'Proxmox VE, LXC, TrueNAS', en: 'Proxmox VE, LXC, TrueNAS', layer: 'cloud' },
  { name: 'Redes TCP/IP, SDN, Nginx, SSH/TLS, Tailscale', en: 'TCP/IP Networking, SDN, Nginx, SSH/TLS, Tailscale', layer: 'cloud' },

  // Testing y Prácticas de Ingeniería
  { name: 'JUnit 5, Testcontainers, Cucumber (BDD)', en: 'JUnit 5, Testcontainers, Cucumber (BDD)', layer: 'qa' },
  { name: 'Cypress (E2E), Pruebas Unitarias, Postman', en: 'Cypress (E2E), Unit Testing, Postman', layer: 'qa' },
  { name: 'Scrum, Relevamiento de Procesos, KPIs', en: 'Scrum, Process Discovery, KPIs', layer: 'qa' },
];

export const STACK_LAYERS = [
  { key: 'backend', es: 'Desarrollo Backend y Arquitectura', en: 'Backend Development & Architecture' },
  { key: 'frontend', es: 'Desarrollo Frontend', en: 'Frontend Development' },
  { key: 'datos', es: 'Bases de Datos SQL y Mensajería', en: 'SQL Databases & Messaging' },
  { key: 'ia', es: 'IA Aplicada y Automatización', en: 'Applied AI & Automation' },
  { key: 'cloud', es: 'Cloud (AWS), DevOps e Infraestructura', en: 'Cloud (AWS), DevOps & Infrastructure' },
  { key: 'qa', es: 'Testing y Prácticas de Ingeniería', en: 'Testing & Engineering Practices' },
];
