// Repositorio maestro de formación académica, bootcamps y certificaciones para CV Studio.
// Independiente de `src/content/formacion.js` (web pública).

export const formacion = [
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
    period: { start: null, end: null },
    status: 'finalizado',
    i18n: {
      es: { title: 'NestJS Backend Developer', institution: 'Xetro AI (ex Vortex)', statusLabel: null },
      en: { title: 'NestJS Backend Developer', institution: 'Xetro AI (formerly Vortex)', statusLabel: null },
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
  {
    type: 'curso',
    period: { start: null, end: '2026-12' },
    status: 'finalizado',
    profiles: ['analista-funcional-bi'],
    i18n: {
      es: { title: 'Liderazgo empresarial', institution: 'Santander X · ISDI', statusLabel: null },
      en: { title: 'Business Leadership', institution: 'Santander X · ISDI', statusLabel: null },
    },
  },
];
