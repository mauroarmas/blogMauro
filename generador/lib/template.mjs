import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { PROJECT_ROOT } from './content.mjs';
import { icon, numberIcon } from './icons.mjs';

export const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
const text = escapeHtml;
export const printText = value => text(String(value ?? '').replace(/[–—‑]/g, '-'));
function href(value) {
  try {
    const url = new URL(value);
    return ['http:', 'https:', 'mailto:', 'tel:'].includes(url.protocol) ? text(url.href) : '';
  } catch { return ''; }
}
export const link = (url, label) => href(url) ? `<a href="${href(url)}">${text(label)}</a>` : text(label);

const COPY = {
  es: { aboutMe: 'Sobre Mí', about: 'PERFIL PROFESIONAL', applied: 'EXPERIENCIA APLICADA', projects: 'PROYECTOS DE INGENIERÍA', contact: 'CONTACTO', education: 'FORMACIÓN ACADÉMICA', courses: 'CERTIFICACIONES', skills: 'COMPETENCIAS TÉCNICAS', languages: 'IDIOMAS', now: 'Actualidad', role: 'Rol', solo: 'Desarrollo individual', team: 'Equipo de {n}', report: 'Informe', demo: 'Demo', case: 'Caso de estudio', page: 'Página', continued: 'Trayectoria y competencias', stack: 'Tecnologías' },
  en: { aboutMe: 'About Me', about: 'PROFESSIONAL SUMMARY', applied: 'APPLIED EXPERIENCE', projects: 'ENGINEERING PROJECTS', contact: 'CONTACT', education: 'EDUCATION', courses: 'CERTIFICATIONS', skills: 'TECHNICAL SKILLS', languages: 'LANGUAGES', now: 'Present', role: 'Role', solo: 'Individual Development', team: 'Team of {n}', report: 'Report', demo: 'Demo', case: 'Case study', page: 'Page', continued: 'Experience and skills', stack: 'Technologies' },
};

const MONTHS = {
  es: ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'],
  en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
};

export function period(value, locale, copy) {
  if (!value?.start) return '';
  const months = MONTHS[locale] || MONTHS.es;
  const format = date => {
    const [year, month] = String(date).split('-');
    return `${months[Number(month) - 1]} ${year}`;
  };
  return `${format(value.start)} - ${value.end ? format(value.end) : copy.now}`;
}

let fontCss;
export async function fonts() {
  if (!fontCss) {
    const families = [
      ['Newsreader', 'newsreader', '200 800'], ['Hanken Grotesk', 'hanken-grotesk', '100 900'], ['JetBrains Mono', 'jetbrains-mono', '100 800'],
    ];
    fontCss = (await Promise.all(families.map(async ([family, slug, weight]) => {
      const bytes = await readFile(resolve(PROJECT_ROOT, `node_modules/@fontsource-variable/${slug}/files/${slug}-latin-wght-normal.woff2`));
      return `@font-face{font-family:'${family}';font-style:normal;font-weight:${weight};font-display:block;src:url(data:font/woff2;base64,${bytes.toString('base64')}) format('woff2')}`;
    }))).join('\n');
  }
  return fontCss;
}

export function projectBullets(p) {
  if (Array.isArray(p.bullets) && p.bullets.length && (!p.problem || p.problem === p.bullets.join(' ') || p.problem === p.bullets.join('\n'))) {
    return p.bullets;
  }
  return String(p.problem ?? '').split(/\n+/).map(s => s.trim()).filter(Boolean);
}

export const APPLIED_SLUGS = new Set(['nube-privada', 'trimia']);

function projectBlock(project, model, copy, number, sectionHeading = '') {
  const { options } = model;
  const p = project.text;
  const team = project.role.mode === 'individual' ? copy.solo : copy.team.replace('{n}', project.role.teamSize || '');
  const bullets = projectBullets(p);
  const stackItems = project.stack.flatMap(item => String(item).split(/\s*·\s*/)).filter(Boolean);
  const baseMeta = [p.context, period(project.period, options.locale, copy), team].filter(Boolean).map(printText).join(' | ');
  const meta = p.recognition ? `${baseMeta} | <span class="recognition">${printText(p.recognition)}</span>` : baseMeta;
  return `<article class="cv-block project${sectionHeading ? ' section-start' : ''}" data-label="${text(p.name)}">
    ${sectionHeading ? `<h2 class="section-label">${sectionHeading}</h2>` : ''}
    <div class="project-heading">${numberIcon(number)}<h3>${printText(p.name)}</h3></div>
    <p class="project-meta">${meta}</p>
    <ul class="project-description">${bullets.map(item => `<li>${text(item)}</li>`).join(' ')}</ul>
    <p class="project-stack"><strong>${copy.stack}:</strong> ${printText(stackItems.join(', '))}</p>
  </article>`;
}

export async function renderCv(model) {
  // Los modelos guardados antes de existir el formato conservan la plantilla moderna.
  if (model.options?.format === 'harvard') return (await import('./template-harvard.mjs')).renderHarvardCv(model);
  const { profile, options } = model;
  const copy = COPY[options.locale];
  const [css, pagination, embeddedFonts] = await Promise.all([
    readFile(new URL('../assets/cv.css', import.meta.url), 'utf8'),
    readFile(new URL('../assets/paginate.js', import.meta.url), 'utf8'), fonts(),
  ]);
  const education = model.education.filter(item => item.type !== 'curso');
  const mainEduBlock = (items, label) => items.length ? `<section class="cv-block main-edu-section section-start" data-label="${label}">
    <h2 class="section-label">${label}</h2>
    <div class="main-edu-grid">${items.map(item => `<div class="main-edu-item"><h3>${text(item.text.title)}</h3><p class="edu-meta">${[item.text.institution, item.text.statusLabel, period(item.period, options.locale, copy)].filter(Boolean).map(printText).join(' | ')}</p></div>`).join('')}</div>
  </section>` : '';
  const appliedSet = new Set(model.appliedSlugs || APPLIED_SLUGS);
  const appliedProjects = model.projects.filter(p => appliedSet.has(p.slug));
  const engineeringProjects = model.projects.filter(p => !appliedSet.has(p.slug));
  const orderedProjects = [
    ...appliedProjects.map((p, i) => ({ project: p, heading: i === 0 ? copy.applied : '' })),
    ...engineeringProjects.map((p, i) => ({ project: p, heading: i === 0 ? copy.projects : '' })),
  ];
  const aboutParagraphs = String(profile.about ?? '').split(/\n+/).map(s => s.trim()).filter(Boolean).map(p => `<p>${text(p)}</p>`).join('');
  const portfolioBase = options.portfolioUrl || 'https://mauroarmas.netlify.app';
  const portfolioHref = `${portfolioBase}/${options.locale}`;
  const contacts = [
    ['mail', link(`mailto:${profile.email}`, profile.email)],
    ...(profile.phone ? [['phone', link(`tel:${profile.phone.replace(/[^+\d]/g, '')}`, profile.phone)]] : []),
    ['pin', text(profile.location)],
    ['linkedin', link(profile.linkedin, profile.linkedin.replace(/^https?:\/\//, '').replace(/\/$/, ''))],
    ['github', link(profile.github, profile.github.replace(/^https?:\/\//, ''))],
    ['link', link(portfolioHref, portfolioHref.replace(/^https?:\/\//, ''))],
  ];
  const metadata = JSON.stringify({ name: profile.name, role: profile.role, page: copy.page, continued: copy.continued, revision: model.revision }).replace(/</g, '\\u003c');
  return `<!doctype html><html lang="${options.locale}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>${text(profile.name)} - CV</title>
  <style>${embeddedFonts}\n${model.tokens}\n${css}</style></head><body>
  <template id="main-source">
    <section class="cv-block biography" data-label="${copy.about}"><h2 class="section-label">${copy.about}</h2>${aboutParagraphs}</section>
    ${mainEduBlock(education, copy.education)}
    ${orderedProjects.map(({ project, heading }, i) => projectBlock(project, model, copy, i + 1, heading)).join('')}
  </template>
  <template id="side-source">
    ${model.photo ? `<div class="cv-block portrait-block" data-label="Foto"><img class="portrait" src="${model.photo}" alt="${text(profile.name)}" width="300" height="300"></div>` : ''}
    <section class="cv-block contact-block" data-label="${copy.contact}"><h2 class="side-label">${copy.contact}</h2>${contacts.map(([symbol, content]) => `<p class="contact-row${symbol === 'link' ? ' portfolio-link' : ''}">${icon(symbol)}<span>${content}</span></p>`).join('')}</section>
    ${profile.languages?.length ? `<section class="cv-block" data-label="${copy.languages}"><h2 class="side-label with-icon">${icon('globe')}<span>${copy.languages}</span></h2><p>${profile.languages.map(item => text(String(item).replace(/\s*·\s*/g, ': '))).join(' | ')}</p></section>` : ''}
    ${model.skills.map((group, i) => `<section class="cv-block skill-group" data-label="${text(group.label)}">${i === 0 ? `<h2 class="side-label">${copy.skills}</h2>` : ''}<h3 class="with-icon">${icon(group.key)}<span>${text(group.label)}:</span></h3><p>${printText(group.items.map(item => String(item).replace(/\s*·\s*/g, ', ')).join(', '))}</p></section>`).join('')}
  </template>
  <template id="first-header"><header class="cv-header"><h1>${text(profile.fullName || profile.name)}</h1><p class="section-label header-about">${copy.aboutMe}</p><p class="cv-role">${printText(String(profile.role ?? '').replace(/\s*·\s*/g, ' | '))}</p><p class="cv-lead">${text(profile.lead)}</p></header></template>
  <div id="pages" class="pages"></div><p id="layout-error" role="alert" hidden></p>
  <script id="cv-metadata" type="application/json">${metadata}</script><script>${pagination}</script></body></html>`;
}
