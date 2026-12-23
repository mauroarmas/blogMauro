import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, mkdir, cp, readFile, writeFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import http from 'node:http';
import { chromium } from 'playwright';
import { loadContent, normalizeOptions, suggestedPdfFileName, PROJECT_ROOT } from '../lib/content.mjs';
import { renderCv } from '../lib/template.mjs';
import { extractDocument } from '../lib/documents.mjs';
import { startServer } from '../server.mjs';

const compact = value => value.replace(/[–—‑]/g, '-').replace(/\s+/g, ' ').trim();

// No se toca ningún archivo real del perfil durante la prueba de actualización en caliente.
test('Las ediciones de generador/datos y generador/perfiles se leen en caliente sin reiniciar', async () => {
  const root = await mkdtemp(join(tmpdir(), 'cv-content-'));
  try {
    await mkdir(join(root, 'src/styles'), { recursive: true });
    await mkdir(join(root, 'generador'), { recursive: true });
    await cp(join(PROJECT_ROOT, 'generador/datos'), join(root, 'generador/datos'), { recursive: true });
    await cp(join(PROJECT_ROOT, 'generador/perfiles'), join(root, 'generador/perfiles'), { recursive: true });
    await cp(join(PROJECT_ROOT, 'src/styles/tokens.css'), join(root, 'src/styles/tokens.css'));

    const before = await loadContent({ photo: false }, { root });
    const profilePath = join(root, 'generador/datos/perfil.mjs');
    await writeFile(profilePath, (await readFile(profilePath, 'utf8')).replace('Estudiante de 5.º año', 'BIOGRAFIA ACTUALIZADA: Estudiante de 5.º año'));
    const projectsPath = join(root, 'generador/datos/proyectos.mjs');
    await writeFile(projectsPath, (await readFile(projectsPath, 'utf8')) + '\nproyectos.push({ ...proyectos[0], slug: "nuevo-proyecto", priority: 0, defaultInGeneral: true });\n');

    const newProfilePath = join(root, 'generador/perfiles/oferta-puntual.mjs');
    await writeFile(newProfilePath, `export const perfilCv = {
      id: 'oferta-puntual',
      order: 99,
      label: { es: 'Oferta Puntual Demo' },
      projects: ['nuevo-proyecto'],
      i18n: { es: { role: 'Rol Adaptado a Oferta', about: 'Resumen adaptado exclusivamente.' } }
    };\n`);

    const after = await loadContent({ photo: false }, { root });
    assert.match(after.profile.about, /BIOGRAFIA ACTUALIZADA/);
    assert.equal(after.projects.length, before.projects.length + 1);
    assert.equal(after.projects[0].slug, 'nuevo-proyecto');
    assert.notEqual(after.revision, before.revision);
    assert.match(await renderCv(after), /BIOGRAFIA ACTUALIZADA/);

    const custom = await loadContent({ profile: 'oferta-puntual', photo: false }, { root });
    assert.equal(custom.profile.role, 'Rol Adaptado a Oferta');
    assert.deepEqual(custom.projects.map(p => p.slug), ['nuevo-proyecto']);
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});

test('Opciones, validación de perfiles, selección vacía y protocolos inseguros', async () => {
  for (const options of [
    null,
    [],
    { locale: 'fr' },
    { profile: '../secreto' },
    { profile: 'Mayusculas' },
    { photo: 'yes' },
    { projects: 'trimia' },
    { portfolioUrl: 'javascript:alert(1)' },
    { portfolioUrl: 'https://user:pass@example.com' },
  ]) {
    assert.throws(() => normalizeOptions(options));
  }
  await assert.rejects(loadContent({ projects: ['no-existe'] }));
  await assert.rejects(loadContent({ profile: 'perfil-inexistente', photo: false }));
  assert.equal((await loadContent({ projects: [], photo: false })).projects.length, 0);

  const selected = await loadContent({ locale: 'en', projects: ['trimia'], photo: false, portfolioUrl: 'https://example.com/' });
  assert.equal(selected.projects.length, 1);
  assert.equal(selected.options.portfolioUrl, 'https://example.com');
  assert.equal(normalizeOptions({ locale: 'en', portfolioUrl: 'https://mauroarmas.netlify.app/es' }).portfolioUrl, 'https://mauroarmas.netlify.app');
  assert.match(await renderCv(selected), /https:\/\/example\.com\/en/);

  assert.equal(suggestedPdfFileName({ profile: 'general', locale: 'es', format: 'modern' }), 'CV-Mauro-Armas-es.pdf');
  assert.equal(suggestedPdfFileName({ profile: 'desarrollo', locale: 'es', format: 'harvard' }, { fileSlug: 'desarrollo' }), 'CV-Mauro-Armas-harvard-desarrollo-es.pdf');
});

test('El contenido se escapa como texto, no se ejecuta como HTML', async () => {
  const model = await loadContent({ projects: [], photo: false });
  model.profile.about = '</p><script>window.injected = true</script><p>';
  model.profile.name = '</script><script>window.injected = true</script>';
  const html = await renderCv(model);
  assert.ok(!html.includes('<script>window.injected = true</script>'));
  assert.match(html, /&lt;script&gt;window.injected/);
});

async function inspectModernLayout(page, model) {
  await page.setContent(await renderCv(model));
  await page.waitForFunction(() => window.__CV_READY || window.__CV_ERROR);
  const result = await page.evaluate(() => {
    const violations = [];
    for (const sheet of document.querySelectorAll('.sheet')) {
      const rect = sheet.getBoundingClientRect();
      for (const element of sheet.querySelectorAll('p, h1, h2, h3, footer, .side-footer, .project-heading, .cv-side, .cv-main')) {
        const box = element.getBoundingClientRect();
        if (box.bottom > rect.bottom + 1 || box.top < rect.top - 1 || box.right > rect.right + 1) violations.push(element.className || element.tagName);
      }
    }
    return {
      error: window.__CV_ERROR,
      pages: window.__CV_RESULT?.pages,
      text: document.getElementById('pages').textContent,
      biography: [...document.querySelectorAll('.biography p')].map(p => p.textContent).join(' '),
      violations,
    };
  });
  assert.equal(result.error, undefined, `Error de layout moderno (${model.options.profile}/${model.options.locale})`);
  assert.deepEqual(result.violations, [], `Desborde A4 moderno (${model.options.profile}/${model.options.locale})`);
  assert.ok(compact(result.biography) === compact(model.profile.about), 'La biografía no se debe truncar');
  for (const p of model.projects) {
    for (const bullet of p.text.bullets) {
      assert.ok(compact(result.text).includes(compact(bullet)), `Falta bullet de ${p.slug} en ${model.options.profile}`);
    }
  }
  return result;
}

async function inspectHarvardLayout(page, model) {
  const html = await renderCv(model);
  assert.doesNotMatch(html, /id="side-source"|class="portrait"/);
  await page.setContent(html);
  await page.waitForFunction(() => window.__CV_READY || window.__CV_ERROR);
  const result = await page.evaluate(() => {
    const violations = [];
    for (const sheet of document.querySelectorAll('.sheet')) {
      const rect = sheet.getBoundingClientRect();
      if (sheet.querySelector('.cv-side')) violations.push('cv-side');
      for (const element of sheet.querySelectorAll('p, h1, h2, h3, li, .h-row')) {
        const box = element.getBoundingClientRect();
        if (box.bottom > rect.bottom + 1 || box.top < rect.top - 1 || box.right > rect.right + 1) violations.push(element.className || element.tagName);
      }
    }
    return {
      error: window.__CV_ERROR,
      pages: window.__CV_RESULT?.pages,
      text: document.getElementById('pages').textContent,
      summary: [...document.querySelectorAll('.h-summary p')].map(p => p.textContent).join(' '),
      violations,
    };
  });
  assert.equal(result.error, undefined, `Error de layout Harvard (${model.options.profile}/${model.options.locale})`);
  assert.deepEqual(result.violations, [], `Desborde A4 Harvard (${model.options.profile}/${model.options.locale})`);
  assert.ok(result.pages >= 1);
  const text = compact(result.text);
  assert.equal(compact(result.summary), compact(model.profile.harvard.summary), 'El resumen Harvard no se debe truncar');
  for (const p of model.projects) {
    for (const bullet of p.text.bullets) {
      assert.ok(text.includes(compact(bullet)), `Falta bullet de ${p.slug} en Harvard ${model.options.profile}`);
    }
  }
  return result;
}

test('CV general en A4 conserva todo el contenido en español, inglés y con textos extensos', async () => {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage();
    await page.emulateMedia({ media: 'print' });
    for (const locale of ['es', 'en']) {
      const model = await loadContent({ locale });
      assert.equal(model.allProjects.length, 7, 'El repositorio maestro debe listar los 7 proyectos');
      assert.equal(model.projects.length, 5, 'CV general selecciona por defecto los 5 proyectos troncales');
      const result = await inspectModernLayout(page, model);
      assert.equal(result.pages, 2);
      const pdf = await page.pdf({ format: 'A4', preferCSSPageSize: true, printBackground: true });
      assert.equal(pdf.subarray(0, 4).toString(), '%PDF');
      const extracted = (await extractDocument(pdf, { type: 'application/pdf' })).text;
      assert.match(extracted, /www\.linkedin\.com\/in\/mauro-armas/);
      assert.match(extracted, new RegExp(`mauroarmas\\.netlify\\.app/${locale}`));
    }
    const long = await loadContent({ photo: false });
    long.profile.about = Array.from({ length: 70 }, (_, i) => `Párrafo ${i}: arquitectura, infraestructura y desarrollo de aplicaciones con texto que debe conservarse completo.`).join(' ');
    long.projects = [...long.projects, ...long.projects.map(p => ({ ...p, slug: p.slug + '-extra' }))];
    const result = await inspectModernLayout(page, long);
    assert.ok(result.pages > 3);
    const empty = await loadContent({ projects: [], photo: false });
    await inspectModernLayout(page, empty);
  } finally {
    await browser.close();
  }
});

test('Todos los perfiles CV especializados paginan sin desbordes en Moderno y Harvard (ES/EN)', async () => {
  const base = await loadContent({ photo: false });
  const expectedCoreIds = [
    'general',
    'desarrollo',
    'ia-automatizaciones',
    'cloud-devops',
  ];
  assert.deepEqual(base.profiles.map(p => p.id), expectedCoreIds);

  const browser = await chromium.launch();
  try {
    const page = await browser.newPage();
    await page.emulateMedia({ media: 'print' });
    for (const profileId of expectedCoreIds) {
      for (const locale of ['es', 'en']) {
        const expectedStudentPrefix = locale === 'es'
          ? /^Estudiante avanzado de Ingeniería en Sistemas de Información\b/
          : /^Advanced Information Systems Engineering Student\b/;
        const modernModel = await loadContent({ profile: profileId, locale, format: 'modern', photo: false });
        assert.match(modernModel.profile.role, expectedStudentPrefix, `El rol en ${profileId}/${locale} debe iniciar con la condición de estudiante avanzado de Ingeniería en Sistemas`);
        await inspectModernLayout(page, modernModel);
        const harvardModel = await loadContent({ profile: profileId, locale, format: 'harvard', photo: false });
        assert.match(harvardModel.profile.harvard.headline, expectedStudentPrefix, `El titular Harvard en ${profileId}/${locale} debe iniciar con la condición de estudiante avanzado de Ingeniería en Sistemas`);
        await inspectHarvardLayout(page, harvardModel);
      }
    }
    // Verificar extracción PDF Harvard en el perfil Desarrollo unificado (Full-Stack enfoque Backend + IA)
    const devHarvard = await loadContent({ profile: 'desarrollo', locale: 'es', format: 'harvard' });
    await page.setContent(await renderCv(devHarvard));
    await page.waitForFunction(() => window.__CV_READY || window.__CV_ERROR);
    const pdf = await page.pdf({ format: 'A4', preferCSSPageSize: true, printBackground: true, tagged: true, outline: true });
    assert.ok(pdf.byteLength < 1024 * 1024, 'El PDF Harvard debe ser liviano para portales ATS');
    const extracted = (await extractDocument(pdf, { type: 'application/pdf' })).text;
    for (const term of [/NestJS/, /FastAPI/, /Java 21/, /Spring Boot 3/, /React/, /BullMQ/, /Cypress/, /Testcontainers/]) {
      assert.match(extracted, term, `Falta "${term}" en Harvard para desarrollo`);
    }

    // Verificar extracción ATS en ambos formatos para el perfil Cloud & DevOps (AWS)
    for (const format of ['modern', 'harvard']) {
      const cloudModel = await loadContent({ profile: 'cloud-devops', locale: 'es', format, photo: false });
      await page.setContent(await renderCv(cloudModel));
      await page.waitForFunction(() => window.__CV_READY || window.__CV_ERROR);
      const cloudPdf = await page.pdf({ format: 'A4', preferCSSPageSize: true, printBackground: true, tagged: true, outline: true });
      assert.ok(cloudPdf.byteLength < 1024 * 1024, `El PDF ${format} sin foto debe ser liviano para portales ATS`);
      const cloudText = (await extractDocument(cloudPdf, { type: 'application/pdf' })).text;
      for (const term of [/Estudiante avanzado de Ingeniería en Sistemas de Información/, /AWS/, /Linux/, /Docker/, /GitHub Actions/, /Proxmox/, /SDN/]) {
        assert.match(cloudText, term, `Falta "${term}" en ${format} para cloud-devops`);
      }
      assert.doesNotMatch(cloudText, /Google Cloud|GCP/, `No debe aparecer GCP en ${format} para cloud-devops`);
    }
  } finally {
    await browser.close();
  }
});

test('Servidor local: rutas acotadas, origen y token obligatorios para exportar', async () => {
  const app = await startServer({ port: 0 });
  try {
    assert.equal(app.server.address().address, '127.0.0.1');
    const response = await fetch(app.url);
    assert.equal(response.status, 200);
    assert.match(response.headers.get('x-robots-tag'), /noindex/);
    const html = await response.text();
    assert.doesNotMatch(html, /studio-nav|Ofertas|Seguimiento|Configuración/, 'El menú antiguo no debe existir');
    const token = html.match(/name="cv-token" content="([^"]+)"/)[1];

    const contentRes = await fetch(app.url + '/api/content?profile=desarrollo&locale=es');
    assert.equal(contentRes.status, 200);
    const contentJson = await contentRes.json();
    assert.equal(contentJson.activeProfile.id, 'desarrollo');
    assert.equal(contentJson.profiles.length, 4);

    assert.equal((await fetch(app.url + '/generador/lib/content.mjs')).status, 404);
    assert.equal((await fetch(app.url + '/public/cv/CV-Armas_Maurov2.pdf')).status, 404);
    const badHost = await new Promise((resolve, reject) => {
      const req = http.get(app.url, { headers: { Host: 'evil.example' } }, res => { res.resume(); resolve(res.statusCode); });
      req.on('error', reject);
    });
    assert.equal(badHost, 403);
    assert.equal((await fetch(app.url, { headers: { Origin: 'https://evil.example' } })).status, 403);
    assert.equal((await fetch(app.url + '/api/pdf', { method: 'POST' })).status, 403);
    const invalid = await fetch(app.url + '/api/pdf', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-CV-Token': token },
      body: 'null',
    });
    assert.equal(invalid.status, 400);
    const pdf = await fetch(app.url + '/api/pdf', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-CV-Token': token },
      body: JSON.stringify({ profile: 'cloud-devops', photo: false }),
    });
    assert.equal(pdf.status, 200);
    assert.equal(pdf.headers.get('content-type'), 'application/pdf');
    assert.equal(pdf.headers.get('x-cv-profile'), 'cloud-devops');
    assert.match(pdf.headers.get('content-disposition'), /CV-Mauro-Armas-cloud-devops-es\.pdf/);
    assert.equal(Buffer.from(await pdf.arrayBuffer()).subarray(0, 4).toString(), '%PDF');
  } finally {
    await app.close();
  }
});

test('Panel: selector de perfiles CV, vista previa, opciones y descarga funcionan en conjunto', async () => {
  const app = await startServer({ port: 0 });
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ viewport: { width: 1440, height: 1100 } });
    await page.goto(app.url);
    await page.locator('#download:not([disabled])').waitFor();
    assert.equal(await page.locator('.studio-nav').count(), 0);
    assert.equal(await page.locator('#active-profile-badge').textContent(), 'CV general');
    assert.match(await page.locator('#page-count').textContent(), /2 páginas/);
    assert.match(await page.locator('#selection-count').textContent(), /5 \/ 7/);

    const first = page.locator('#projects input:checked').first();
    const slug = await first.inputValue();
    await first.uncheck();
    await page.locator('#download:not([disabled])').waitFor();
    assert.match(await page.locator('#selection-count').textContent(), /4 \/ 7/);

    await page.selectOption('#locale', 'en');
    await page.locator('#download:not([disabled])').waitFor();
    assert.equal(await page.locator(`#projects input[value="${slug}"]`).isChecked(), false);
    const [generalFile] = await Promise.all([page.waitForEvent('download'), page.click('#download')]);
    assert.equal(generalFile.suggestedFilename(), 'CV-Mauro-Armas-en.pdf');
    assert.equal(await generalFile.failure(), null);

    // Cambiar a un perfil especializado aplica su propia selección de proyectos y textos
    await page.selectOption('#profile', 'desarrollo');
    await page.locator('#download:not([disabled])').waitFor();
    assert.match(await page.locator('#active-profile-badge').textContent(), /Full-Stack Developer \(Backend & SQL Focus\)/);
    assert.match(await page.locator('#profile-source').textContent(), /generador\/perfiles\/desarrollo\.mjs/);
    assert.match(await page.locator('#selection-count').textContent(), /4 \/ 7/);

    await page.selectOption('#format', 'harvard');
    await page.locator('#download:not([disabled])').waitFor();
    assert.equal(await page.locator('#photo').isDisabled(), true);
    assert.equal(await page.frameLocator('#preview').locator('body.format-harvard').count(), 1);
    const [harvardDevFile] = await Promise.all([page.waitForEvent('download'), page.click('#download')]);
    assert.equal(harvardDevFile.suggestedFilename(), 'CV-Mauro-Armas-harvard-desarrollo-en.pdf');
    assert.equal(await harvardDevFile.failure(), null);
  } finally {
    await browser.close();
    await app.close();
  }
});
