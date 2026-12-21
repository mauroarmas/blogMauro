// Perfil CV: Analista Funcional / BI & Datos Jr. (SQL / Power BI / KPIs / Procesos / Scrum)
// Orientado a vacantes corporativas, industriales, minería y tecnología en Análisis Funcional, Procesos, BI y Datos.

export const perfilCv = {
  id: 'analista-funcional-bi',
  order: 5,
  fileSlug: 'analista-funcional-bi',
  label: {
    es: 'Analista Funcional / BI & Datos Jr.',
    en: 'Functional / BI & Data Analyst Jr.',
  },
  description: {
    es: 'Enfocado en SQL, BI & Análisis de Datos (Power BI / Python), KPIs/OKRs, Relevamiento Funcional, Mejora de Procesos y Gestión (Scrum / PMBOK).',
    en: 'Focused on SQL, BI & Data Analytics (Power BI / Python), KPIs/OKRs, Functional Analysis, Process Improvement, and Project Management (Scrum / PMBOK).',
  },
  projects: ['bodega-los-amaichas', 'trimia', 'nube-privada', 'guardia-medica'],
  appliedSlugs: ['bodega-los-amaichas', 'trimia', 'nube-privada'],
  education: [
    {
      type: 'carrera',
      period: { start: '2021-04', end: null },
      status: 'en_curso',
      location: 'San Miguel de Tucumán, AR',
      i18n: {
        es: { title: 'Ingeniería en Sistemas de Información', institution: 'UTN - Facultad Regional Tucumán', statusLabel: '5.º año' },
        en: { title: 'Information Systems Engineering', institution: 'UTN - Tucumán Regional Faculty', statusLabel: '5th year' },
      },
    },
    {
      type: 'bootcamp',
      period: { start: '2023-08', end: '2024-05' },
      status: 'finalizado',
      location: 'San Miguel de Tucumán, AR',
      i18n: {
        es: { title: 'Desarrollo Full-Stack (MERN)', institution: 'Rolling Code School', statusLabel: null },
        en: { title: 'Full-Stack Development (MERN)', institution: 'Rolling Code School', statusLabel: null },
      },
    },
    {
      type: 'curso',
      period: { start: null, end: '2026-12' },
      status: 'finalizado',
      i18n: {
        es: { title: 'Liderazgo empresarial', institution: 'Santander X · ISDI', statusLabel: null },
        en: { title: 'Business Leadership', institution: 'Santander X · ISDI', statusLabel: null },
      },
    },
    {
      type: 'curso',
      period: { start: null, end: null },
      status: 'finalizado',
      i18n: {
        es: { title: 'Spec Driven Development (SDD) y agentes de IA', institution: 'Udemy', statusLabel: null },
        en: { title: 'Spec Driven Development (SDD) and AI agents', institution: 'Udemy', statusLabel: null },
      },
    },
  ],
  i18n: {
    es: {
      role: 'Estudiante avanzado de Ingeniería en Sistemas de Información y Analista Funcional, Procesos y BI & Datos Jr. | SQL, Power BI, KPIs/OKRs, Requerimientos y Scrum',
      lead: 'Análisis de procesos de negocio, modelado y consulta de datos SQL, seguimiento de KPIs operativos y especificación funcional de sistemas.',
      about:
        'Estudiante de 5.º año de Ingeniería en Sistemas de Información con perfil técnico-funcional orientado a análisis funcional, ingeniería de procesos e inteligencia de negocios, respaldado por una base sólida en desarrollo y arquitectura de software. Experiencia práctica relevando operaciones reales en terreno, detectando cuellos de botella y registros dispersos, y estructurando modelos de datos íntegros y trazables desde el origen, junto con especificaciones funcionales claras y criterios de aceptación verificables bajo Spec-Driven Development (SDD).\n\nIntegro formación en gestión de proyectos (PMBOK, Scrum) con aplicación directa de definición y mejora continua de procesos, fichas de procesos, gestión de calidad y diseño de tableros e indicadores en cascada (KPIs y OKRs), actuando como puente efectivo entre las áreas operativas, la tecnología y la toma de decisiones del negocio.',
      harvard: {
        headline: 'Estudiante avanzado de Ingeniería en Sistemas de Información y Analista Funcional / BI & Datos Jr. | SQL · Power BI · KPIs/OKRs · Procesos · Requerimientos · Scrum',
        summary:
          'Estudiante de 5.º año de Ingeniería en Sistemas de Información con perfil técnico-funcional orientado a análisis funcional, ingeniería de procesos e inteligencia de negocios, respaldado por una base sólida en desarrollo y arquitectura de software. Experiencia práctica relevando operaciones reales en terreno, detectando cuellos de botella y registros dispersos, y estructurando modelos de datos íntegros y trazables desde el origen, junto con especificaciones funcionales claras y criterios de aceptación verificables bajo Spec-Driven Development (SDD).\n\nIntegro formación en gestión de proyectos (PMBOK, Scrum) con aplicación directa de definición y mejora continua de procesos, fichas de procesos, gestión de calidad y diseño de tableros e indicadores en cascada (KPIs y OKRs), actuando como puente efectivo entre las áreas operativas, la tecnología y la toma de decisiones del negocio.',
        interests: [
          { title: 'Datos, KPIs y toma de decisiones', text: 'Estructuro datos confiables en bases SQL y defino indicadores operativos (KPIs/OKRs) y reportes claros para medir tiempos, costos, capacidad y desvíos.' },
          { title: 'Procesos y mejora continua', text: 'Relevo operaciones en terreno, documento fichas de procesos, detecto cuellos de botella o registros manuales dispersos y estandarizo flujos trazables.' },
          { title: 'Puente funcional-técnico', text: 'Conecto áreas de negocio con ingeniería mediante requerimientos claros, validaciones de integridad de datos y criterios de aceptación sin ambigüedad.' },
        ],
      },
      skills: [
        {
          key: 'datos',
          label: 'Datos, SQL y Business Intelligence',
          harvardLabel: 'SQL, BI y Análisis de Datos',
          items: [
            'SQL y Modelado de Datos Relacional (PostgreSQL, MySQL: consultas, integridad, trazabilidad y auditoría)',
            'Business Intelligence y Reporting: Power BI, Tableros Operativos, Google Sheets / Excel',
            'Definición y seguimiento de Indicadores de Gestión (KPIs y OKRs), Análisis de Datos con Python',
          ],
        },
        {
          key: 'metodo',
          label: 'Análisis Funcional e Ingeniería de Requerimientos',
          harvardLabel: 'Análisis Funcional y Requerimientos',
          items: [
            'Relevamiento con stakeholders y usuarios operativos, Historias de Usuario y Casos de Uso',
            'Criterios de Aceptación verificables (BDD / Gherkin) y Spec-Driven Development (SDD)',
            'Modelado de reglas de negocio, máquinas de estados, controles transaccionales y permisos (RBAC)',
          ],
        },
        {
          key: 'metodo',
          label: 'Procesos, Calidad y Gestión de Proyectos',
          harvardLabel: 'Procesos, Calidad y Gestión',
          items: [
            'Definición y Mejora Continua de Procesos, Fichas de Procesos, Gestión de Calidad',
            'Gestión de Proyectos (PMBOK), Metodologías Ágiles (Scrum), Jira, Validación Funcional (UAT)',
          ],
        },
        {
          key: 'backend',
          label: 'Integración de Sistemas y Automatización',
          harvardLabel: 'Sistemas e Integraciones',
          items: [
            'Integración de fuentes de datos y APIs REST (Postman), Automatización de flujos (n8n), CRM',
          ],
        },
      ],
    },
    en: {
      role: 'Advanced Information Systems Engineering Student & Functional, Process & BI / Data Analyst Jr. | SQL, Power BI, KPIs/OKRs, Requirements & Scrum',
      lead: 'Business process analysis, SQL relational data modeling, operational KPI tracking, and structured functional specifications.',
      about:
        'Fifth-year Information Systems Engineering student with a techno-functional profile focused on functional analysis, business process engineering, and business intelligence, backed by a solid foundation in software development and architecture. Hands-on experience conducting on-site operational discovery, identifying bottlenecks and fragmented records, and structuring clean, auditable data models from the source alongside clear functional specifications and testable acceptance criteria under Spec-Driven Development (SDD).\n\nCombines project management training (PMBOK, Scrum) with direct application of process definition and continuous improvement, process sheets, quality management, and cascaded KPI/OKR scorecards, serving as an effective bridge between business operations, engineering teams, and data-driven decision-making.',
      harvard: {
        headline: 'Advanced Information Systems Engineering Student & Functional / BI & Data Analyst Jr. | SQL · Power BI · KPIs/OKRs · Processes · Requirements · Scrum',
        summary:
          'Fifth-year Information Systems Engineering student with a techno-functional profile focused on functional analysis, business process engineering, and business intelligence, backed by a solid foundation in software development and architecture. Hands-on experience conducting on-site operational discovery, identifying bottlenecks and fragmented records, and structuring clean, auditable data models from the source alongside clear functional specifications and testable acceptance criteria under Spec-Driven Development (SDD).\n\nCombines project management training (PMBOK, Scrum) with direct application of process definition and continuous improvement, process sheets, quality management, and cascaded KPI/OKR scorecards, serving as an effective bridge between business operations, engineering teams, and data-driven decision-making.',
        interests: [
          { title: 'SQL data, KPIs & BI reporting', text: 'I model clean relational data in SQL and define operational KPIs/OKRs and dashboards to track cycle times, capacity, costs, and bottlenecks.' },
          { title: 'Process mapping & improvement', text: 'I analyze field operations, document process sheets, eliminate fragmented manual tracking, and standardize auditable end-to-end workflows.' },
          { title: 'Business-to-tech translation', text: 'I align business stakeholders and engineering teams through clear requirements, source data validation rules, and testable acceptance criteria.' },
        ],
      },
      skills: [
        {
          key: 'datos',
          label: 'Data, SQL & Business Intelligence',
          harvardLabel: 'SQL, BI & Data Analytics',
          items: [
            'SQL & Relational Data Modeling (PostgreSQL, MySQL: querying, data integrity, audit trails)',
            'Business Intelligence & Reporting: Power BI, Operational Dashboards, Google Sheets / Excel',
            'Operational Metrics Design & Tracking (KPIs & OKRs), Python Data Analysis',
          ],
        },
        {
          key: 'metodo',
          label: 'Functional Analysis & Requirements',
          harvardLabel: 'Functional Analysis & Requirements',
          items: [
            'Stakeholder Discovery, Operational Interviews, User Stories & Use Cases',
            'Testable Acceptance Criteria (BDD / Gherkin) & Spec-Driven Development (SDD)',
            'Business Rule, State-Machine, Transactional Integrity & RBAC Modeling',
          ],
        },
        {
          key: 'metodo',
          label: 'Process Improvement & Project Management',
          harvardLabel: 'Processes, Quality & PM',
          items: [
            'Business Process Modeling & Continuous Improvement, Process Sheets, Quality Management',
            'Project Management (PMBOK), Agile Delivery (Scrum), Jira, User Acceptance Testing (UAT)',
          ],
        },
        {
          key: 'backend',
          label: 'System Integrations & Automation',
          harvardLabel: 'Systems & Integrations',
          items: [
            'Data Source & REST API Integration (Postman), Workflow Automation (n8n), CRM Synchronization',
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
            role: 'Analista Funcional, Procesos y Datos · Tesis de grado (UTN-FRT)',
          },
          bullets: [
            'Relevé y modelé los procesos operativos de Credimisión S.R.L. entre Ventas, Administración, Cobranzas, Logística y Depósito, estructurando en PostgreSQL el circuito transaccional de venta financiada (evaluación crediticia, vigencia de 48 h, cuotas y auditoría) y su sincronización con CRM en Google Sheets.',
            'Diseñé un panel de métricas operativas y supervisión (tiempos de respuesta, tasa de escalamiento humano, estado de envíos y proyección de costos) para monitorear el desempeño del proceso y retroalimentar la capacitación.',
          ],
        },
        en: {
          harvard: {
            role: 'Functional, Process & Data Analyst · Degree Thesis (UTN-FRT)',
          },
          bullets: [
            'Analyzed and modeled cross-department operations at Credimisión S.R.L. (Sales, Admin, Collections, Logistics, Warehouse), structuring transactional PostgreSQL schemas for financed sales (credit review, 48h validity, installments, audit logs) and Google Sheets CRM sync.',
            'Designed an operational telemetry and supervision dashboard tracking response times, human escalation rates, delivery states, and cost projections to support continuous process improvement.',
          ],
        },
      },
    },
    'nube-privada': {
      i18n: {
        es: {
          harvard: {
            role: 'Analista de Sistemas, Capacidad y Métricas · Práctica Supervisada',
          },
          bullets: [
            'Relevé bajo Design Science Research la demanda de recursos por cátedra en la UTN-FRT y diseñé un flujo trazable de solicitud, evaluación de capacidad sobre inventario real, aprobación y ciclo de vida documentado en informe técnico y artículo CONAIISI 2026.',
            'Modelé en PostgreSQL el historial de operaciones y series de telemetría de consumo, analizando y validando el rendimiento de consultas sobre 12,96 millones de observaciones históricas y 100 servicios con objetivo de respuesta p95 ≤ 3 s.',
          ],
        },
        en: {
          harvard: {
            role: 'Systems, Capacity & Telemetry Analyst · Supervised Practicum',
          },
          bullets: [
            'Analyzed per-course resource demand at UTN-FRT using Design Science Research and designed an auditable request, real-inventory capacity evaluation, approval, and lifecycle workflow documented in a CONAIISI 2026 paper.',
            'Modeled operational audit logs and resource telemetry in PostgreSQL, benchmarking query performance across 12.96M historical observations and 100 services against a p95 ≤ 3 s SLA.',
          ],
        },
      },
    },
    'guardia-medica': {
      i18n: {
        es: {
          name: 'Guardia Médica - Sistema de Triaje Clínico | Relevamiento Funcional, Calidad de Datos y BDD',
          harvard: {
            role: 'Análisis Funcional, Modelado SQL y Especificación BDD',
          },
          bullets: [
            'Relevé el proceso de admisión hospitalaria (~50 pacientes diarios) estableciendo indicadores de tiempo de atención por nivel de criticidad (5 a 240 min) y logrando reducir el tiempo medido de registro de ~7 minutos manuales a ~2 minutos.',
            'Modelé reglas de calidad e integridad de datos en origen (rangos clínicos cruzados y validación módulo 11 de CUIL para evitar duplicación de pacientes en MySQL 8) y documenté requerimientos mediante escenarios BDD ejecutables.',
          ],
        },
        en: {
          name: 'Guardia Médica - ER Clinical Triage System | Functional Analysis, Data Quality & BDD',
          harvard: {
            role: 'Functional Analysis, SQL Modeling & BDD Specification',
          },
          bullets: [
            'Analyzed hospital ER intake workflows (~50 daily patients), modeling target wait-time SLAs across 5 severity tiers (5 to 240 min) and cutting measured admission time from ~7 manual minutes down to ~2 minutes.',
            'Enforced source data-quality rules (cross-field clinical range checks and modulo-11 CUIL validation preventing duplicate patient records in MySQL 8) and authored executable BDD acceptance specifications.',
          ],
        },
      },
    },
    'portal-oficios-concepcion': {
      i18n: {
        es: {
          bullets: [
            'Modelé el flujo de gobernanza municipal entre vecinos, trabajadores y administración (aprobación previa obligatoria y cálculo automático de reputación) y construí un dataset normalizado de 22 profesionales en 11 rubros.',
          ],
        },
        en: {
          bullets: [
            'Modeled municipal directory governance across residents, tradespeople, and administrators (mandatory pre-approval and automated rating aggregation) and structured a normalized dataset across 11 trade categories.',
          ],
        },
      },
    },
  },
};
