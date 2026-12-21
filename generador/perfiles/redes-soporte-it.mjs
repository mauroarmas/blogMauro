// Perfil CV: Redes, Sistemas y Soporte IT (Linux / Windows Server / TCP-IP / Cisco Packet Tracer / Proxmox)
// Orientado a vacantes locales/híbridas de Redes, Administración de Sistemas, Infraestructura y Soporte Técnico IT.

export const perfilCv = {
  id: 'redes-soporte-it',
  order: 4,
  fileSlug: 'redes-soporte-it',
  label: {
    es: 'Redes, Sistemas y Soporte IT',
    en: 'Networking, Systems & IT Support',
  },
  description: {
    es: 'Enfocado en administración de sistemas Linux y Windows Server (usuarios y permisos), redes TCP/IP (VLANs, routing/switching, SDN, Cisco Packet Tracer), virtualización (Proxmox VE, LXC/Docker, TrueNAS) y accesos seguros (SSH/TLS, Nginx, Tailscale).',
    en: 'Focused on Linux and Windows Server systems administration (users and permissions), TCP/IP networking (VLANs, routing/switching, SDN, Cisco Packet Tracer), virtualization (Proxmox VE, LXC/Docker, TrueNAS), and secure access (SSH/TLS, Nginx, Tailscale).',
  },
  projects: ['nube-privada', 'trimia', 'gestion-multi-gimnasio', 'guardia-medica'],
  appliedSlugs: ['nube-privada', 'trimia'],
  i18n: {
    es: {
      role: 'Estudiante avanzado de Ingeniería en Sistemas de Información · Redes, Sistemas y Soporte IT | Linux, Windows Server, TCP/IP, Virtualización y Seguridad',
      lead: 'Administración de servidores Linux y Windows Server, redes TCP/IP y segmentación (VLANs/SDN), virtualización y soporte técnico de infraestructura.',
      about:
        'Estudiante de 5.º año de Ingeniería en Sistemas de Información orientado a redes, administración de sistemas, infraestructura y soporte técnico, respaldado por una base integral en desarrollo y arquitectura de software. Experiencia práctica en administración de servidores Linux y entornos Windows Server, configuración y diagnóstico de redes corporativas (segmentación, enrutamiento, conmutación y aislamiento de red), virtualización, almacenamiento compartido, contenedores y accesos seguros cifrados, además de automatización de despliegues y tareas operativas.\n\nComplemento mi perfil técnico con formación en gestión de proyectos (PMBOK, Scrum) y conocimientos en estandarización y mejora continua de procesos, documentación operativa, gestión de calidad y seguimiento de indicadores (KPIs y OKRs), garantizando continuidad del servicio, resolución metódica de problemas y soporte alineado con las necesidades reales de la organización.',
      harvard: {
        headline: 'Estudiante avanzado de Ingeniería en Sistemas de Información · Redes, Sistemas y Soporte IT | Linux · Windows Server · TCP/IP · VLANs · Proxmox · Docker · SSH/TLS',
        summary:
          'Estudiante de 5.º año de Ingeniería en Sistemas de Información orientado a redes, administración de sistemas, infraestructura y soporte técnico, respaldado por una base integral en desarrollo y arquitectura de software. Experiencia práctica en administración de servidores Linux y entornos Windows Server, configuración y diagnóstico de redes corporativas (segmentación, enrutamiento, conmutación y aislamiento de red), virtualización, almacenamiento compartido, contenedores y accesos seguros cifrados, además de automatización de despliegues y tareas operativas.\n\nComplemento mi perfil técnico con formación en gestión de proyectos (PMBOK, Scrum) y conocimientos en estandarización y mejora continua de procesos, documentación operativa, gestión de calidad y seguimiento de indicadores (KPIs y OKRs), garantizando continuidad del servicio, resolución metódica de problemas y soporte alineado con las necesidades reales de la organización.',
        interests: [
          { title: 'Redes, segmentación y conectividad', text: 'Diseño y diagnostico topologías TCP/IP con VLANs, routing/switching y SDN, asegurando aislamiento entre entornos y acceso cifrado por SSH/TLS.' },
          { title: 'Sistemas Linux, Windows y virtualización', text: 'Administro servidores Linux (Debian/Ubuntu) y Windows Server (usuarios y permisos), clústeres Proxmox VE, contenedores LXC/Docker y almacenamiento TrueNAS.' },
          { title: 'Automatización y soporte trazable', text: 'Elimino configuraciones manuales repetitivas mediante scripts en Python, despliegues reproducibles, monitoreo de servicios y documentación operativa clara.' },
        ],
      },
      skills: [
        {
          key: 'redes',
          label: 'Redes, Conectividad y Seguridad',
          harvardLabel: 'Redes y Seguridad',
          items: [
            'Redes TCP/IP, VLANs, Routing y Switching, Diagnóstico de Conectividad',
            'Cisco Packet Tracer, SDN (Aislamiento de Red), Subnetting y Control de Acceso',
            'SSH (clave pública), TLS/HTTPS, Nginx (Reverse Proxy), Tailscale',
          ],
        },
        {
          key: 'cloud',
          label: 'Administración de Sistemas y Virtualización',
          harvardLabel: 'Sistemas y Virtualización',
          items: [
            'Linux (Debian / Ubuntu), systemd, diagnóstico y operación de servicios',
            'Windows Server, administración básica de usuarios, grupos y permisos',
            'Proxmox VE (Clústeres, VMs y Contenedores LXC), TrueNAS, Docker y Docker Compose',
          ],
        },
        {
          key: 'backend',
          label: 'Automatización, Bases de Datos y Soporte',
          harvardLabel: 'Automatización y Datos',
          items: [
            'Python (scripting y automatización operativa), Bash, Git, GitHub Actions',
            'PostgreSQL, MariaDB/MySQL (conexiones cifradas TLS), Redis, Migraciones SQL',
          ],
        },
        {
          key: 'metodo',
          label: 'Procesos, Calidad y Documentación',
          harvardLabel: 'Procesos y Gestión',
          items: [
            'Documentación técnica y operativa, Fichas de Procesos, Gestión de Calidad',
            'Gestión de Proyectos (PMBOK), Scrum, Jira, Indicadores operativos (KPIs y OKRs)',
          ],
        },
      ],
    },
    en: {
      role: 'Advanced Information Systems Engineering Student · Networking, Systems & IT Support | Linux, Windows Server, TCP/IP, Virtualization & Security',
      lead: 'Linux and Windows Server administration, TCP/IP networking and segmentation (VLANs/SDN), virtualization, and infrastructure technical support.',
      about:
        'Fifth-year Information Systems Engineering student focused on networking, systems administration, infrastructure, and technical support, backed by a well-rounded foundation in software development and architecture. Hands-on experience administering Linux servers and Windows Server environments, configuring and troubleshooting enterprise networks (segmentation, routing, switching, and network isolation), virtualization, shared storage, containers, and encrypted secure access, alongside operational task and deployment automation.\n\nComplements this technical background with training in project management (PMBOK, Scrum) and knowledge of process standardization and continuous improvement, operational documentation, quality management, and KPI/OKR tracking to ensure service continuity, methodical troubleshooting, and support aligned with real organizational needs.',
      harvard: {
        headline: 'Advanced Information Systems Engineering Student · Networking, Systems & IT Support | Linux · Windows Server · TCP/IP · VLANs · Proxmox · Docker · SSH/TLS',
        summary:
          'Fifth-year Information Systems Engineering student focused on networking, systems administration, infrastructure, and technical support, backed by a well-rounded foundation in software development and architecture. Hands-on experience administering Linux servers and Windows Server environments, configuring and troubleshooting enterprise networks (segmentation, routing, switching, and network isolation), virtualization, shared storage, containers, and encrypted secure access, alongside operational task and deployment automation.\n\nComplements this technical background with training in project management (PMBOK, Scrum) and knowledge of process standardization and continuous improvement, operational documentation, quality management, and KPI/OKR tracking to ensure service continuity, methodical troubleshooting, and support aligned with real organizational needs.',
        interests: [
          { title: 'Networking & segmentation', text: 'I design and troubleshoot TCP/IP topologies with VLANs, routing/switching, and SDN, ensuring environment isolation and encrypted SSH/TLS access.' },
          { title: 'Linux, Windows & virtualization', text: 'I administer Linux (Debian/Ubuntu) and Windows Server (users and permissions), Proxmox VE clusters, LXC/Docker containers, and TrueNAS shared storage.' },
          { title: 'Automation & auditable support', text: 'I replace error-prone manual setup with Python automation, reproducible deployments, service telemetry, and clear operational documentation.' },
        ],
      },
      skills: [
        {
          key: 'redes',
          label: 'Networking, Connectivity & Security',
          harvardLabel: 'Networking & Security',
          items: [
            'TCP/IP Networking, VLANs, Routing & Switching, Connectivity Troubleshooting',
            'Cisco Packet Tracer, SDN (Network Isolation), Subnetting & Access Control',
            'Public-Key SSH, TLS/HTTPS, Nginx Reverse Proxy, Tailscale',
          ],
        },
        {
          key: 'cloud',
          label: 'Systems Administration & Virtualization',
          harvardLabel: 'Systems & Virtualization',
          items: [
            'Linux (Debian / Ubuntu), systemd, service administration & diagnostics',
            'Windows Server, basic user, group, and permission administration',
            'Proxmox VE (Clusters, VMs & LXC Containers), TrueNAS, Docker & Docker Compose',
          ],
        },
        {
          key: 'backend',
          label: 'Automation, Databases & Operations',
          harvardLabel: 'Automation & Data',
          items: [
            'Python (operational scripting & automation), Bash, Git, GitHub Actions',
            'PostgreSQL, MariaDB/MySQL (TLS Encrypted Connections), Redis, SQL Migrations',
          ],
        },
        {
          key: 'metodo',
          label: 'Processes, Quality & Documentation',
          harvardLabel: 'Processes & Governance',
          items: [
            'Technical & Operational Documentation, Process Sheets, Quality Management',
            'Project Management (PMBOK), Scrum, Jira, Operational KPIs & OKRs',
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
            role: 'Infraestructura de Redes, Sistemas y Virtualización · Práctica Supervisada',
          },
          bullets: [
            'Diseñé y administré una plataforma de infraestructura sobre clúster Proxmox VE y almacenamiento compartido TrueNAS para aprovisionar automáticamente servidores Linux (Debian/Ubuntu en LXC), bases MariaDB cifradas con TLS y contenedores Docker/OCI.',
            'Implementé aislamiento de red por entorno mediante SDN, acceso seguro por SSH con clave pública y HTTPS, control transaccional de capacidad (CPU, RAM y disco) y validación operativa con +900 pruebas y ensayo de carga de 12,96 M de métricas (p95 ≤ 3 s).',
          ],
        },
        en: {
          harvard: {
            role: 'Networking, Systems & Virtualization Infrastructure · Supervised Practicum',
          },
          bullets: [
            'Designed and administered an infrastructure platform on a Proxmox VE cluster and TrueNAS shared storage to automate Linux servers (Debian/Ubuntu LXC), TLS-encrypted MariaDB instances, and Docker/OCI containers.',
            'Implemented per-environment SDN network isolation, public-key SSH and HTTPS access, transactional capacity accounting (CPU, RAM, disk), and operational validation via 900+ tests and a 12.96M-metric load benchmark (p95 ≤ 3 s).',
          ],
        },
      },
    },
    trimia: {
      i18n: {
        es: {
          harvard: {
            role: 'Operación de Servicios Contenerizados, Redes y Soporte Técnico · Tesis de grado (UTN-FRT)',
          },
          bullets: [
            'Desplegué y operé una arquitectura multi-servicio sobre Linux con Docker Compose (APIs, base PostgreSQL, Redis/BullMQ, ChromaDB y n8n), expuesta de forma segura por HTTPS mediante túneles Tailscale Funnel sin abrir puertos innecesarios.',
            'Implementé tolerancia a fallos de red mediante colas con reintentos acotados, auditoría completa de eventos y monitoreo continuo de disponibilidad, latencia y consumo para diagnóstico rápido de incidencias.',
          ],
        },
        en: {
          harvard: {
            role: 'Containerized Service Operations, Networking & Support · Degree Thesis (UTN-FRT)',
          },
          bullets: [
            'Deployed and operated a multi-service Linux stack via Docker Compose (APIs, PostgreSQL, Redis/BullMQ, ChromaDB, and n8n), securely exposed over HTTPS through Tailscale Funnel tunnels without opening unnecessary ports.',
            'Implemented network-fault resilience using bounded-retry queues, full event audit logs, and continuous availability, latency, and cost monitoring for rapid incident troubleshooting.',
          ],
        },
      },
    },
    'gestion-multi-gimnasio': {
      i18n: {
        es: {
          bullets: [
            'Centralicé una aplicación de escritorio heredada en un servicio web multi-tenant con control de acceso por roles (RBAC), migraciones automatizadas de base de datos PostgreSQL (Flyway) y validación en contenedores Docker efímeros mediante GitHub Actions.',
          ],
        },
        en: {
          bullets: [
            'Centralized a legacy desktop application into a multi-tenant web service featuring role-based access control (RBAC), automated PostgreSQL schema migrations (Flyway), and ephemeral Dockerized validation in GitHub Actions.',
          ],
        },
      },
    },
    'guardia-medica': {
      i18n: {
        es: {
          bullets: [
            'Estandaricé la puesta en marcha del sistema completo (servidor de aplicación, interfaz web y base MySQL 8) en contenedores Docker con autenticación segura y verificación automatizada en cada cambio mediante GitHub Actions.',
          ],
        },
        en: {
          bullets: [
            'Standardized full-stack deployment (application server, web interface, and MySQL 8 database) in Docker containers with secure authentication and automated verification on every change via GitHub Actions.',
          ],
        },
      },
    },
  },
};
