// Perfil CV: Cloud & DevOps Trainee / Jr. (Linux / Docker / CI-CD / GCP / AWS / Proxmox)
// Orientado a roles de Cloud Engineer Jr., DevOps Trainee/Jr., Platform Engineering e Infraestructura Cloud/Linux.

export const perfilCv = {
  id: 'cloud-devops',
  order: 3,
  fileSlug: 'cloud-devops',
  label: {
    es: 'Cloud & DevOps Trainee / Jr.',
    en: 'Cloud & DevOps Trainee / Jr.',
  },
  description: {
    es: 'Enfocado en Linux, Docker/OCI, CI/CD (GitHub Actions), Cloud (AWS / GCP), Proxmox VE/LXC, Redes/Seguridad (SDN, SSH/TLS, Nginx, Tailscale) y Python.',
    en: 'Focused on Linux, Docker/OCI, CI/CD (GitHub Actions), Cloud (AWS / GCP), Proxmox VE/LXC, Networking/Security (SDN, SSH/TLS, Nginx, Tailscale), and Python.',
  },
  projects: ['nube-privada', 'trimia', 'gestion-multi-gimnasio', 'guardia-medica'],
  appliedSlugs: ['nube-privada', 'trimia'],
  i18n: {
    es: {
      role: 'Estudiante avanzado de Ingeniería en Sistemas de Información y Cloud & DevOps Jr. | Linux, Docker, CI/CD (GitHub Actions), Virtualización (Proxmox) y Cloud (AWS / GCP)',
      lead: 'Automatización de infraestructura, contenedores, pipelines CI/CD y operación de plataformas sobre Linux y nube privada/pública.',
      about:
        'Estudiante de 5.º año de Ingeniería en Sistemas de Información orientado a infraestructura cloud, prácticas DevOps e ingeniería de plataformas, respaldado por una sólida base en desarrollo y arquitectura de software. Experiencia práctica en administración de servidores Linux, virtualización, orquestación de contenedores y aprovisionamiento automatizado de servicios bajo entornos reproducibles, integración y despliegue continuo (CI/CD), pruebas automatizadas, aislamiento y seguridad de red, y monitoreo de disponibilidad y latencia bajo carga.\n\nComplemento mi perfil técnico con formación en gestión de proyectos (PMBOK, Scrum) y conocimientos en estandarización y mejora continua de procesos, gestión de capacidad y calidad, y seguimiento de indicadores operativos (KPIs y OKRs), asegurando infraestructuras estables, auditables y alineadas con las necesidades reales de operación.',
      harvard: {
        headline: 'Estudiante avanzado de Ingeniería en Sistemas de Información y Cloud & DevOps Trainee / Jr. | Linux · Docker · CI/CD (GitHub Actions) · AWS / GCP · Proxmox · Python',
        summary:
          'Estudiante de 5.º año de Ingeniería en Sistemas de Información orientado a infraestructura cloud, prácticas DevOps e ingeniería de plataformas, respaldado por una sólida base en desarrollo y arquitectura de software. Experiencia práctica en administración de servidores Linux, virtualización, orquestación de contenedores y aprovisionamiento automatizado de servicios bajo entornos reproducibles, integración y despliegue continuo (CI/CD), pruebas automatizadas, aislamiento y seguridad de red, y monitoreo de disponibilidad y latencia bajo carga.\n\nComplemento mi perfil técnico con formación en gestión de proyectos (PMBOK, Scrum) y conocimientos en estandarización y mejora continua de procesos, gestión de capacidad y calidad, y seguimiento de indicadores operativos (KPIs y OKRs), asegurando infraestructuras estables, auditables y alineadas con las necesidades reales de operación.',
        interests: [
          { title: 'Automatización y plataformas', text: 'Reemplazo aprovisionamientos manuales por catálogos reproducibles, orquestadores en Python, contenedores Docker/LXC y control transaccional de recursos.' },
          { title: 'CI/CD y entornos efímeros', text: 'Integro pipelines en GitHub Actions con builds, migraciones SQL versionadas (Flyway) y pruebas contra contenedores reales (Testcontainers) en cada PR.' },
          { title: 'Seguridad de red y observabilidad', text: 'Aplico aislamiento de red (SDN), cifrado TLS/HTTPS, acceso SSH por clave pública, túneles seguros y telemetría de consumo y latencia p95.' },
        ],
      },
      skills: [
        {
          key: 'cloud',
          label: 'Contenedores, CI/CD y DevOps',
          harvardLabel: 'Contenedores y CI/CD',
          items: [
            'Docker, Docker Compose, Imágenes OCI, Entornos reproducibles multi-servicio',
            'CI/CD con GitHub Actions (Pipelines de testing, quality gates en PRs y automatización)',
            'Git, Migraciones de esquema versionadas (Flyway), Entornos efímeros con Testcontainers',
          ],
        },
        {
          key: 'cloud',
          label: 'Cloud Computing y Virtualización',
          harvardLabel: 'Cloud y Virtualización',
          items: [
            'Proxmox VE (Clústeres multi-nodo, Máquinas Virtuales y Contenedores LXC), TrueNAS',
            'Nube Pública: AWS y Google Cloud Platform (GCP · fundamentos y arquitectura de despliegue)',
            'Modelos de servicio IaaS, PaaS y SaaS, Gestión de capacidad (CPU, RAM y almacenamiento)',
          ],
        },
        {
          key: 'redes',
          label: 'Linux, Redes y Seguridad',
          harvardLabel: 'Linux, Redes y Seguridad',
          items: [
            'Linux (Debian / Ubuntu), systemd, Nginx (Reverse Proxy), diagnóstico de servicios',
            'Redes TCP/IP, SDN (Aislamiento de Red), SSH (clave pública), TLS/HTTPS, Tailscale',
          ],
        },
        {
          key: 'backend',
          label: 'Automatización, Datos y Observabilidad',
          harvardLabel: 'Automatización y Datos',
          items: [
            'Python (FastAPI / workers de orquestación), Scripting, TypeScript/Node.js, Java',
            'PostgreSQL, MariaDB/MySQL (conexiones cifradas TLS), Redis, Telemetría y latencia p95',
          ],
        },
      ],
    },
    en: {
      role: 'Advanced Information Systems Engineering Student & Cloud / DevOps Jr. | Linux, Docker, CI/CD (GitHub Actions), Virtualization (Proxmox) & Cloud (AWS / GCP)',
      lead: 'Infrastructure automation, container orchestration, CI/CD pipelines, and platform engineering on Linux and private/public cloud.',
      about:
        'Fifth-year Information Systems Engineering student focused on cloud infrastructure, DevOps practices, and platform engineering, backed by a solid foundation in software development and architecture. Hands-on experience in Linux server administration, virtualization, container orchestration, and automated service provisioning across reproducible environments, CI/CD pipelines, automated testing, network isolation and security, and availability and latency monitoring under load.\n\nComplements this technical background with training in project management (PMBOK, Scrum) and knowledge of process standardization and continuous improvement, capacity and quality management, and operational KPI/OKR tracking to deliver stable, auditable infrastructure aligned with real operational needs.',
      harvard: {
        headline: 'Advanced Information Systems Engineering Student & Cloud / DevOps Trainee / Jr. | Linux · Docker · CI/CD (GitHub Actions) · AWS / GCP · Proxmox · Python',
        summary:
          'Fifth-year Information Systems Engineering student focused on cloud infrastructure, DevOps practices, and platform engineering, backed by a solid foundation in software development and architecture. Hands-on experience in Linux server administration, virtualization, container orchestration, and automated service provisioning across reproducible environments, CI/CD pipelines, automated testing, network isolation and security, and availability and latency monitoring under load.\n\nComplements this technical background with training in project management (PMBOK, Scrum) and knowledge of process standardization and continuous improvement, capacity and quality management, and operational KPI/OKR tracking to deliver stable, auditable infrastructure aligned with real operational needs.',
        interests: [
          { title: 'Platform & infra automation', text: 'I replace manual environment setup with self-service catalogs, Python orchestration workers, LXC/Docker templates, and transactional resource reservations.' },
          { title: 'CI/CD & ephemeral environments', text: 'I build GitHub Actions pipelines running builds, versioned SQL migrations (Flyway), and real-container integration tests (Testcontainers) on every PR.' },
          { title: 'Network security & observability', text: 'I enforce SDN network isolation, TLS/HTTPS encryption, public-key SSH, secure mesh tunnels, and p95 latency and resource telemetry.' },
        ],
      },
      skills: [
        {
          key: 'cloud',
          label: 'Containers, CI/CD & DevOps',
          harvardLabel: 'Containers & CI/CD',
          items: [
            'Docker, Docker Compose, OCI Images, Multi-Service Reproducible Stacks',
            'GitHub Actions CI/CD (Automated Testing Pipelines, PR Quality Gates & Builds)',
            'Git, Versioned Database Migrations (Flyway), Ephemeral DBs with Testcontainers',
          ],
        },
        {
          key: 'cloud',
          label: 'Cloud Computing & Virtualization',
          harvardLabel: 'Cloud & Virtualization',
          items: [
            'Proxmox VE (Multi-Node Clusters, Virtual Machines & LXC Containers), TrueNAS',
            'Public Cloud: AWS & Google Cloud Platform (GCP · cloud architecture & deployment foundations)',
            'IaaS, PaaS & SaaS Provisioning, Capacity Accounting (CPU, RAM & Shared Storage)',
          ],
        },
        {
          key: 'redes',
          label: 'Linux, Networking & Security',
          harvardLabel: 'Linux, Networking & Security',
          items: [
            'Linux (Debian / Ubuntu), systemd, Nginx Reverse Proxy, Service Troubleshooting',
            'TCP/IP Networking, SDN (Network Isolation), Public-Key SSH, TLS/HTTPS, Tailscale',
          ],
        },
        {
          key: 'backend',
          label: 'Automation, Databases & Observability',
          harvardLabel: 'Automation & Data',
          items: [
            'Python (FastAPI / Async Orchestration Workers), Scripting, TypeScript/Node.js, Java',
            'PostgreSQL, MariaDB/MySQL (TLS Encrypted Connections), Redis, Telemetry & p95 Benchmarks',
          ],
        },
      ],
    },
  },
  projectOverrides: {
    'nube-privada': {
      i18n: {
        es: {
          harvard: {
            role: 'Ingeniería de Plataforma Cloud y Automatización · Práctica Supervisada',
          },
          bullets: [
            'Diseñé y desarrollé en Python (FastAPI + worker asíncrono) el motor de orquestación que convierte un clúster Proxmox VE y TrueNAS en una nube privada de autoservicio IaaS (Linux Ubuntu/Debian en LXC), PaaS (MariaDB con TLS) y SaaS (aplicaciones Docker/OCI).',
            'Implementé reserva transaccional de CPU/RAM/disco, reconciliación de despliegues ante fallos asíncronos, aislamiento de red entre entornos (SDN, SSH por clave pública y HTTPS) y observabilidad validada con +900 pruebas automatizadas y ensayo de carga sobre 12,96 M de métricas (p95 ≤ 3 s).',
          ],
        },
        en: {
          harvard: {
            role: 'Cloud Platform & Automation Engineer · Supervised Practicum',
          },
          bullets: [
            'Designed and built in Python (FastAPI + async worker) the orchestration engine turning a Proxmox VE cluster and TrueNAS into a self-service IaaS (Ubuntu/Debian LXC), PaaS (TLS MariaDB), and SaaS (Docker/OCI) private cloud.',
            'Implemented transactional CPU/RAM/disk reservations, async failure state reconciliation, SDN network isolation with SSH key and HTTPS access, and observability verified by 900+ automated tests and a 12.96M-metric load benchmark (p95 ≤ 3 s).',
          ],
        },
      },
    },
    trimia: {
      i18n: {
        es: {
          harvard: {
            role: 'Arquitectura Contenerizada, Integraciones y Backend · Tesis de grado (UTN-FRT)',
          },
          bullets: [
            'Orquesté un entorno multi-contenedor sobre Linux con Docker Compose (NestJS, React, PostgreSQL, Redis/BullMQ, ChromaDB y n8n) expuesto de forma segura por HTTPS mediante Tailscale Funnel, preparando la arquitectura objetivo de despliegue en Google Cloud Platform (GCP).',
            'Implementé colas de mensajería resilientes a caídas externas con reintentos acotados e idempotencia, webhooks autenticados y monitoreo de latencia, disponibilidad y consumo.',
          ],
        },
        en: {
          harvard: {
            role: 'Containerized Architecture, Integrations & Backend · Degree Thesis (UTN-FRT)',
          },
          bullets: [
            'Orchestrated a multi-container Linux stack via Docker Compose (NestJS, React, PostgreSQL, Redis/BullMQ, ChromaDB, and n8n) securely exposed over HTTPS through Tailscale Funnel, designed for target deployment on Google Cloud Platform (GCP).',
            'Engineered outage-resilient BullMQ/Redis job queues with bounded retries and idempotency, authenticated webhooks, and service latency and cost telemetry.',
          ],
        },
      },
    },
    'gestion-multi-gimnasio': {
      i18n: {
        es: {
          bullets: [
            'Configuré pipelines CI/CD en GitHub Actions con contenedores efímeros PostgreSQL mediante Docker y Testcontainers (JUnit 5) y migraciones automatizadas con Flyway para validar cada cambio de esquema y aislamiento multi-tenant antes de integrar.',
          ],
        },
        en: {
          bullets: [
            'Configured GitHub Actions CI/CD pipelines spinning up ephemeral Dockerized PostgreSQL instances via Testcontainers (JUnit 5) and automated Flyway schema migrations to verify multi-tenant isolation on every push.',
          ],
        },
      },
    },
    'guardia-medica': {
      i18n: {
        es: {
          bullets: [
            'Estandaricé la ejecución del entorno completo (backend NestJS, frontend React y MySQL 8) sobre Docker y establecí quality gates automáticos en GitHub Actions ejecutando 31 tests unitarios y 5 escenarios BDD en cada Pull Request.',
          ],
        },
        en: {
          bullets: [
            'Standardized full-stack local and CI execution (NestJS, React, MySQL 8) on Docker and enforced automated GitHub Actions PR quality gates running 31 unit tests and 5 Cucumber BDD scenarios.',
          ],
        },
      },
    },
  },
};
