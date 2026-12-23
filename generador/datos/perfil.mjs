// Repositorio maestro de identidad y presentación general para CV Studio.
// Independiente de `src/content/perfil.js` (web pública).

export const identidad = {
  fullName: 'Mauro Nahuel Armas',
  photo: '/mauro.png',
  phone: '+54 3865 505362',
};

export const perfil = {
  es: {
    name: 'Mauro Armas',
    role: 'Estudiante avanzado de Ingeniería en Sistemas de Información | Desarrollo Full-Stack (Enfoque Backend), IA Aplicada, Bases de Datos SQL y Cloud (AWS)',
    location: 'San Miguel de Tucumán, Argentina',
    languages: ['Español · nativo', 'Inglés · intermedio'],
    lead: 'Desarrollo de aplicaciones y APIs (TypeScript, Java y Python), agentes de IA, bases de datos relacionales e infraestructura sobre Linux, contenedores y AWS.',
    about:
      'Estudiante de 5.º año de Ingeniería en Sistemas de Información enfocado en desarrollo full-stack con prioridad en backend, inteligencia artificial aplicada, bases de datos relacionales e infraestructura cloud. Experiencia práctica en el diseño, construcción y despliegue de aplicaciones web, APIs transaccionales y sistemas multiagente con RAG bajo arquitecturas limpias, Spec-Driven Development (SDD), modelado y optimización SQL (PostgreSQL y MySQL), pruebas unitarias, BDD y E2E automatizadas, administración Linux y contenedores.\n\nComplemento mi perfil técnico con formación en Ingeniería en Sistemas, relevamiento y mejora de procesos, gestión ágil (Scrum) y definición de indicadores operativos (KPIs), alineando decisiones de arquitectura, datos e infraestructura con necesidades reales de operación.',
    email: 'mauro.armas14@gmail.com',
    github: 'https://github.com/mauroarmas',
    linkedin: 'https://www.linkedin.com/in/mauro-armas/',
    harvard: {
      headline: 'Estudiante avanzado de Ingeniería en Sistemas de Información | Desarrollo Backend & Full-Stack | IA Aplicada | SQL | Cloud (AWS)',
      summary:
        'Estudiante de 5.º año de Ingeniería en Sistemas de Información enfocado en desarrollo full-stack con prioridad en backend, inteligencia artificial aplicada, bases de datos relacionales e infraestructura cloud. Experiencia práctica en el diseño, construcción y despliegue de aplicaciones web, APIs transaccionales y sistemas multiagente con RAG bajo arquitecturas limpias, Spec-Driven Development (SDD), modelado y optimización SQL (PostgreSQL y MySQL), pruebas unitarias, BDD y E2E automatizadas, administración Linux y contenedores.\n\nComplemento mi perfil técnico con formación en Ingeniería en Sistemas, relevamiento y mejora de procesos, gestión ágil (Scrum) y definición de indicadores operativos (KPIs), alineando decisiones de arquitectura, datos e infraestructura con necesidades reales de operación.',
      interests: [
        { title: 'Backend, arquitectura y bases de datos SQL', text: 'Diseño APIs y sistemas multi-tenant en TypeScript (NestJS), Java (Spring Boot) y Python (FastAPI), priorizando modelado relacional, transacciones ACID, optimización de consultas y respaldos.' },
        { title: 'IA aplicada y automatización con control', text: 'Construyo ecosistemas multiagente con RAG y flujos asíncronos (LangGraph, n8n, BullMQ/Redis) con supervisión humana, idempotencia y monitoreo de latencia y costos.' },
        { title: 'Cloud, contenedores e infraestructura', text: 'Opero plataformas reproducibles con Linux, Docker, GitHub Actions (CI/CD), virtualización (Proxmox VE) y AWS bajo prácticas de seguridad y aislamiento de red.' },
      ],
    },
  },
  en: {
    name: 'Mauro Armas',
    role: 'Advanced Information Systems Engineering Student | Full-Stack Development (Backend Focus), Applied AI, SQL Databases & Cloud (AWS)',
    location: 'San Miguel de Tucumán, Argentina',
    languages: ['Spanish · native', 'English · intermediate'],
    lead: 'Application and API development (TypeScript, Java, and Python), AI agents, relational databases, and Linux/Docker/AWS infrastructure.',
    about:
      'Fifth-year Information Systems Engineering student focused on backend-first full-stack development, applied artificial intelligence, relational databases, and cloud infrastructure. Hands-on experience designing, building, and deploying web applications, transactional APIs, and RAG multi-agent systems using Clean Architecture, Spec-Driven Development (SDD), SQL modeling and query optimization (PostgreSQL and MySQL), automated unit, BDD, and E2E testing, Linux administration, and containers.\n\nComplements this technical foundation with systems-engineering training in process discovery, Agile delivery (Scrum), and operational KPI tracking to align architecture, data, and infrastructure decisions with real business needs.',
    email: 'mauro.armas14@gmail.com',
    github: 'https://github.com/mauroarmas',
    linkedin: 'https://www.linkedin.com/in/mauro-armas/',
    harvard: {
      headline: 'Advanced Information Systems Engineering Student | Backend & Full-Stack Development | Applied AI | SQL | Cloud (AWS)',
      summary:
        'Fifth-year Information Systems Engineering student focused on backend-first full-stack development, applied artificial intelligence, relational databases, and cloud infrastructure. Hands-on experience designing, building, and deploying web applications, transactional APIs, and RAG multi-agent systems using Clean Architecture, Spec-Driven Development (SDD), SQL modeling and query optimization (PostgreSQL and MySQL), automated unit, BDD, and E2E testing, Linux administration, and containers.\n\nComplements this technical foundation with systems-engineering training in process discovery, Agile delivery (Scrum), and operational KPI tracking to align architecture, data, and infrastructure decisions with real business needs.',
      interests: [
        { title: 'Backend, architecture & SQL databases', text: 'I design APIs and multi-tenant systems in TypeScript (NestJS), Java (Spring Boot), and Python (FastAPI), prioritizing relational modeling, ACID transactions, query optimization, and backups.' },
        { title: 'Governed applied AI & automation', text: 'I build RAG multi-agent systems and async pipelines (LangGraph, n8n, BullMQ/Redis) with human-in-the-loop oversight, idempotency, and latency/cost telemetry.' },
        { title: 'Cloud, containers & infrastructure', text: 'I run reproducible stacks across Linux, Docker, GitHub Actions CI/CD, private cloud (Proxmox VE), and AWS with network isolation and security controls.' },
      ],
    },
  },
};

export function getPerfil(locale) {
  return { ...identidad, ...(perfil[locale] || perfil.es) };
}
