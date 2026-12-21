// Datos estructurados de Proyecto (data-model.md §2). Editar este archivo y desplegar
// es la vía prevista para sumar o actualizar un proyecto (research.md §4).
//
// El CV (public/cv) fue la referencia inicial. Las fichas web se actualizan con las
// fuentes de cada proyecto; el PDF descargable conserva su propia edición.
//
// NOTA: algunas URLs de "repositorio" apuntan al perfil público de GitHub del dueño porque
// no se dispone todavía del slug exacto de esos repositorios. Reemplazar por la URL
// directa de cada repositorio (https://github.com/mauroarmas/<repo>) en cuanto se confirme
// — no se fabrica una ruta específica sin verificarla (Principio II de la constitución).

export const proyectos = [
  {
    slug: 'trimia',
    areas: ['ia', 'desarrollo'],
    priority: 2,
    status: 'en_curso',
    period: { start: '2026-04', end: null },
    role: { mode: 'individual', teamSize: null },
    hasCaseStudy: true,
    thumbnail: '/assets/trimIA/trimia-supervision.webp',
    verification: [
      { type: 'repositorio', url: 'https://github.com/mauroarmas', available: true },
      { type: 'informe', url: null, available: false },
      { type: 'demo', url: 'https://trimia-demo.tail9126e1.ts.net/', available: true },
    ],
    stack: ['NestJS', 'TypeScript', 'React', 'LangGraph', 'LLMs', 'ChromaDB', 'RAG', 'PostgreSQL', 'Prisma', 'BullMQ', 'Redis', 'n8n', 'WhatsApp API', 'Docker', 'Tailscale'],
    i18n: {
      es: {
        name: 'TrimIA - Plataforma Multiagente de IA para Procesos de Negocio | Credimisión S.R.L.',
        context: 'Credimisión S.R.L. (Retail y financiación · Tesis de Grado, UTN-FRT)',
        // Encabezado del formato Harvard: organización, detalle a la derecha, rol y una línea de contexto.
        harvard: {
          organization: 'Credimisión S.R.L.',
          detail: 'Retail y financiación',
          role: 'Desarrollador Full-Stack e IA · Tesis de grado (UTN-FRT)',
          summary: 'TrimIA: plataforma multiagente que atiende por WhatsApp consultas internas de ventas, cobranzas y capacitación, con supervisión humana.',
        },
        bullets: [
          'Diseñé y orquesté un ecosistema de 5 agentes de IA con RAG filtrado por permisos (LangGraph, NestJS y ChromaDB) para centralizar consultas de WhatsApp entre áreas sin interrumpir al equipo, cubriendo venta financiada con cierre transaccional y cobranzas.',
          'Construí un panel en React en tiempo real con escalamiento humano (human-in-the-loop) y colas asíncronas (BullMQ, Redis, n8n), convirtiendo cada caso resuelto por supervisión en conocimiento reutilizable y píldoras de capacitación interna.',
        ],
        problem:
          'Diseñé y orquesté un ecosistema de 5 agentes de IA con RAG filtrado por permisos (LangGraph, NestJS y ChromaDB) para centralizar consultas de WhatsApp entre áreas sin interrumpir al equipo, cubriendo venta financiada con cierre transaccional y cobranzas. Construí un panel en React en tiempo real con escalamiento humano (human-in-the-loop) y colas asíncronas (BullMQ, Redis, n8n), convirtiendo cada caso resuelto por supervisión en conocimiento reutilizable y píldoras de capacitación interna.',
      },
      en: {
        name: 'TrimIA - Multi-Agent AI Platform for Business Processes | Credimisión S.R.L.',
        context: 'Credimisión S.R.L. (Retail & Consumer Finance · Degree Thesis, UTN-FRT)',
        harvard: {
          organization: 'Credimisión S.R.L.',
          detail: 'Retail & Consumer Finance',
          role: 'Full-Stack & AI Developer · Degree Thesis (UTN-FRT)',
          summary: 'TrimIA: a multi-agent platform that answers internal sales, collections, and training inquiries over WhatsApp, with human supervision.',
        },
        bullets: [
          'Designed and orchestrated a 5-agent AI ecosystem with permission-filtered RAG (LangGraph, NestJS, ChromaDB) to centralize cross-area WhatsApp inquiries without interrupting staff, covering transactional financed sales and collections.',
          'Built a real-time React supervision dashboard with human-in-the-loop escalation and async queues (BullMQ, Redis, n8n), turning supervisor-resolved cases into reusable knowledge and internal training modules.',
        ],
        problem:
          'Designed and orchestrated a 5-agent AI ecosystem with permission-filtered RAG (LangGraph, NestJS, ChromaDB) to centralize cross-area WhatsApp inquiries without interrupting staff, covering transactional financed sales and collections. Built a real-time React supervision dashboard with human-in-the-loop escalation and async queues (BullMQ, Redis, n8n), turning supervisor-resolved cases into reusable knowledge and internal training modules.',
      },
    },
  },
  {
    slug: 'nube-privada',
    areas: ['infraestructura', 'desarrollo'],
    priority: 1,
    status: 'finalizado',
    period: { start: '2026-09', end: '2026-11' },
    role: { mode: 'equipo', teamSize: 3 },
    hasCaseStudy: true,
    thumbnail: '/assets/NAP/NAP-1.png',
    verification: [
      { type: 'repositorio', url: 'https://github.com/mauroarmas', available: true },
      { type: 'informe', url: encodeURI('/assets/NAP/PPS NAP — Informe Final _ Versión equilibrada — Mauro Armas.pdf'), available: true },
      { type: 'demo', url: null, available: false },
    ],
    stack: ['Python', 'FastAPI', 'React', 'Vite', 'PostgreSQL', 'Proxmox VE', 'LXC', 'Docker', 'OCI', 'TrueNAS', 'SDN', 'HTTPS', 'SSH', 'TLS'],
    i18n: {
      es: {
        name: 'NAP - Plataforma de Nube Privada Académica | UTN-FRT',
        context: 'UTN-FRT (Práctica Supervisada)',
        harvard: {
          organization: 'UTN - Facultad Regional Tucumán',
          detail: 'San Miguel de Tucumán, AR',
          role: 'Desarrollador de Software e Infraestructura · Práctica Supervisada',
          summary: 'NAP: nube privada académica de autoservicio (IaaS, PaaS y SaaS) para cátedras y estudiantes.',
        },
        recognition: 'Aprobado en CONAIISI 2026',
        deliveryStatus: 'Validado en laboratorio · despliegue institucional pendiente',
        bullets: [
          'Diseñé la arquitectura de una plataforma de autoservicio IaaS, PaaS y SaaS sobre Proxmox VE y TrueNAS que reemplaza la configuración manual por cátedra mediante aprobación, reserva transaccional de recursos y aislamiento por red (SDN/TLS).',
          'Desarrollé el aprovisionamiento automatizado de contenedores (LXC/Docker/OCI) con Python, FastAPI y React, validado con más de 900 pruebas automatizadas y un ensayo de carga (100 servicios, 12,96 M de observaciones) con latencia p95 ≤ 3 s.',
        ],
        problem:
          'Diseñé la arquitectura de una plataforma de autoservicio IaaS, PaaS y SaaS sobre Proxmox VE y TrueNAS que reemplaza la configuración manual por cátedra mediante aprobación, reserva transaccional de recursos y aislamiento por red (SDN/TLS). Desarrollé el aprovisionamiento automatizado de contenedores (LXC/Docker/OCI) con Python, FastAPI y React, validado con más de 900 pruebas automatizadas y un ensayo de carga (100 servicios, 12,96 M de observaciones) con latencia p95 ≤ 3 s.',
      },
      en: {
        name: 'NAP - Academic Private Cloud Platform | UTN-FRT',
        context: 'UTN-FRT (Supervised Practicum)',
        harvard: {
          organization: 'UTN - Tucumán Regional Faculty',
          detail: 'San Miguel de Tucumán, AR',
          role: 'Software & Infrastructure Developer · Supervised Practicum',
          summary: 'NAP: a self-service academic private cloud (IaaS, PaaS, and SaaS) for courses and students.',
        },
        recognition: 'Paper Accepted at CONAIISI 2026',
        deliveryStatus: 'Lab validated · institutional deployment pending',
        bullets: [
          'Architected an IaaS, PaaS, and SaaS self-service platform on Proxmox VE and TrueNAS, replacing manual per-course setup with request approval, transactional resource reservation, and SDN/TLS network isolation.',
          'Engineered automated container provisioning (LXC/Docker/OCI) with Python, FastAPI, and React, validated by 900+ automated tests and a lab load test (100 services, 12.96M observations) achieving p95 latency ≤ 3 s.',
        ],
        problem:
          'Architected an IaaS, PaaS, and SaaS self-service platform on Proxmox VE and TrueNAS, replacing manual per-course setup with request approval, transactional resource reservation, and SDN/TLS network isolation. Engineered automated container provisioning (LXC/Docker/OCI) with Python, FastAPI, and React, validated by 900+ automated tests and a lab load test (100 services, 12.96M observations) achieving p95 latency ≤ 3 s.',
      },
    },
  },
  {
    slug: 'guardia-medica',
    areas: ['desarrollo'],
    priority: 3,
    status: 'finalizado',
    period: { start: '2025-10', end: '2025-12' },
    role: { mode: 'equipo', teamSize: 3 },
    hasCaseStudy: true,
    thumbnail: '/assets/guardia/guardia-2.png',
    verification: [
      { type: 'repositorio', url: 'https://github.com/mauroarmas', available: true },
    ],
    stack: ['NestJS', 'TypeScript', 'React', 'Vite', 'MySQL 8', 'Docker', 'Cucumber BDD', 'JWT', 'Argon2'],
    i18n: {
      es: {
        name: 'Guardia Médica - Sistema de Triaje Clínico de Urgencias | Desarrollador Backend y QA Automation',
        context: 'UTN-FRT (Ingeniería de Software)',
        harvard: {
          organization: 'Guardia Médica - Sistema de Triaje Clínico de Urgencias',
          detail: 'UTN-FRT · Ingeniería de Software',
          role: 'Desarrollador Backend y QA Automation',
        },
        bullets: [
          'Construí un sistema de admisión y triaje hospitalario que prioriza dinámicamente 5 niveles de criticidad con desempate FIFO determinista, reduciendo el flujo de ingreso de ~7 minutos manuales a ~2 minutos en el sistema terminado.',
          'Implementé Arquitectura Limpia en 4 capas con NestJS, validación estricta de signos vitales en el dominio, autenticación JWT/Argon2 y 31 pruebas unitarias más 5 escenarios BDD (Cucumber) ejecutados en cada PR con GitHub Actions.',
        ],
        problem:
          'Construí un sistema de admisión y triaje hospitalario que prioriza dinámicamente 5 niveles de criticidad con desempate FIFO determinista, reduciendo el flujo de ingreso de ~7 minutos manuales a ~2 minutos en el sistema terminado. Implementé Arquitectura Limpia en 4 capas con NestJS, validación estricta de signos vitales en el dominio, autenticación JWT/Argon2 y 31 pruebas unitarias más 5 escenarios BDD (Cucumber) ejecutados en cada PR con GitHub Actions.',
      },
      en: {
        name: 'Guardia Médica - ER Clinical Triage System | Backend & QA Automation Developer',
        context: 'UTN-FRT (Software Engineering)',
        harvard: {
          organization: 'Guardia Médica - ER Clinical Triage System',
          detail: 'UTN-FRT · Software Engineering',
          role: 'Backend & QA Automation Developer',
        },
        bullets: [
          'Built a hospital admission and triage platform dynamically prioritizing 5 clinical severity levels with deterministic FIFO tie-breaking, cutting the intake flow from ~7 manual minutes down to ~2 minutes in the finished system.',
          'Implemented a 4-layer Clean Architecture in NestJS with strict vital-sign domain validation, JWT/Argon2 authentication, and 31 unit tests plus 5 Cucumber BDD scenarios running on every PR via GitHub Actions.',
        ],
        problem:
          'Built a hospital admission and triage platform dynamically prioritizing 5 clinical severity levels with deterministic FIFO tie-breaking, cutting the intake flow from ~7 manual minutes down to ~2 minutes in the finished system. Implemented a 4-layer Clean Architecture in NestJS with strict vital-sign domain validation, JWT/Argon2 authentication, and 31 unit tests plus 5 Cucumber BDD scenarios running on every PR via GitHub Actions.',
      },
    },
  },
  {
    slug: 'portal-oficios-concepcion',
    areas: ['desarrollo'],
    priority: 4,
    status: 'finalizado',
    period: { start: '2023-11', end: '2024-03' },
    role: { mode: 'equipo', teamSize: 4 },
    hasCaseStudy: true,
    thumbnail: '/assets/portalOficios/portal-1.png',
    verification: [
      { type: 'repositorio', url: 'https://github.com/mauroarmas', available: true },
    ],
    stack: ['React', 'Vite', 'Express', 'Node.js', 'MongoDB', 'Mongoose', 'Cloudinary', 'JWT'],
    i18n: {
      es: {
        name: 'Portal de Oficios Concepción | Desarrollador Full-Stack',
        context: 'Municipalidad de Concepción y Rolling Code School',
        harvard: {
          organization: 'Portal de Oficios Concepción',
          detail: 'Municipalidad de Concepción · Rolling Code School',
          role: 'Desarrollador Full-Stack',
        },
        bullets: [
          'Desarrollé un directorio municipal que reemplazó la búsqueda informal de oficios por un portal con flujo de aprobación administrativa previa, evitando perfiles sin verificar y ofreciendo búsqueda tolerante a acentos.',
          'Implementé APIs RESTful en Express y MongoDB junto a un frontend en React, con autenticación JWT, legajos en Cloudinary, cálculo automático de reputación comunitaria y seed reproducible de 22 profesionales en 11 categorías.',
        ],
        problem:
          'Desarrollé un directorio municipal que reemplazó la búsqueda informal de oficios por un portal con flujo de aprobación administrativa previa, evitando perfiles sin verificar y ofreciendo búsqueda tolerante a acentos. Implementé APIs RESTful en Express y MongoDB junto a un frontend en React, con autenticación JWT, legajos en Cloudinary, cálculo automático de reputación comunitaria y seed reproducible de 22 profesionales en 11 categorías.',
      },
      en: {
        name: 'Portal de Oficios Concepción | Full-Stack Developer',
        context: 'Municipality of Concepción & Rolling Code School',
        harvard: {
          organization: 'Portal de Oficios Concepción',
          detail: 'Municipality of Concepción · Rolling Code School',
          role: 'Full-Stack Developer',
        },
        bullets: [
          'Developed a municipal trades directory replacing informal word-of-mouth searches with an administrative pre-approval workflow to prevent unverified profiles, paired with accent-insensitive search.',
          'Implemented Express and MongoDB RESTful APIs with a React frontend, featuring JWT authentication, Cloudinary document storage, automated community ratings, and a reproducible seed of 22 tradespeople across 11 categories.',
        ],
        problem:
          'Developed a municipal trades directory replacing informal word-of-mouth searches with an administrative pre-approval workflow to prevent unverified profiles, paired with accent-insensitive search. Implemented Express and MongoDB RESTful APIs with a React frontend, featuring JWT authentication, Cloudinary document storage, automated community ratings, and a reproducible seed of 22 tradespeople across 11 categories.',
      },
    },
  },
  {
    slug: 'gestion-multi-gimnasio',
    areas: ['desarrollo'],
    priority: 5,
    status: 'en_curso',
    period: { start: '2026-11', end: null },
    role: { mode: 'individual', teamSize: null },
    hasCaseStudy: false,
    thumbnail: null,
    verification: [
      { type: 'repositorio', url: 'https://github.com/mauroarmas/polyGim', available: true },
    ],
    stack: ['Java 21', 'Spring Boot 3', 'Spring Security', 'JPA', 'Hibernate', 'PostgreSQL', 'Flyway', 'Thymeleaf', 'HTMX', 'JUnit 5', 'Testcontainers', 'Docker', 'GitHub Actions'],
    i18n: {
      es: {
        name: 'Plataforma SaaS Multi-Gimnasio | Ingeniero de Software (Java / Spring Boot)',
        context: 'Proyecto Personal (Especificación Comercial Real)',
        harvard: {
          organization: 'Plataforma SaaS Multi-Gimnasio',
          detail: 'Proyecto personal · Especificación comercial real',
          role: 'Ingeniero de Software (Java / Spring Boot)',
        },
        bullets: [
          'Migré una aplicación de escritorio heredada a un SaaS web multi-tenant centralizado, eliminando instalaciones locales aisladas y habilitando múltiples gimnasios con aislamiento de datos, RBAC, reglas configurables y branding propio.',
          'Desarrollé el backend con Java 21, Spring Boot 3 y PostgreSQL (Flyway) para gestionar membresías, pagos parciales y reservas de clases con cupo, respaldado por pruebas de integración con JUnit 5 y Testcontainers en GitHub Actions CI.',
        ],
        problem:
          'Migré una aplicación de escritorio heredada a un SaaS web multi-tenant centralizado, eliminando instalaciones locales aisladas y habilitando múltiples gimnasios con aislamiento de datos, RBAC, reglas configurables y branding propio. Desarrollé el backend con Java 21, Spring Boot 3 y PostgreSQL (Flyway) para gestionar membresías, pagos parciales y reservas de clases con cupo, respaldado por pruebas de integración con JUnit 5 y Testcontainers en GitHub Actions CI.',
      },
      en: {
        name: 'Multi-Tenant Gym Management SaaS Platform | Software Engineer (Java / Spring Boot)',
        context: 'Personal Project (Commercial Client Spec)',
        harvard: {
          organization: 'Multi-Tenant Gym Management SaaS Platform',
          detail: 'Personal Project · Commercial Client Spec',
          role: 'Software Engineer (Java / Spring Boot)',
        },
        bullets: [
          'Migrated a legacy desktop app into a centralized multi-tenant web SaaS, eliminating isolated local installations and enabling multiple gyms to operate with data isolation, RBAC, configurable rules, and custom branding.',
          'Engineered the backend with Java 21, Spring Boot 3, and PostgreSQL (Flyway) to manage memberships, partial payments, and capacity-limited class bookings, backed by JUnit 5 and Testcontainers integration tests in GitHub Actions CI.',
        ],
        problem:
          'Migrated a legacy desktop app into a centralized multi-tenant web SaaS, eliminating isolated local installations and enabling multiple gyms to operate with data isolation, RBAC, configurable rules, and custom branding. Engineered the backend with Java 21, Spring Boot 3, and PostgreSQL (Flyway) to manage memberships, partial payments, and capacity-limited class bookings, backed by JUnit 5 and Testcontainers integration tests in GitHub Actions CI.',
      },
    },
  },
  {
    slug: 'clasificacion-aves-cnn',
    areas: ['ia', 'desarrollo'],
    priority: 6,
    status: 'finalizado',
    period: { start: '2026-08', end: '2026-09' },
    role: { mode: 'individual', teamSize: null },
    hasCaseStudy: true,
    thumbnail: '/assets/IA-project/curvas-aprendizaje.png',
    verification: [
      { type: 'informe', url: '/assets/IA-project/tp3.pdf', available: true },
    ],
    stack: ['Python', 'TensorFlow / Keras', 'Deep Learning (CNN)', 'VGG16', 'ResNet50', 'Transfer Learning', 'Data Augmentation', 'ROC / AUC', 'Perceptual Hashing (pHash)'],
    i18n: {
      es: {
        name: 'Clasificación de Especies con Deep Learning (CNN, VGG16 y ResNet50) | IA y Visión por Computadora',
        context: 'UTN-FRT (Inteligencia Artificial)',
        harvard: {
          organization: 'Clasificación de Especies con Redes Convolucionales (CNN, VGG16 y ResNet50)',
          detail: 'UTN-FRT · Inteligencia Artificial',
          role: 'Desarrollador de Machine Learning y Visión por Computadora',
        },
        bullets: [
          'Diseñé, entrené y comparé una CNN propia desde cero (~1,5 M de parámetros con regularización L2, Batch Normalization y Dropout validada por pruebas de ablación) frente a VGG16 y ResNet50 con Transfer Learning sobre 7.500 imágenes y test set aislado.',
          'Alcancé 90,49 % de exactitud en la CNN custom y audité el 99,3 % (AUC = 1,0) de las redes preentrenadas mediante matrices de confusión y curvas ROC, detectando data leakage por ráfagas fotográficas y mitigándolo con Perceptual Hashing (pHash) hacia un benchmark honesto de ~96-97 %.',
        ],
        problem:
          'Diseñé, entrené y comparé una CNN propia desde cero (~1,5 M de parámetros con regularización L2, Batch Normalization y Dropout validada por pruebas de ablación) frente a VGG16 y ResNet50 con Transfer Learning sobre 7.500 imágenes y test set aislado. Alcancé 90,49 % de exactitud en la CNN custom y audité el 99,3 % (AUC = 1,0) de las redes preentrenadas mediante matrices de confusión y curvas ROC, detectando data leakage por ráfagas fotográficas y mitigándolo con Perceptual Hashing (pHash) hacia un benchmark honesto de ~96-97 %.',
      },
      en: {
        name: 'Bird Species Image Classification (Custom CNN, VGG16 & ResNet50) | Deep Learning & Computer Vision',
        context: 'UTN-FRT (Artificial Intelligence)',
        harvard: {
          organization: 'Bird Species Classification with Convolutional Neural Networks (CNN, VGG16 & ResNet50)',
          detail: 'UTN-FRT · Artificial Intelligence',
          role: 'Machine Learning & Computer Vision Developer',
        },
        bullets: [
          'Designed, trained, and benchmarked a custom 4-block CNN from scratch (~1.5M parameters with ablation-validated L2, Batch Normalization, and Dropout) against frozen ImageNet VGG16 and ResNet50 Transfer Learning models across 7,500 images with an isolated test set.',
          'Achieved 90.49% test accuracy on the custom CNN and audited the 99.3% (AUC = 1.0) Transfer Learning results via confusion matrices and multi-class ROC curves, uncovering burst-photo data leakage and mitigating near-duplicates with Perceptual Hashing (pHash) to establish a verifiable ~96-97% benchmark.',
        ],
        problem:
          'Designed, trained, and benchmarked a custom 4-block CNN from scratch (~1.5M parameters with ablation-validated L2, Batch Normalization, and Dropout) against frozen ImageNet VGG16 and ResNet50 Transfer Learning models across 7,500 images with an isolated test set. Achieved 90.49% test accuracy on the custom CNN and audited the 99.3% (AUC = 1.0) Transfer Learning results via confusion matrices and multi-class ROC curves, uncovering burst-photo data leakage and mitigating near-duplicates with Perceptual Hashing (pHash) to establish a verifiable ~96-97% benchmark.',
      },
    },
  },
  {
    slug: 'bodega-los-amaichas',
    areas: ['datos'],
    priority: 7,
    status: 'finalizado',
    period: { start: '2026-08', end: '2026-11' },
    role: { mode: 'equipo', teamSize: 4 },
    hasCaseStudy: false,
    thumbnail: null,
    verification: [],
    stack: ['Power BI', 'Excel', 'KPIs / SCOR', 'TOGAF ADM', 'BPMN', 'Fichas de Procesos', 'Gestión del Conocimiento (SECI)'],
    i18n: {
      es: {
        name: 'Bodega Comunitaria Los Amaichas - Procesos, KPIs y Tablero BI | Relevamiento y Arquitectura Empresarial',
        context: 'Amaicha del Valle, Tucumán · UTN-FRT (Sistemas de Gestión)',
        harvard: {
          organization: 'Bodega Comunitaria Los Amaichas',
          detail: 'Amaicha del Valle, Tucumán · Sistemas de Gestión (UTN-FRT)',
          role: 'Analista de Procesos, Arquitectura Empresarial y BI',
          summary: 'Relevamiento en campo, estandarización de cadena de suministro (SCOR/TOGAF) y tablero de KPIs para planificación por demanda.',
        },
        bullets: [
          'Relevé en terreno la operación de elaboración y venta directa (~5.000 botellas/año y 40 familias productoras), modelando la arquitectura AS-IS / TO-BE bajo TOGAF ADM, procesos de soporte SCOR (Plan, Source, Make, Deliver, Enable), diagramas BPMN, fichas de proceso y transferencia de saberes críticos (KPMG, Wiig y SECI).',
          'Unifiqué registros dispersos de visitas, ventas, lotes, stock y cupos en un Registro Único Operativo y diseñé un sistema de 10 KPIs en cascada con semáforos en Power BI (quiebres y cobertura de stock, exactitud ≥ 98 %, antigüedad de lotes y conversión turística) para alinear compras y embotellado con la demanda real.',
        ],
        problem:
          'Relevé en terreno la operación de elaboración y venta directa (~5.000 botellas/año y 40 familias productoras), modelando la arquitectura AS-IS / TO-BE bajo TOGAF ADM, procesos de soporte SCOR (Plan, Source, Make, Deliver, Enable), diagramas BPMN, fichas de proceso y transferencia de saberes críticos (KPMG, Wiig y SECI). Unifiqué registros dispersos de visitas, ventas, lotes, stock y cupos en un Registro Único Operativo y diseñé un sistema de 10 KPIs en cascada con semáforos en Power BI (quiebres y cobertura de stock, exactitud ≥ 98 %, antigüedad de lotes y conversión turística) para alinear compras y embotellado con la demanda real.',
      },
      en: {
        name: 'Los Amaichas Community Winery - Processes, KPIs & BI Dashboard | Field Analysis & Enterprise Architecture',
        context: 'Amaicha del Valle, Tucumán · UTN-FRT (Management Systems)',
        harvard: {
          organization: 'Bodega Comunitaria Los Amaichas',
          detail: 'Amaicha del Valle, Tucumán · Management Systems (UTN-FRT)',
          role: 'Process, Enterprise Architecture & BI Analyst',
          summary: 'On-site operational discovery, SCOR/TOGAF supply-chain standardization, and Power BI KPI scorecard for demand-driven planning.',
        },
        bullets: [
          'Conducted on-site discovery across winemaking and direct sales (~5,000 bottles/year across 40 producer families), modeling AS-IS / TO-BE architecture with TOGAF ADM, SCOR processes (Plan, Source, Make, Deliver, Enable), BPMN diagrams, process sheets, and knowledge management frameworks (KPMG, Wiig, SECI).',
          'Consolidated fragmented visitor, sales, batch, inventory, and quota records into a Unified Operational Registry and designed a 10-KPI cascaded scorecard in Power BI (stockouts, coverage months, ≥ 98% inventory accuracy, batch aging, and visitor conversion) to align production with real demand.',
        ],
        problem:
          'Conducted on-site discovery across winemaking and direct sales (~5,000 bottles/year across 40 producer families), modeling AS-IS / TO-BE architecture with TOGAF ADM, SCOR processes (Plan, Source, Make, Deliver, Enable), BPMN diagrams, process sheets, and knowledge management frameworks (KPMG, Wiig, SECI). Consolidated fragmented visitor, sales, batch, inventory, and quota records into a Unified Operational Registry and designed a 10-KPI cascaded scorecard in Power BI (stockouts, coverage months, ≥ 98% inventory accuracy, batch aging, and visitor conversion) to align production with real demand.',
      },
    },
  },
];

export function getProyectoBySlug(slug) {
  return proyectos.find((p) => p.slug === slug) || null;
}
