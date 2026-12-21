// Repositorio maestro de identidad y presentación general para CV Studio.
// Este archivo es independiente de `src/content/perfil.js` (web pública): podés
// ampliar o detallar acá todo tu recorrido sin alterar el portafolio online.

export const identidad = {
  fullName: 'Mauro Nahuel Armas',
  photo: '/mauro.png',
  phone: '+54 3865 505362',
};

export const perfil = {
  es: {
    name: 'Mauro Armas',
    role: 'Estudiante avanzado de Ingeniería en Sistemas de Información | Desarrollo Full-Stack, Infraestructura, Automatizaciones e IA',
    location: 'San Miguel de Tucumán, Argentina',
    languages: ['Español · nativo', 'Inglés · intermedio'],
    lead: 'Enfoque en desarrollo y arquitectura de software, infraestructura y automatización de procesos de negocio.',
    about:
      'Estudiante de 5.º año de Ingeniería en Sistemas de Información con perfil integral en desarrollo full-stack, arquitectura de software e infraestructura. Experiencia práctica en el diseño y despliegue de sistemas web y APIs bajo arquitecturas limpias, Spec-Driven Development (SDD) y pruebas unitarias y E2E automatizadas, además de administración de servidores Linux, virtualización, contenedores y automatizaciones con IA generativa.\n\nComplemento mi perfil técnico con formación en gestión de proyectos (PMBOK, Scrum) y conocimientos en definición y mejora continua de procesos, fichas de procesos, gestión de calidad y seguimiento de indicadores (KPIs y OKRs), lo que me permite alinear las soluciones tecnológicas con las necesidades reales del negocio.',
    email: 'mauro.armas14@gmail.com',
    github: 'https://github.com/mauroarmas',
    linkedin: 'https://www.linkedin.com/in/mauro-armas/',
    harvard: {
      headline: 'Estudiante avanzado de Ingeniería en Sistemas de Información | Desarrollo de Software | Automatizaciones con IA | Infraestructura',
      summary:
        'Estudiante de 5.º año de Ingeniería en Sistemas de Información con perfil integral en desarrollo full-stack, arquitectura de software e infraestructura. Experiencia práctica en el diseño y despliegue de sistemas web y APIs bajo arquitecturas limpias, Spec-Driven Development (SDD) y pruebas unitarias y E2E automatizadas, además de administración de servidores Linux, virtualización, contenedores y automatizaciones con IA generativa.\n\nComplemento mi perfil técnico con formación en gestión de proyectos (PMBOK, Scrum) y conocimientos en definición y mejora continua de procesos, fichas de procesos, gestión de calidad y seguimiento de indicadores (KPIs y OKRs), lo que me permite alinear las soluciones tecnológicas con las necesidades reales del negocio.',
      interests: [
        { title: 'Procesos y requerimientos', text: 'Analizo cómo trabaja una organización: relevo requerimientos, modelo procesos y detecto cuellos de botella o conocimiento no documentado. Documento decisiones y defino métricas (KPIs) para orientar soluciones hacia objetivos operativos medibles.' },
        { title: 'Arquitectura pragmática e IA aplicada', text: 'Exploro automatización, flujos de datos y agentes de IA/RAG, priorizando control, trazabilidad y validación humana. Me interesa aplicar tecnología cuando resuelve un problema concreto y su impacto puede medirse.' },
        { title: 'Infraestructura y soluciones tecnológicas', text: 'Experimento con virtualización, contenedores y redes privadas (Proxmox, Docker, Tailscale). Interés en diseñar, implementar y validar soluciones tecnológicas que respondan a necesidades reales.' },
      ],
    },
  },
  en: {
    name: 'Mauro Armas',
    role: 'Advanced Information Systems Engineering Student | Full-Stack Development, Infrastructure, Automations & AI',
    location: 'San Miguel de Tucumán, Argentina',
    languages: ['Spanish · native', 'English · intermediate'],
    lead: 'Focus on software development and architecture, infrastructure, and business process automation.',
    about:
      'Fifth-year Information Systems Engineering student with a well-rounded profile across full-stack development, software architecture, and infrastructure. Hands-on experience designing and deploying web systems and APIs using Clean Architecture, Spec-Driven Development (SDD), and automated unit and E2E testing, alongside Linux server administration, virtualization, containers, and generative AI automations.\n\nComplements this technical background with training in project management (PMBOK, Scrum) and knowledge of process definition and continuous improvement, process sheets, quality management, and KPI/OKR tracking to align software solutions with real business needs.',
    email: 'mauro.armas14@gmail.com',
    github: 'https://github.com/mauroarmas',
    linkedin: 'https://www.linkedin.com/in/mauro-armas/',
    harvard: {
      headline: 'Advanced Information Systems Engineering Student | Software Development | AI Automations | Infrastructure',
      summary:
        'Fifth-year Information Systems Engineering student with a well-rounded profile across full-stack development, software architecture, and infrastructure. Hands-on experience designing and deploying web systems and APIs using Clean Architecture, Spec-Driven Development (SDD), and automated unit and E2E testing, alongside Linux server administration, virtualization, containers, and generative AI automations.\n\nComplements this technical background with training in project management (PMBOK, Scrum) and knowledge of process definition and continuous improvement, process sheets, quality management, and KPI/OKR tracking to align software solutions with real business needs.',
      interests: [
        { title: 'Processes & requirements', text: 'I analyze how an organization operates: I gather requirements, model processes, and identify bottlenecks or undocumented knowledge. I document decisions and define metrics (KPIs) to align solutions with measurable operational goals.' },
        { title: 'Pragmatic architecture & applied AI', text: 'I explore automation, data flows, and AI/RAG agents, prioritizing control, traceability, and human validation. I focus on applying technology when it solves a concrete problem and its impact can be measured.' },
        { title: 'Infrastructure & tech solutions', text: 'I experiment with virtualization, containers, and private networking (Proxmox, Docker, Tailscale), with an interest in designing, implementing, and validating technological solutions that address real needs.' },
      ],
    },
  },
};

export function getPerfil(locale) {
  return { ...identidad, ...(perfil[locale] || perfil.es) };
}
