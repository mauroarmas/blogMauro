import { readFile, readdir } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

export const PROJECT_ROOT = fileURLToPath(new URL('../../', import.meta.url));
export const LOCALES = ['es', 'en'];
// `modern`: dos columnas con barra lateral. `harvard`: una columna, sobria y lineal.
export const FORMATS = ['modern', 'harvard'];
export const GENERAL_PROFILE_ID = 'general';

export class InputError extends Error {}

export function normalizeOptions(input = {}) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) throw new InputError('Las opciones deben ser un objeto.');
  const locale = input.locale ?? 'es';
  if (!LOCALES.includes(locale)) throw new InputError('El idioma debe ser es o en.');
  const profile = input.profile ?? GENERAL_PROFILE_ID;
  if (typeof profile !== 'string' || !/^[a-z0-9-]+$/.test(profile)) {
    throw new InputError('El perfil seleccionado no es válido.');
  }
  if (input.projects !== undefined && (!Array.isArray(input.projects) || input.projects.some(s => typeof s !== 'string'))) {
    throw new InputError('La selección de proyectos no es válida.');
  }
  if (input.photo !== undefined && typeof input.photo !== 'boolean') throw new InputError('La opción de foto debe ser booleana.');
  const format = input.format ?? 'modern';
  if (!FORMATS.includes(format)) throw new InputError('El formato debe ser modern o harvard.');
  let portfolioUrl = '';
  if (input.portfolioUrl) {
    let url;
    try { url = new URL(input.portfolioUrl); } catch { throw new InputError('Ingresá una URL completa del portafolio (https://...).'); }
    if (!['https:', 'http:'].includes(url.protocol) || url.username || url.password || url.search || url.hash) {
      throw new InputError('La URL del portafolio debe ser HTTP(S), sin credenciales, parámetros ni fragmentos.');
    }
    portfolioUrl = url.href.replace(/\/+(?:(?:es|en)(?:\/+)?)?$/, '');
  }
  return { profile, locale, format, projects: input.projects, photo: input.photo ?? true, portfolioUrl };
}

export function suggestedPdfFileName(options = {}, activeProfile = null) {
  const formatPart = options.format === 'harvard' ? 'harvard-' : '';
  const slug = activeProfile?.fileSlug || (options.profile && options.profile !== GENERAL_PROFILE_ID ? options.profile : '');
  const profilePart = slug ? `${slug}-` : '';
  return `CV-Mauro-Armas-${formatPart}${profilePart}${options.locale || 'es'}.pdf`;
}

// Los módulos de datos y perfiles son exports puros sin imports relativos.
// Importarlos por contenido (base64) evita el caché de módulos de Node y refleja
// cualquier cambio en caliente sin reiniciar el servidor.
async function importPureModule(fullPath, sources) {
  const content = await readFile(fullPath, 'utf8');
  sources.push(content);
  return import(`data:text/javascript;base64,${Buffer.from(content).toString('base64')}`);
}

async function loadProfileDefinitions(root, sources) {
  const dir = resolve(root, 'generador/perfiles');
  let entries = [];
  try {
    entries = await readdir(dir, { withFileTypes: true });
  } catch (error) {
    if (error.code === 'ENOENT') return [];
    throw error;
  }
  const files = entries.filter(entry => entry.isFile() && entry.name.endsWith('.mjs')).map(entry => entry.name).sort();
  const loaded = await Promise.all(files.map(async fileName => {
    const mod = await importPureModule(resolve(dir, fileName), sources);
    if (!mod.perfilCv?.id) throw new InputError(`El archivo de perfil ${fileName} no exporta perfilCv con id.`);
    return { ...mod.perfilCv, sourcePath: `generador/perfiles/${fileName}` };
  }));
  return loaded.sort((a, b) => (a.order ?? 999) - (b.order ?? 999) || a.id.localeCompare(b.id));
}

function summarizeProfile(definition, locale) {
  return {
    id: definition.id,
    fileSlug: definition.fileSlug || definition.id,
    sourcePath: definition.sourcePath,
    label: definition.label?.[locale] || definition.label?.es || definition.id,
    description: definition.description?.[locale] || definition.description?.es || '',
    isGeneral: false,
  };
}

function generalProfileSummary(locale) {
  return {
    id: GENERAL_PROFILE_ID,
    fileSlug: '',
    sourcePath: 'generador/datos/',
    label: locale === 'en' ? 'General CV (Master Repository)' : 'CV general',
    description: locale === 'en'
      ? 'Master repository containing all your projects, applied experience, education, and technical skills.'
      : 'Repositorio maestro con todos tus proyectos, experiencia aplicada, formación y competencias.',
    isGeneral: true,
  };
}

function mergeProject(baseProject, override) {
  if (!override) return baseProject;
  const mergedI18n = { ...baseProject.i18n };
  for (const loc of LOCALES) {
    const baseLoc = baseProject.i18n?.[loc];
    const overLoc = override.i18n?.[loc];
    if (!baseLoc && !overLoc) continue;
    const bullets = overLoc?.bullets ?? baseLoc?.bullets;
    const problem = overLoc?.problem ?? (overLoc?.bullets ? overLoc.bullets.join(' ') : baseLoc?.problem);
    mergedI18n[loc] = {
      ...baseLoc,
      ...overLoc,
      ...(bullets ? { bullets } : {}),
      ...(problem !== undefined ? { problem } : {}),
      ...((baseLoc?.harvard || overLoc?.harvard) ? { harvard: { ...baseLoc?.harvard, ...overLoc?.harvard } } : {}),
    };
  }
  return {
    ...baseProject,
    ...(override.stack ? { stack: override.stack } : {}),
    ...(override.period ? { period: override.period } : {}),
    ...(override.role ? { role: override.role } : {}),
    ...(override.applied !== undefined ? { applied: override.applied } : {}),
    i18n: mergedI18n,
  };
}

export async function loadContent(input = {}, { root = PROJECT_ROOT } = {}) {
  const options = normalizeOptions(input);
  const sources = [];
  const dataDir = resolve(root, 'generador/datos');
  const [profileModule, projectsModule, educationModule, skillsModule, customProfiles] = await Promise.all([
    importPureModule(resolve(dataDir, 'perfil.mjs'), sources),
    importPureModule(resolve(dataDir, 'proyectos.mjs'), sources),
    importPureModule(resolve(dataDir, 'formacion.mjs'), sources),
    importPureModule(resolve(dataDir, 'stack.mjs'), sources),
    loadProfileDefinitions(root, sources),
  ]);

  const profiles = [
    generalProfileSummary(options.locale),
    ...customProfiles.map(definition => summarizeProfile(definition, options.locale)),
  ];

  let cvProfile = null;
  if (options.profile !== GENERAL_PROFILE_ID) {
    cvProfile = customProfiles.find(item => item.id === options.profile) || null;
    if (!cvProfile) throw new InputError(`El perfil de CV "${options.profile}" no existe.`);
  }
  const activeProfile = profiles.find(item => item.id === options.profile);

  const baseProfile = profileModule.getPerfil(options.locale);
  const profileI18n = cvProfile?.i18n?.[options.locale] || cvProfile?.i18n?.es || null;
  const profile = profileI18n
    ? {
        ...baseProfile,
        ...(profileI18n.role ? { role: profileI18n.role } : {}),
        ...(profileI18n.lead ? { lead: profileI18n.lead } : {}),
        ...(profileI18n.about ? { about: profileI18n.about } : {}),
        ...(profileI18n.languages ? { languages: profileI18n.languages } : {}),
        harvard: {
          ...baseProfile.harvard,
          ...profileI18n.harvard,
        },
      }
    : baseProfile;

  const baseProjects = [...projectsModule.proyectos]
    .sort((a, b) => a.priority - b.priority)
    .map(project => mergeProject(project, cvProfile?.projectOverrides?.[project.slug]));

  let allProjects = baseProjects;
  if (Array.isArray(cvProfile?.projects) && cvProfile.projects.length) {
    const orderMap = new Map(cvProfile.projects.map((slug, index) => [slug, index]));
    allProjects = [...baseProjects].sort((a, b) => {
      const ia = orderMap.has(a.slug) ? orderMap.get(a.slug) : 1000 + a.priority;
      const ib = orderMap.has(b.slug) ? orderMap.get(b.slug) : 1000 + b.priority;
      return ia - ib;
    });
  }

  const defaultProjects = Array.isArray(cvProfile?.projects)
    ? cvProfile.projects.filter(slug => allProjects.some(p => p.slug === slug))
    : allProjects.filter(p => p.defaultInGeneral !== false).map(p => p.slug);

  if (options.projects && options.projects.some(slug => !allProjects.some(p => p.slug === slug))) {
    throw new InputError('Un proyecto seleccionado ya no existe. Actualizá la lista.');
  }
  const selected = new Set(options.projects ?? defaultProjects);
  const projects = allProjects.filter(p => selected.has(p.slug)).map(p => ({
    ...p,
    text: p.i18n[options.locale] || p.i18n.es,
  }));

  const appliedSlugs = Array.isArray(cvProfile?.appliedSlugs)
    ? cvProfile.appliedSlugs
    : allProjects.filter(p => p.applied).map(p => p.slug);

  const rawEducation = cvProfile?.education
    || educationModule.formacion.filter(item => !cvProfile || !Array.isArray(item.profiles) || item.profiles.includes(cvProfile.id));
  const education = rawEducation.map(item => ({
    ...item,
    text: item.i18n[options.locale] || item.i18n.es,
  }));

  const skills = Array.isArray(profileI18n?.skills)
    ? profileI18n.skills.filter(group => group.items?.length)
    : skillsModule.STACK_LAYERS.map(layer => ({
        key: layer.key,
        label: layer[options.locale] || layer.es,
        items: skillsModule.stack.filter(skill => skill.layer === layer.key).map(skill => skill[options.locale] || skill.name),
      })).filter(group => group.items.length);

  const tokens = await readFile(resolve(root, 'src/styles/tokens.css'), 'utf8');
  sources.push(tokens);

  let photo = '';
  if (options.photo && profile.photo) {
    const publicRoot = resolve(root, 'public');
    const photoPath = resolve(publicRoot, '.' + profile.photo);
    if (!photoPath.startsWith(publicRoot + sep)) throw new InputError('La fotografía debe estar dentro de public.');
    const bytes = await readFile(photoPath);
    const ext = photoPath.split('.').pop().toLowerCase();
    const mime = { jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png', webp: 'image/webp' }[ext];
    if (!mime) throw new InputError('La foto debe ser JPG, PNG o WebP.');
    photo = `data:${mime};base64,${bytes.toString('base64')}`;
    sources.push(photo);
  }

  const revision = createHash('sha256').update([options.profile, ...sources].sort().join('\n')).digest('hex').slice(0, 12);
  return {
    options,
    activeProfile,
    profiles,
    defaultProjects,
    appliedSlugs,
    profile,
    projects,
    allProjects,
    education,
    skills,
    tokens,
    photo,
    revision,
  };
}
