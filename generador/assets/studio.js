const form = document.getElementById('options');
const profileSelect = document.getElementById('profile');
const locale = document.getElementById('locale');
const projects = document.getElementById('projects');
const preview = document.getElementById('preview');
const status = document.getElementById('status');
const errorBox = document.getElementById('error');
const download = document.getElementById('download');
const format = document.getElementById('format');
const photo = document.getElementById('photo');
const profileDesc = document.getElementById('profile-desc');
const profileSource = document.getElementById('profile-source');
const profileBadge = document.getElementById('active-profile-badge');

let initialized = false;
let manualProjects = false;
let exporting = false;
let previewReady = false;
let currentProfileMeta = { id: 'general', fileSlug: '', label: 'CV general' };
let timer;

// El formato Harvard no usa fotografía: la opción queda deshabilitada mientras esté elegido.
function syncFormat() {
  const harvard = format.value === 'harvard';
  photo.disabled = harvard;
  document.getElementById('photo-option').classList.toggle('is-disabled', harvard);
}

function fileName(config) {
  const formatPart = config.format === 'harvard' ? 'harvard-' : '';
  const slug = currentProfileMeta?.fileSlug || (config.profile !== 'general' ? config.profile : '');
  const profilePart = slug ? `${slug}-` : '';
  return `CV-Mauro-Armas-${formatPart}${profilePart}${config.locale}.pdf`;
}

function showError(message = '') {
  errorBox.hidden = !message;
  errorBox.textContent = message;
}

function options() {
  return {
    profile: profileSelect.value || 'general',
    locale: locale.value,
    format: format.value,
    projects: [...projects.querySelectorAll('input:checked')].map(input => input.value),
    photo: format.value !== 'harvard' && photo.checked,
    portfolioUrl: document.getElementById('portfolio-url').value.trim(),
  };
}

function renderProfileOptions(profiles, activeId) {
  profileSelect.replaceChildren();
  const generalItem = profiles.find(item => item.isGeneral) || { id: 'general', label: 'CV general' };
  const generalOption = document.createElement('option');
  generalOption.value = generalItem.id;
  generalOption.textContent = generalItem.label;
  profileSelect.append(generalOption);

  const specialized = profiles.filter(item => !item.isGeneral);
  if (specialized.length) {
    const group = document.createElement('optgroup');
    group.label = locale.value === 'en' ? 'Specialized CV Profiles' : 'Perfiles CV';
    for (const item of specialized) {
      const opt = document.createElement('option');
      opt.value = item.id;
      opt.textContent = item.label;
      group.append(opt);
    }
    profileSelect.append(group);
  }
  profileSelect.value = activeId;
}

async function refreshContent({ resetProjects = false } = {}) {
  if (resetProjects) manualProjects = false;
  const previous = new Map([...projects.querySelectorAll('input')].map(input => [input.value, input.checked]));
  const params = new URLSearchParams({
    profile: profileSelect.value || 'general',
    locale: locale.value,
  });
  const response = await fetch(`/api/content?${params}`);
  const data = await response.json();
  if (!response.ok) throw new Error(data.error?.message || data.error || 'No se pudo cargar el contenido.');

  currentProfileMeta = data.activeProfile;
  renderProfileOptions(data.profiles, data.activeProfile.id);
  profileDesc.textContent = data.activeProfile.description || '';
  profileSource.textContent = data.activeProfile.sourcePath || '';
  profileBadge.textContent = data.activeProfile.label;

  const defaultSet = new Set(data.defaultProjects || []);
  projects.replaceChildren();
  for (const project of data.projects) {
    const label = document.createElement('label');
    label.className = 'project-option';
    const input = document.createElement('input');
    input.type = 'checkbox';
    input.value = project.slug;
    input.checked = (!initialized || !manualProjects)
      ? defaultSet.has(project.slug)
      : (previous.has(project.slug) ? previous.get(project.slug) : defaultSet.has(project.slug));
    const name = document.createElement('span');
    name.textContent = project.name;
    label.append(input, name);
    projects.append(label);
  }
  initialized = true;
}

function refreshPreview() {
  if (!form.reportValidity()) return;
  showError();
  previewReady = false;
  download.disabled = true;
  status.textContent = 'Actualizando vista previa…';
  const config = options();
  document.getElementById('selection-count').textContent = `${config.projects.length} / ${projects.children.length}`;
  preview.src = '/preview?' + new URLSearchParams({
    ...config,
    projects: config.projects.join(','),
    t: Date.now(),
  });
}

async function refresh({ resetProjects = false } = {}) {
  try {
    await refreshContent({ resetProjects });
    refreshPreview();
  } catch (error) {
    showError(error.message);
    status.textContent = 'No se pudo actualizar';
  }
}

window.addEventListener('message', event => {
  if (event.origin !== location.origin || event.source !== preview.contentWindow) return;
  if (event.data.type === 'cv-ready') {
    previewReady = true;
    download.disabled = exporting;
    document.getElementById('page-count').textContent = `${event.data.pages} ${event.data.pages === 1 ? 'página' : 'páginas'}`;
    status.textContent = 'Contenido actualizado';
  } else if (event.data.type === 'cv-error') {
    showError(event.data.message);
    status.textContent = 'Revisá el contenido';
  }
});

// Los errores de validación del servidor también deben ser visibles en el panel.
preview.addEventListener('load', () => {
  const body = preview.contentDocument?.body;
  if (body && !preview.contentDocument.getElementById('pages') && preview.src !== 'about:blank') {
    try { showError(JSON.parse(body.textContent).error?.message || JSON.parse(body.textContent).error); }
    catch { showError('No se pudo cargar la vista previa.'); }
    status.textContent = 'Revisá las opciones';
  }
});

form.addEventListener('change', event => {
  if (event.target === format) syncFormat();
  if (event.target === profileSelect) {
    refresh({ resetProjects: true });
  } else if (event.target === locale) {
    refresh();
  } else {
    if (projects.contains(event.target)) manualProjects = true;
    refreshPreview();
  }
});

document.getElementById('portfolio-url').addEventListener('input', () => {
  clearTimeout(timer);
  timer = setTimeout(refreshPreview, 650);
});

document.getElementById('refresh').addEventListener('click', () => refresh());

form.addEventListener('submit', async event => {
  event.preventDefault();
  if (exporting || !form.reportValidity()) return;
  exporting = true;
  download.disabled = true;
  showError();
  status.textContent = 'Generando PDF…';
  try {
    const config = options();
    const response = await fetch('/api/pdf', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-CV-Token': document.querySelector('meta[name=cv-token]').content,
      },
      body: JSON.stringify(config),
    });
    if (!response.ok) {
      const problem = await response.json();
      throw new Error(problem.error?.message || problem.error || 'No se pudo generar el PDF.');
    }
    const url = URL.createObjectURL(await response.blob());
    const a = document.createElement('a');
    a.href = url;
    a.download = fileName(config);
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 30000);
    status.textContent = 'PDF descargado';
    await refreshContent();
    refreshPreview();
  } catch (error) {
    showError(error.message);
    status.textContent = 'No se pudo generar';
  } finally {
    exporting = false;
    download.disabled = !previewReady;
  }
});

syncFormat();
refresh({ resetProjects: true });
