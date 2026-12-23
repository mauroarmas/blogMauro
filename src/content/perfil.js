// Perfil Profesional (data-model.md §5).
//
// Un único CV general actualizado cubre los tres ejes sinérgicos del perfil
// (Desarrollo Backend/Full-Stack + SQL, IA Aplicada & Automatizaciones, Cloud & DevOps).
const CV_PATHS = {
  es: '/cv/CV-Mauro-Armas-es.pdf',
  en: '/cv/CV-Mauro-Armas-en.pdf',
};
const CV_FILE_NAMES = {
  es: 'CV-Mauro-Armas-es.pdf',
  en: 'CV-Mauro-Armas-en.pdf',
};

// Identidad compartida por la web y el CV; la foto siempre usa el mismo original.
const identidad = {
  fullName: 'Mauro Nahuel Armas',
  photo: '/mauro.png',
  phone: '+54 3865 505362',
};

const perfil = {
  es: {
    name: 'Mauro Armas',
    role: 'Estudiante avanzado de Ingeniería en Sistemas de Información | Desarrollo Full-Stack (Enfoque Backend), IA Aplicada, Bases de Datos SQL y Cloud',
    location: 'San Miguel de Tucumán, Argentina',
    mode: '',
    languages: ['Español · nativo', 'Inglés · intermedio'],
    thesis: 'Ingeniería de software, inteligencia artificial aplicada e infraestructura cloud.',
    lead: 'Desarrollo de aplicaciones y APIs (TypeScript, Java y Python), sistemas con agentes de IA, bases de datos relacionales e infraestructura en contenedores y AWS.',
    about:
      'Estudiante de 5.º año de Ingeniería en Sistemas de Información enfocado en desarrollo de software full-stack con prioridad en backend, inteligencia artificial aplicada, bases de datos relacionales e infraestructura cloud. Experiencia práctica diseñando, construyendo y desplegando aplicaciones web, APIs transaccionales y ecosistemas multiagente con RAG bajo arquitecturas limpias, Spec-Driven Development (SDD), modelado y optimización SQL (PostgreSQL y MySQL), pruebas automatizadas y entornos reproducibles sobre Linux y Docker.\n\nMi formación en Ingeniería en Sistemas suma visión de arquitectura, relevamiento de procesos y métricas operativas (KPIs), permitiéndome traducir reglas de negocio reales en software mantenible, auditable y listo para producción.',
    email: 'mauro.armas14@gmail.com',
    github: 'https://github.com/mauroarmas',
    linkedin: 'https://www.linkedin.com/in/mauro-armas/',
    contactNote:
      'Sin formularios. Escribime directo y respondo. Para roles de desarrollo de software (Backend / Full-Stack), IA aplicada y automatizaciones, bases de datos SQL o Cloud & DevOps, por acá o por LinkedIn.',
    harvard: {
      headline: 'Estudiante avanzado de Ingeniería en Sistemas de Información | Desarrollo Backend & Full-Stack | IA Aplicada | SQL | Cloud (AWS)',
      summary:
        'Estudiante de 5.º año de Ingeniería en Sistemas de Información enfocado en desarrollo de software full-stack con prioridad en backend, inteligencia artificial aplicada, bases de datos relacionales e infraestructura cloud. Experiencia práctica diseñando, construyendo y desplegando aplicaciones web, APIs transaccionales y ecosistemas multiagente con RAG bajo arquitecturas limpias, Spec-Driven Development (SDD), modelado y optimización SQL (PostgreSQL y MySQL), pruebas automatizadas y entornos reproducibles sobre Linux y Docker.\n\nMi formación en Ingeniería en Sistemas suma visión de arquitectura, relevamiento de procesos y métricas operativas (KPIs), permitiéndome traducir reglas de negocio reales en software mantenible, auditable y listo para producción.',
      interests: [
        { title: 'Backend, arquitectura y bases de datos', text: 'Diseño APIs y sistemas multi-tenant en TypeScript (NestJS), Java (Spring Boot) y Python (FastAPI), cuidando modelado relacional, transacciones ACID, optimización SQL y pruebas automatizadas.' },
        { title: 'IA aplicada y automatización con control', text: 'Construyo flujos asíncronos, integraciones y agentes con RAG (LangGraph, n8n, colas BullMQ/Redis) priorizando supervisión humana, trazabilidad y métricas reales de costo y latencia.' },
        { title: 'Cloud, contenedores e infraestructura', text: 'Opero servicios sobre Linux, Docker, CI/CD (GitHub Actions), nube privada (Proxmox VE) y AWS, aplicando aislamiento de red, seguridad y despliegues reproducibles.' },
      ],
    },
  },
  en: {
    name: 'Mauro Armas',
    role: 'Advanced Information Systems Engineering Student | Full-Stack Development (Backend Focus), Applied AI, SQL Databases & Cloud',
    location: 'San Miguel de Tucumán, Argentina',
    mode: '',
    languages: ['Spanish · native', 'English · intermediate'],
    thesis: 'Software engineering, applied artificial intelligence, and cloud infrastructure.',
    lead: 'Building applications and APIs (TypeScript, Java, and Python), AI agent workflows, relational databases, and containerized/AWS infrastructure.',
    about:
      'Fifth-year Information Systems Engineering student focused on backend-first full-stack software development, applied artificial intelligence, relational databases, and cloud infrastructure. Hands-on experience designing, building, and deploying web applications, transactional APIs, and RAG multi-agent systems using Clean Architecture, Spec-Driven Development (SDD), SQL modeling and query optimization (PostgreSQL and MySQL), automated testing, and reproducible Linux/Docker environments.\n\nBrings a systems-engineering perspective across architecture, process discovery, and operational metrics (KPIs) to translate real business rules into maintainable, auditable, production-ready software.',
    email: 'mauro.armas14@gmail.com',
    github: 'https://github.com/mauroarmas',
    linkedin: 'https://www.linkedin.com/in/mauro-armas/',
    contactNote:
      "No forms. Write to me directly and I'll answer. For software development (Backend / Full-Stack), applied AI & automation, SQL database, or Cloud & DevOps roles, reach out here or on LinkedIn.",
    harvard: {
      headline: 'Advanced Information Systems Engineering Student | Backend & Full-Stack Development | Applied AI | SQL | Cloud (AWS)',
      summary:
        'Fifth-year Information Systems Engineering student focused on backend-first full-stack software development, applied artificial intelligence, relational databases, and cloud infrastructure. Hands-on experience designing, building, and deploying web applications, transactional APIs, and RAG multi-agent systems using Clean Architecture, Spec-Driven Development (SDD), SQL modeling and query optimization (PostgreSQL and MySQL), automated testing, and reproducible Linux/Docker environments.\n\nBrings a systems-engineering perspective across architecture, process discovery, and operational metrics (KPIs) to translate real business rules into maintainable, auditable, production-ready software.',
      interests: [
        { title: 'Backend, architecture & databases', text: 'I design APIs and multi-tenant systems in TypeScript (NestJS), Java (Spring Boot), and Python (FastAPI), emphasizing relational modeling, ACID transactions, SQL optimization, and automated testing.' },
        { title: 'Governed applied AI & automation', text: 'I build async pipelines, integrations, and RAG agents (LangGraph, n8n, BullMQ/Redis) prioritizing human-in-the-loop oversight, traceability, and real latency/cost metrics.' },
        { title: 'Cloud, containers & infrastructure', text: 'I run services across Linux, Docker, GitHub Actions CI/CD, private cloud (Proxmox VE), and AWS, enforcing network isolation, security, and reproducible deployments.' },
      ],
    },
  },
};

export function getPerfil(locale) {
  return { ...identidad, ...(perfil[locale] || perfil.es) };
}

export function getCvPath(locale = 'es') {
  return CV_PATHS[locale] || CV_PATHS.es;
}

export function getCvFileName(locale = 'es') {
  return CV_FILE_NAMES[locale] || CV_FILE_NAMES.es;
}
