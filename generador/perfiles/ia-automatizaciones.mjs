// Perfil CV: Desarrollador IA, Visión por Computadora y Automatizaciones (Python / Agentes / LLMs / RAG / CNN / n8n)
// Adaptable a vacantes de AI Engineer, Agentes de IA y Automatización, Machine Learning y Visión por Computadora.

export const perfilCv = {
  id: 'ia-automatizaciones',
  order: 2,
  fileSlug: 'ia-automatizaciones',
  label: {
    es: 'IA Aplicada y Automatizaciones',
    en: 'Applied AI & Automation',
  },
  description: {
    es: 'Enfocado en Sistemas Multiagente (LangGraph), RAG (ChromaDB), LLMs, Automatización (n8n/MCP), TypeScript/NestJS, Python/FastAPI, SQL y Docker/AWS.',
    en: 'Focused on Multi-Agent Systems (LangGraph), RAG (ChromaDB), LLMs, Automation (n8n/MCP), TypeScript/NestJS, Python/FastAPI, SQL, and Docker/AWS.',
  },
  projects: ['trimia', 'clasificacion-aves-cnn', 'nube-privada', 'guardia-medica'],
  appliedSlugs: ['trimia', 'nube-privada'],
  i18n: {
    es: {
      role: 'Estudiante avanzado de Ingeniería en Sistemas de Información y Desarrollador de IA Aplicada y Automatizaciones | TypeScript, Python, Agentes, RAG y Docker',
      lead: 'Agentes de IA en producción con supervisión humana, integraciones asíncronas y automatización desplegable sobre Linux, Docker y AWS.',
      about:
        'Estudiante de 5.º año de Ingeniería en Sistemas de Información enfocado en inteligencia artificial aplicada, automatización de flujos operativos y visión por computadora, respaldado por una base integral en arquitectura de software e infraestructura sobre Linux y contenedores. Experiencia práctica diseñando y desplegando sistemas multiagente con supervisión humana, recuperación de conocimiento controlada por permisos, integraciones conversacionales asíncronas y modelos de clasificación de imágenes, aplicando arquitecturas limpias, Spec-Driven Development (SDD), auditoría rigurosa de calidad de datos y monitoreo de costos y latencia.\n\nComplemento mi perfil técnico e investigativo con formación en gestión de proyectos (PMBOK, Scrum) y conocimientos en relevamiento y mejora continua de procesos, gestión de calidad y seguimiento de indicadores (KPIs y OKRs), priorizando soluciones de IA trazables, seguras y con retorno medible en operaciones reales.',
      harvard: {
        headline: 'Estudiante avanzado de Ingeniería en Sistemas de Información y Desarrollador de IA Aplicada | TypeScript · Python · LangGraph · RAG · n8n · Docker · AWS',
        summary:
          'Estudiante de 5.º año de Ingeniería en Sistemas de Información enfocado en inteligencia artificial aplicada, automatización de flujos operativos y visión por computadora, respaldado por una base integral en arquitectura de software e infraestructura sobre Linux y contenedores. Experiencia práctica diseñando y desplegando sistemas multiagente con supervisión humana, recuperación de conocimiento controlada por permisos, integraciones conversacionales asíncronas y modelos de clasificación de imágenes, aplicando arquitecturas limpias, Spec-Driven Development (SDD), auditoría rigurosa de calidad de datos y monitoreo de costos y latencia.\n\nComplemento mi perfil técnico e investigativo con formación en gestión de proyectos (PMBOK, Scrum) y conocimientos en relevamiento y mejora continua de procesos, gestión de calidad y seguimiento de indicadores (KPIs y OKRs), priorizando soluciones de IA trazables, seguras y con retorno medible en operaciones reales.',
        interests: [
          { title: 'Agentes en producción con control humano', text: 'Diseño sistemas multiagente y automatizaciones (n8n, webhooks, APIs REST) donde la IA acelera la operación mientras las decisiones críticas conservan aprobación humana, idempotencia y control de costos.' },
          { title: 'Visión por computadora y rigor experimental', text: 'Desarrollo y audito modelos de clasificación de imágenes (CNN, Transfer Learning) cuidando calidad de datos, ablación y prevención de data leakage (pHash, ROC/AUC) para obtener resultados verificables.' },
          { title: 'Ingeniería autónoma e investigación aplicada', text: 'Transformo problemas reales de negocio y salud en soluciones documentadas, desplegables en Linux/Docker y validadas con pruebas automatizadas y métricas medibles.' },
        ],
      },
      skills: [
        {
          key: 'ia',
          label: 'IA Generativa, Agentes y Automatización',
          harvardLabel: 'IA Generativa y Agentes',
          items: [
            'LangGraph, LangChain, Orquestación de Sistemas Multiagente, Human-in-the-Loop',
            'LLMs (Gemini API / TTS + ffmpeg), RAG filtrado por permisos, ChromaDB (Vector DB)',
            'n8n, Webhooks, APIs REST, WhatsApp API, Spec-Driven Development (SDD)',
            'Telemetría de costos y latencia, evaluación de escenarios generativos',
          ],
        },
        {
          key: 'ia',
          label: 'Visión por Computadora, ML y Datos',
          harvardLabel: 'Visión por Computadora y ML',
          items: [
            'Python, TensorFlow / Keras, CNN desde cero, Transfer Learning (VGG16, ResNet50)',
            'Procesamiento de imágenes, Data Augmentation, Perceptual Hashing (pHash)',
            'Auditoría de Data Leakage, Pruebas de Ablación, Matrices de Confusión y ROC/AUC',
          ],
        },
        {
          key: 'backend',
          label: 'Backend, Colas y Persistencia',
          harvardLabel: 'Backend y Datos',
          items: [
            'TypeScript, Node.js, NestJS, Java 21 (Spring Boot), Python, FastAPI, React',
            'PostgreSQL, MySQL, Prisma, Redis, BullMQ (Colas Asíncronas), MongoDB',
          ],
        },
        {
          key: 'cloud',
          label: 'Cloud, Infraestructura y Calidad',
          harvardLabel: 'Cloud, Infraestructura y Calidad',
          items: [
            'AWS, Linux, Docker, Docker Compose, Proxmox VE, Tailscale, GitHub Actions (CI/CD)',
            'Pruebas unitarias/E2E y BDD, validación experimental, documentación técnica y KPIs',
          ],
        },
      ],
    },
    en: {
      role: 'Advanced Information Systems Engineering Student & Applied AI & Automation Developer | TypeScript, Python, Agents, RAG & Docker',
      lead: 'Production-minded AI agents with human oversight, async integrations, and Linux/Docker/AWS automation.',
      about:
        'Fifth-year Information Systems Engineering student focused on applied artificial intelligence, operational workflow automation, and computer vision, backed by a well-rounded foundation in software architecture and Linux containerized infrastructure. Hands-on experience designing and deploying human-supervised multi-agent systems, permission-governed knowledge retrieval, asynchronous conversational integrations, and image classification models using Clean Architecture, Spec-Driven Development (SDD), rigorous data-quality auditing, and cost and latency telemetry.\n\nComplements this technical and applied-research background with training in project management (PMBOK, Scrum) and knowledge of process discovery and continuous improvement, quality management, and KPI/OKR tracking, prioritizing traceable, governed AI solutions with measurable operational impact.',
      harvard: {
        headline: 'Advanced Information Systems Engineering Student & Applied AI Developer | TypeScript · Python · LangGraph · RAG · n8n · Docker · AWS',
        summary:
          'Fifth-year Information Systems Engineering student focused on applied artificial intelligence, operational workflow automation, and computer vision, backed by a well-rounded foundation in software architecture and Linux containerized infrastructure. Hands-on experience designing and deploying human-supervised multi-agent systems, permission-governed knowledge retrieval, asynchronous conversational integrations, and image classification models using Clean Architecture, Spec-Driven Development (SDD), rigorous data-quality auditing, and cost and latency telemetry.\n\nComplements this technical and applied-research background with training in project management (PMBOK, Scrum) and knowledge of process discovery and continuous improvement, quality management, and KPI/OKR tracking, prioritizing traceable, governed AI solutions with measurable operational impact.',
        interests: [
          { title: 'Human-governed agents in production', text: 'I design multi-agent and automation pipelines (n8n, webhooks, REST APIs) where AI accelerates execution while critical actions retain human approval, idempotency, and cost control.' },
          { title: 'Computer vision & experimental rigor', text: 'I build and audit image-classification models (CNNs, Transfer Learning) prioritizing data quality, ablation studies, and data-leakage mitigation (pHash, ROC/AUC) for verifiable results.' },
          { title: 'Autonomous engineering & applied research', text: 'I translate real business and healthcare problems into documented solutions deployed on Linux/Docker and validated through automated testing and measurable metrics.' },
        ],
      },
      skills: [
        {
          key: 'ia',
          label: 'Generative AI, Agents & Automation',
          harvardLabel: 'Generative AI & Agents',
          items: [
            'LangGraph, LangChain, Multi-Agent Orchestration, Human-in-the-Loop',
            'LLMs (Gemini API / TTS + ffmpeg), Permission-Filtered RAG, ChromaDB (Vector DB)',
            'n8n, Webhooks, REST APIs, WhatsApp API, Spec-Driven Development (SDD)',
            'Cost & latency telemetry, generative scenario evaluation',
          ],
        },
        {
          key: 'ia',
          label: 'Computer Vision, ML & Data',
          harvardLabel: 'Computer Vision & ML',
          items: [
            'Python, TensorFlow / Keras, Custom CNNs, Transfer Learning (VGG16, ResNet50)',
            'Image processing, Data Augmentation, Perceptual Hashing (pHash)',
            'Data-Leakage Auditing, Ablation Studies, Confusion Matrices & ROC/AUC',
          ],
        },
        {
          key: 'backend',
          label: 'Backend, Queues & Persistence',
          harvardLabel: 'Backend & Data',
          items: [
            'TypeScript, Node.js, NestJS, Java 21 (Spring Boot), Python, FastAPI, React',
            'PostgreSQL, MySQL, Prisma, Redis, BullMQ (Async Queues), MongoDB',
          ],
        },
        {
          key: 'cloud',
          label: 'Cloud, Infrastructure & Quality',
          harvardLabel: 'Cloud, Infrastructure & Quality',
          items: [
            'AWS, Linux, Docker, Docker Compose, Proxmox VE, Tailscale, GitHub Actions (CI/CD)',
            'Unit/E2E & BDD testing, experimental validation, technical documentation & KPIs',
          ],
        },
      ],
    },
  },
  projectOverrides: {
    trimia: {
      i18n: {
        es: {
          bullets: [
            'Orquesté con LangGraph 5 agentes especializados por área (Ventas, Administración, Cobranzas, Logística y Depósito) con RAG sobre ChromaDB filtrado por permisos, integrando WhatsApp vía n8n, webhooks, colas BullMQ/Redis y backend transaccional en NestJS/TypeScript.',
            'Implementé supervisión human-in-the-loop en React para aprobar acciones críticas y convertir resoluciones en base de conocimiento revisada, generación de audio TTS (Gemini/ffmpeg), simulaciones evaluadas y telemetría de costos y latencia.',
          ],
        },
        en: {
          bullets: [
            'Orchestrated 5 department-specific AI agents (Sales, Admin, Collections, Logistics, Warehouse) in LangGraph with permission-filtered ChromaDB RAG, integrating WhatsApp via n8n, webhooks, BullMQ/Redis queues, and a transactional NestJS/TypeScript backend.',
            'Built human-in-the-loop React supervision to approve critical actions and convert resolutions into curated knowledge, TTS audio generation (Gemini/ffmpeg), evaluated conversational simulations, and cost/latency telemetry.',
          ],
        },
      },
    },
  },
};
