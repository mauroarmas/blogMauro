// Perfil CV: Desarrollador Full-Stack (Enfoque Backend + SQL + IA y Automatizaciones)
// Orden de lenguajes: TypeScript (NestJS) → Java 21 (Spring Boot 3) → Python (FastAPI).
// Cubre vacantes Backend / Full-Stack y postulaciones locales de Bases de Datos / DBA Jr. (PostgreSQL y MySQL).

export const perfilCv = {
  id: 'desarrollo',
  order: 1,
  fileSlug: 'desarrollo',
  label: {
    es: 'Desarrollador Full-Stack (Enfoque Backend & SQL)',
    en: 'Full-Stack Developer (Backend & SQL Focus)',
  },
  description: {
    es: 'Enfocado en Backend y Full-Stack (TypeScript/NestJS → Java 21/Spring Boot 3 → Python/FastAPI) + React/Next.js, SQL avanzado (PostgreSQL/MySQL, optimización y respaldos), Redis/BullMQ, Testing (JUnit 5, Testcontainers, BDD, Cypress), Docker/AWS e IA.',
    en: 'Focused on Backend and Full-Stack (TypeScript/NestJS → Java 21/Spring Boot 3 → Python/FastAPI) + React/Next.js, advanced SQL (PostgreSQL/MySQL, optimization & backups), Redis/BullMQ, Testing (JUnit 5, Testcontainers, BDD, Cypress), Docker/AWS, and AI.',
  },
  projects: ['trimia', 'nube-privada', 'gestion-multi-gimnasio', 'guardia-medica'],
  appliedSlugs: ['trimia', 'nube-privada'],
  i18n: {
    es: {
      role: 'Estudiante avanzado de Ingeniería en Sistemas de Información y Desarrollador Full-Stack (Enfoque Backend) | TypeScript (NestJS), Java (Spring Boot), Python (FastAPI), React y SQL',
      lead: 'Diseño de APIs REST, sistemas transaccionales multi-tenant, bases de datos SQL optimizadas, workers asíncronos e integraciones con IA.',
      about:
        'Estudiante de 5.º año de Ingeniería en Sistemas de Información con perfil integral en desarrollo full-stack con foco principal en backend, arquitectura de software y bases de datos relacionales, complementado con infraestructura y automatizaciones con IA generativa. Experiencia práctica construyendo productos digitales de punta a punta: APIs, plataformas transaccionales multi-tenant, modelado y optimización SQL (PostgreSQL y MySQL), flujos asíncronos con colas de mensajería e interfaces web claras bajo arquitecturas limpias, Spec-Driven Development (SDD) y pruebas unitarias, de integración, BDD, E2E y de carga automatizadas.\n\nComplemento mi perfil técnico con formación en Ingeniería en Sistemas, relevamiento de procesos, gestión ágil (Scrum) y seguimiento de indicadores operativos (KPIs), traduciendo reglas de negocio complejas en soluciones confiables, trazables y listas para producción.',
      harvard: {
        headline: 'Estudiante avanzado de Ingeniería en Sistemas de Información y Desarrollador Full-Stack (Enfoque Backend) | TypeScript · NestJS · Java 21 · Spring Boot 3 · Python · FastAPI · React · PostgreSQL / MySQL',
        summary:
          'Estudiante de 5.º año de Ingeniería en Sistemas de Información con perfil integral en desarrollo full-stack con foco principal en backend, arquitectura de software y bases de datos relacionales, complementado con infraestructura y automatizaciones con IA generativa. Experiencia práctica construyendo productos digitales de punta a punta: APIs, plataformas transaccionales multi-tenant, modelado y optimización SQL (PostgreSQL y MySQL), flujos asíncronos con colas de mensajería e interfaces web claras bajo arquitecturas limpias, Spec-Driven Development (SDD) y pruebas unitarias, de integración, BDD, E2E y de carga automatizadas.\n\nComplemento mi perfil técnico con formación en Ingeniería en Sistemas, relevamiento de procesos, gestión ágil (Scrum) y seguimiento de indicadores operativos (KPIs), traduciendo reglas de negocio complejas en soluciones confiables, trazables y listas para producción.',
        interests: [
          { title: 'Arquitectura Limpia y dominio', text: 'Modelo reglas de negocio complejas con separación estricta de capas, puertos e interfaces, aislamiento multi-tenant, transacciones ACID y control de concurrencia.' },
          { title: 'Producto punta a punta y asíncrono', text: 'Conecto interfaces claras con APIs, colas de trabajo tolerantes a reintentos (BullMQ, Redis, workers) e integraciones automatizadas con IA bajo control humano.' },
          { title: 'Calidad verificable y rendimiento', text: 'Valido servicios y flujos con pruebas unitarias, BDD, E2E e integración sobre contenedores reales (JUnit 5, Testcontainers, Cypress) en CI/CD y ensayos p95.' },
        ],
      },
      skills: [
        {
          key: 'backend',
          label: 'Backend y Arquitectura',
          harvardLabel: 'Backend y Arquitectura',
          items: [
            'Node.js, NestJS, Express, TypeScript',
            'Java 21, Spring Boot 3, Spring Security, Spring Data JPA / Hibernate',
            'Python, FastAPI, Workers y Cola de Mensajería (BullMQ)',
            'Arquitectura Limpia, SOLID, APIs RESTful, Webhooks, JWT, Argon2, RBAC',
          ],
        },
        {
          key: 'frontend',
          label: 'Frontend e Interfaces Web',
          harvardLabel: 'Frontend',
          items: [
            'React, Next.js, JavaScript (ES6+), Vite, HTML5, CSS3, Tailwind CSS',
            'Diseño Responsive, Paneles en tiempo real, Thymeleaf, HTMX',
          ],
        },
        {
          key: 'datos',
          label: 'Bases de Datos SQL y Caché',
          harvardLabel: 'Bases de Datos SQL y Mensajería',
          items: [
            'PostgreSQL, MySQL 8, Modelado Relacional, Índices, Optimización de Consultas, Transacciones ACID y Respaldos',
            'Flyway, Prisma, JPA/Hibernate, Control de Permisos, Redis, MongoDB, ChromaDB',
          ],
        },
        {
          key: 'qa',
          label: 'Testing, DevOps e Infraestructura',
          harvardLabel: 'Testing y DevOps',
          items: [
            'JUnit 5, Testcontainers, Cucumber (BDD), Cypress, Carga (p95), Postman',
            'Docker, Docker Compose, OCI, GitHub Actions (CI/CD), Linux, Nginx, AWS',
          ],
        },
        {
          key: 'ia',
          label: 'IA Aplicada, Automatizaciones y Prácticas',
          harvardLabel: 'IA, Automatizaciones y Prácticas',
          items: [
            'LangGraph, RAG con permisos, LLMs, n8n, Spec-Driven Development (SDD), Scrum',
          ],
        },
      ],
    },
    en: {
      role: 'Advanced Information Systems Engineering Student & Full-Stack Developer (Backend Focus) | TypeScript (NestJS), Java (Spring Boot), Python (FastAPI), React & SQL',
      lead: 'Designing REST APIs, multi-tenant transactional systems, optimized SQL databases, async workers, and AI integrations.',
      about:
        'Fifth-year Information Systems Engineering student with a well-rounded profile in full-stack development focused primarily on backend, software architecture, and relational databases, complemented by infrastructure and generative AI automations. Hands-on experience building end-to-end digital products: APIs, multi-tenant transactional platforms, SQL data modeling and query optimization (PostgreSQL and MySQL), idempotent asynchronous message-queue workflows, and clear web interfaces under Clean Architecture, Spec-Driven Development (SDD), and automated unit, integration, BDD, E2E, and load testing.\n\nComplements this technical background with systems-engineering training in process discovery, Agile delivery (Scrum), and operational KPI tracking to translate complex business rules into reliable, auditable, production-ready solutions.',
      harvard: {
        headline: 'Advanced Information Systems Engineering Student & Full-Stack Developer (Backend Focus) | TypeScript · NestJS · Java 21 · Spring Boot 3 · Python · FastAPI · React · PostgreSQL / MySQL',
        summary:
          'Fifth-year Information Systems Engineering student with a well-rounded profile in full-stack development focused primarily on backend, software architecture, and relational databases, complemented by infrastructure and generative AI automations. Hands-on experience building end-to-end digital products: APIs, multi-tenant transactional platforms, SQL data modeling and query optimization (PostgreSQL and MySQL), idempotent asynchronous message-queue workflows, and clear web interfaces under Clean Architecture, Spec-Driven Development (SDD), and automated unit, integration, BDD, E2E, and load testing.\n\nComplements this technical background with systems-engineering training in process discovery, Agile delivery (Scrum), and operational KPI tracking to translate complex business rules into reliable, auditable, production-ready solutions.',
        interests: [
          { title: 'Clean Architecture & domain', text: 'I model complex business rules with strict layer boundaries, explicit ports/interfaces, multi-tenant isolation, ACID transactions, and concurrency safety.' },
          { title: 'End-to-end & async products', text: 'I pair clear web interfaces with retry-safe queues (BullMQ, Redis, workers), transactional APIs, and human-supervised AI workflow automations.' },
          { title: 'Verifiable quality & performance', text: 'I validate services and UI flows through unit, BDD, E2E, and real-container integration suites (JUnit 5, Testcontainers, Cypress) in CI/CD plus p95 load tests.' },
        ],
      },
      skills: [
        {
          key: 'backend',
          label: 'Backend & Architecture',
          harvardLabel: 'Backend & Architecture',
          items: [
            'Node.js, NestJS, Express, TypeScript',
            'Java 21, Spring Boot 3, Spring Security, Spring Data JPA / Hibernate',
            'Python, FastAPI, Workers & Message Queues (BullMQ)',
            'Clean Architecture, SOLID, RESTful APIs, Webhooks, JWT, Argon2, RBAC',
          ],
        },
        {
          key: 'frontend',
          label: 'Frontend & Web Interfaces',
          harvardLabel: 'Frontend',
          items: [
            'React, Next.js, JavaScript (ES6+), Vite, HTML5, CSS3, Tailwind CSS',
            'Responsive Design, Real-time Dashboards, Thymeleaf, HTMX',
          ],
        },
        {
          key: 'datos',
          label: 'SQL Databases & Caching',
          harvardLabel: 'SQL Databases & Messaging',
          items: [
            'PostgreSQL, MySQL 8, Relational Modeling, Indexing, Query Optimization, ACID Transactions & Backups',
            'Flyway, Prisma, JPA/Hibernate, Access Control, Redis, MongoDB, ChromaDB',
          ],
        },
        {
          key: 'qa',
          label: 'Testing, DevOps & Infrastructure',
          harvardLabel: 'Testing & DevOps',
          items: [
            'JUnit 5, Testcontainers, Cucumber (BDD), Cypress, Load Tests (p95), Postman',
            'Docker, Docker Compose, OCI, GitHub Actions (CI/CD), Linux, Nginx, AWS',
          ],
        },
        {
          key: 'ia',
          label: 'Applied AI, Automations & Practices',
          harvardLabel: 'AI, Automations & Practices',
          items: [
            'LangGraph, Permission-Filtered RAG, LLMs, n8n, Spec-Driven Development (SDD), Scrum',
          ],
        },
      ],
    },
  },
  projectOverrides: {
    trimia: {
      i18n: {
        es: {
          harvard: {
            role: 'Desarrollador Full-Stack, Backend e IA (NestJS / React) · Tesis de grado (UTN-FRT)',
          },
          bullets: [
            'Construí el backend en NestJS y TypeScript con PostgreSQL (Prisma), desacoplando webhooks autenticados de WhatsApp/n8n mediante colas asíncronas en BullMQ y Redis con idempotencia, reintentos acotados y control de versión ante operaciones concurrentes.',
            'Implementé cierre transaccional de ventas financiadas, recuperación de conocimiento (RAG en ChromaDB) filtrada por permisos y un panel operativo en React en tiempo real para supervisión humana y auditoría completa de conversaciones.',
          ],
        },
        en: {
          harvard: {
            role: 'Full-Stack, Backend & AI Developer (NestJS / React) · Degree Thesis (UTN-FRT)',
          },
          bullets: [
            'Engineered the NestJS and TypeScript backend with PostgreSQL (Prisma), decoupling authenticated WhatsApp/n8n webhooks via BullMQ and Redis async queues with idempotency, bounded retries, and versioned concurrency control.',
            'Implemented transactional financed-sale closings, permission-filtered ChromaDB RAG retrieval, and a real-time React operational dashboard for human-in-the-loop supervision and full conversation audit trails.',
          ],
        },
      },
    },
    'nube-privada': {
      i18n: {
        es: {
          harvard: {
            role: 'Desarrollador Backend y Full-Stack (Python / FastAPI / React) · Práctica Supervisada',
          },
          bullets: [
            'Desarrollé la API REST en Python/FastAPI, un worker asíncrono respaldado por PostgreSQL y el portal web en React para orquestar despliegues LXC/Docker sobre Proxmox VE sin exponer credenciales del hipervisor, con reserva transaccional de CPU, RAM y disco.',
            'Validé concurrencia sobre PostgreSQL real, reconciliación de estados ante fallos asíncronos, más de 900 pruebas automatizadas y un ensayo de carga con 100 servicios y 12,96 M de observaciones manteniendo latencia p95 ≤ 3 s.',
          ],
        },
        en: {
          harvard: {
            role: 'Backend & Full-Stack Developer (Python / FastAPI / React) · Supervised Practicum',
          },
          bullets: [
            'Developed the Python/FastAPI REST API, a PostgreSQL-backed async worker, and the React self-service portal to orchestrate LXC/Docker deployments on Proxmox VE without exposing hypervisor credentials, enforcing transactional CPU, RAM, and storage reservations.',
            'Validated concurrency against real PostgreSQL, state reconciliation on async failures, 900+ automated tests, and a load benchmark across 100 services and 12.96M observations sustaining p95 latency ≤ 3 s.',
          ],
        },
      },
    },
    'gestion-multi-gimnasio': {
      i18n: {
        es: {
          bullets: [
            'Diseñé y migré un sistema de escritorio heredado hacia una arquitectura SaaS web multi-tenant con Java 21, Spring Boot 3, Thymeleaf y HTMX, implementando aislamiento lógico de datos por gimnasio, autenticación y RBAC con Spring Security y reglas comerciales configurables por tenant.',
            'Modelé la persistencia transaccional en PostgreSQL con JPA/Hibernate y migraciones versionadas en Flyway (membresías, pagos parciales, estados de cuenta y reservas con control de cupo), validada mediante pruebas de integración reales con JUnit 5 y Testcontainers en GitHub Actions CI.',
          ],
        },
        en: {
          bullets: [
            'Architected and migrated a legacy desktop system into a multi-tenant web SaaS using Java 21, Spring Boot 3, Thymeleaf, and HTMX, implementing per-gym tenant data isolation, Spring Security authentication/RBAC, and tenant-configurable business rules.',
            'Modeled transactional persistence in PostgreSQL with JPA/Hibernate and versioned Flyway migrations (memberships, partial payments, balances, and capacity-checked class bookings), verified by JUnit 5 and Testcontainers integration tests in GitHub Actions CI.',
          ],
        },
      },
    },
    'guardia-medica': {
      i18n: {
        es: {
          bullets: [
            'Implementé un backend modular en Arquitectura Limpia de 4 capas desacopladas mediante 17 puertos/interfaces de dominio, value objects con invariantes clínicos estrictos, persistencia SQL sobre MySQL 8, interfaz React/Vite y autenticación segura JWT/Argon2.',
            'Desarrollé la lógica determinista de priorización clínica (5 niveles de urgencia con desempate FIFO) respaldada por 31 pruebas unitarias y 5 escenarios BDD en Cucumber ejecutados automáticamente en cada Pull Request mediante GitHub Actions.',
          ],
        },
        en: {
          bullets: [
            'Implemented a modular 4-layer Clean Architecture backend decoupled via 17 domain ports/interfaces, clinical value objects enforcing strict invariants, SQL persistence on MySQL 8, a React/Vite frontend, and JWT/Argon2 authentication.',
            'Engineered deterministic clinical triage prioritization (5 severity tiers with FIFO tie-breaking) backed by 31 unit tests and 5 Cucumber BDD scenarios running automatically on every Pull Request via GitHub Actions.',
          ],
        },
      },
    },
  },
};
