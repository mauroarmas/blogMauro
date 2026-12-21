import { readFile } from 'node:fs/promises';
import { escapeHtml as text, printText, link, period, fonts, projectBullets, APPLIED_SLUGS } from './template.mjs';

// Formato Harvard: una columna, encabezado centrado, secciones con regla y fechas a la
// derecha. Usa encabezados estándar para sistemas ATS y lee los mismos datos del portafolio.
const COPY = {
  es: {
    summary: 'Perfil Profesional', skills: 'Habilidades Técnicas', experience: 'Experiencia', projects: 'Proyectos',
    education: 'Educación', courses: 'Cursos y Certificaciones', interests: 'Enfoque técnico e intereses', languages: 'Idiomas',
    stack: 'Tecnologías', now: 'Actualidad', solo: 'Desarrollo individual', team: 'Equipo de {n}', page: 'Página',
    skillLabels: { backend: 'Backend', frontend: 'Frontend', datos: 'Datos y Bases de Datos', cloud: 'Cloud y DevOps', redes: 'Redes y Sistemas', ia: 'IA y Automatización', qa: 'QA y Testing', metodo: 'Gestión y Procesos' },
  },
  en: {
    summary: 'Summary', skills: 'Skills', experience: 'Experience', projects: 'Projects',
    education: 'Education', courses: 'Courses & Certificates', interests: 'Technical Focus & Interests', languages: 'Languages',
    stack: 'Technologies', now: 'Present', solo: 'Individual project', team: 'Team of {n}', page: 'Page',
    skillLabels: { backend: 'Backend', frontend: 'Frontend', datos: 'Data & Databases', cloud: 'Cloud & DevOps', redes: 'Networking & Systems', ia: 'AI & Automation', qa: 'QA & Testing', metodo: 'Project & Process Management' },
  },
};

// Evita que Chromium corte una línea justo después de un guion interno (p. ej. RAG-powered),
// porque los extractores PDF eliminan el guion final de línea y pegan el término (RAGpowered).
const keepHyphens = escaped => escaped.replace(/[\p{L}\p{N}]+(?:-[\p{L}\p{N}]+)+/gu, '<span class="h-keep">$&</span>');
const prose = value => keepHyphens(text(value));
const clean = value => keepHyphens(printText(value));
const heading = label => `<h2 class="h-section">${text(label)}</h2>`;
const row = (left, right, className, leftTag = 'span') => `<div class="h-row ${className}"><${leftTag} class="h-left">${left}</${leftTag}>${right ? `<span class="h-right">${right}</span>` : ''}</div>`;
const splitItems = value => String(value ?? '').split(/\s*·\s*|,\s*(?![^()]*\))/).map(item => item.trim()).filter(Boolean);
const joinItems = items => items.map(clean).join('\u00a0· ');

function entry(project, copy, locale, sectionLabel) {
  const p = project.text;
  const h = p.harvard || {};
  const [nameTitle, nameRole] = String(p.name ?? '').split(/\s+\|\s+/);
  const team = project.role?.mode === 'individual' ? copy.solo : project.role?.teamSize ? copy.team.replace('{n}', project.role.teamSize) : '';
  const role = [h.role || nameRole, team].filter(Boolean).join(' · ');
  const summary = [h.summary && clean(h.summary), p.recognition && `<strong class="h-recognition">${clean(p.recognition)}</strong>`].filter(Boolean).join(' ');
  const stack = project.stack.flatMap(splitItems);
  return `<article class="cv-block h-entry${sectionLabel ? ' section-start' : ''}" data-label="${text(p.name)}">
    ${sectionLabel ? heading(sectionLabel) : ''}
    ${row(clean(h.organization || nameTitle || p.name), clean(h.detail || p.context), 'h-org')}
    ${row(clean(role), clean(period(project.period, locale, copy)), 'h-role', 'h3')}
    ${summary ? `<p class="h-desc">${summary}</p>` : ''}
    <ul class="h-bullets">${projectBullets(p).map(item => `<li>${prose(item)}</li>`).join('')}</ul>
    ${stack.length ? `<p class="h-stack"><strong>${printText(copy.stack)}:</strong> ${joinItems(stack)}</p>` : ''}
  </article>`;
}

export async function renderHarvardCv(model) {
  const { profile, options } = model;
  const locale = options.locale;
  const copy = COPY[locale] || COPY.es;
  const harvard = profile.harvard || {};
  const [css, pagination, embeddedFonts] = await Promise.all([
    readFile(new URL('../assets/cv-harvard.css', import.meta.url), 'utf8'),
    readFile(new URL('../assets/paginate.js', import.meta.url), 'utf8'), fonts(),
  ]);

  const portfolioHref = `${options.portfolioUrl || 'https://mauroarmas.netlify.app'}/${locale}`;
  const bare = url => String(url ?? '').replace(/^https?:\/\/(?:www\.)?/, '').replace(/\/$/, '');
  const contacts = [
    profile.phone && link(`tel:${profile.phone.replace(/[^+\d]/g, '')}`, profile.phone),
    profile.email && link(`mailto:${profile.email}`, profile.email),
    profile.linkedin && link(profile.linkedin, bare(profile.linkedin)),
    profile.github && link(profile.github, bare(profile.github)),
    link(portfolioHref, bare(portfolioHref)),
    profile.location && text(profile.location),
  ].filter(Boolean);
  const contactLines = contacts.length > 4 ? [contacts.slice(0, 4), contacts.slice(4)] : [contacts];
  const renderContactLine = items => `<p class="h-contact">${items.map(item => `<span>${item}</span>`).join('<span class="h-sep" aria-hidden="true">•</span>')}</p>`;

  const summary = String(harvard.summary || profile.about || '').split(/\n+/).map(s => s.trim()).filter(Boolean).map(s => `<p>${prose(s)}</p>`).join('');
  const skillRows = [
    ...model.skills.map(group => [group.harvardLabel || copy.skillLabels[group.key] || group.label, group.items.flatMap(splitItems)]),
    ...(profile.languages?.length ? [[copy.languages, profile.languages.map(item => String(item).replace(/\s*·\s*(.+)$/, ' ($1)'))]] : []),
  ].filter(([, items]) => items.length);

  const appliedSet = new Set(model.appliedSlugs || APPLIED_SLUGS);
  const applied = model.projects.filter(p => appliedSet.has(p.slug));
  const others = model.projects.filter(p => !appliedSet.has(p.slug));
  const education = model.education.filter(item => item.type !== 'curso');
  const courses = model.education.filter(item => item.type === 'curso');
  const year = value => String(value ?? '').slice(0, 4);
  const interests = (harvard.interests || []).filter(item => item?.title);

  const blocks = [
    summary && `<section class="cv-block h-summary section-start" data-label="${copy.summary}">${heading(copy.summary)}${summary}</section>`,
    skillRows.length && `<section class="cv-block h-skills section-start" data-label="${copy.skills}">${heading(copy.skills)}${skillRows.map(([label, items]) => `<p class="h-skill"><span class="h-skill-label">${clean(label)}:</span> ${joinItems(items)}</p>`).join('')}</section>`,
    ...applied.map((project, i) => entry(project, copy, locale, i === 0 ? copy.experience : '')),
    ...others.map((project, i) => entry(project, copy, locale, i === 0 ? copy.projects : '')),
    education.length && `<section class="cv-block h-education section-start" data-label="${copy.education}">${heading(copy.education)}${education.map(item => `<div class="h-edu-item">${row(clean(item.text.institution), clean(item.location), 'h-org')}${row(clean([item.text.title, item.text.statusLabel].filter(Boolean).join(' · ')), clean(period(item.period, locale, copy)), 'h-role', 'h3')}</div>`).join('')}</section>`,
    courses.length && `<section class="cv-block h-courses section-start" data-label="${copy.courses}">${heading(copy.courses)}${courses.map(item => `<p class="h-course"><span class="h-course-title">${clean(item.text.title)}</span> <span class="h-dash">—</span> <strong>${clean(item.text.institution)}</strong>${item.period?.end || item.period?.start ? `, <span class="h-course-year">${text(year(item.period.end || item.period.start))}</span>` : ''}</p>`).join('')}</section>`,
    interests.length && `<section class="cv-block h-interests-block section-start" data-label="${copy.interests}">${heading(copy.interests)}<div class="h-interests"><span class="h-col-sep h-col-sep-1" aria-hidden="true">|</span><span class="h-col-sep h-col-sep-2" aria-hidden="true">|</span>${interests.map(item => `<div class="h-interest"><h3>${clean(item.title)}</h3><p>${clean(item.text)}</p></div>`).join('')}</div></section>`,
  ].filter(Boolean);

  const headline = harvard.headline || String(profile.role ?? '').replace(/\s*·\s*/g, ' | ');
  const metadata = JSON.stringify({ name: profile.name, role: profile.role, page: copy.page, layout: 'single', revision: model.revision }).replace(/</g, '\\u003c');
  return `<!doctype html><html lang="${locale}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>${text(profile.name)} - CV</title>
  <style>${embeddedFonts}\n${css}</style></head><body class="format-harvard">
  <template id="main-source">${blocks.join('\n')}</template>
  <template id="first-header"><header class="h-header"><h1>${text(profile.fullName || profile.name)}</h1><p class="h-headline">${clean(headline)}</p>${contactLines.map(renderContactLine).join('')}</header></template>
  <div id="pages" class="pages"></div><p id="layout-error" role="alert" hidden></p>
  <script id="cv-metadata" type="application/json">${metadata}</script><script>${pagination}</script></body></html>`;
}
