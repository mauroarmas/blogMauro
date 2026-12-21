import { parseArgs } from 'node:util';
import { resolve } from 'node:path';
import { generatePdfFromModel, writeAtomic } from './lib/pdf.mjs';
import { PROJECT_ROOT, loadContent, normalizeOptions, suggestedPdfFileName } from './lib/content.mjs';

try {
  const { values } = parseArgs({
    options: {
      profile: { type: 'string', default: 'general' },
      locale: { type: 'string', default: 'es' },
      format: { type: 'string', default: 'modern' },
      projects: { type: 'string' },
      'no-photo': { type: 'boolean', default: false },
      'portfolio-url': { type: 'string' },
      output: { type: 'string' },
      'list-profiles': { type: 'boolean', default: false },
    },
  });

  if (values['list-profiles']) {
    const model = await loadContent({ locale: values.locale, photo: false });
    for (const p of model.profiles) {
      console.log(`${p.id.padEnd(26)} ${p.label} (${p.sourcePath})`);
    }
    process.exit(0);
  }

  const options = normalizeOptions({
    profile: values.profile,
    locale: values.locale,
    format: values.format,
    photo: !values['no-photo'],
    portfolioUrl: values['portfolio-url'],
    ...(values.projects !== undefined ? { projects: values.projects.split(',').filter(Boolean) } : {}),
  });

  const model = await loadContent(options);
  const defaultFile = suggestedPdfFileName(model.options, model.activeProfile);
  const path = resolve(PROJECT_ROOT, values.output || `output/pdf/${defaultFile}`);
  if (!path.endsWith('.pdf')) throw new Error('El archivo de salida debe terminar en .pdf.');

  const result = await generatePdfFromModel(model);
  await writeAtomic(path, result.pdf);
  await writeAtomic(path.replace(/\.pdf$/, '.html'), Buffer.from(result.html, 'utf8'));
  console.log(`CV generado (${model.activeProfile.label} · ${model.options.format} · ${model.options.locale}):\n${path} (${result.pages} ${result.pages === 1 ? 'página' : 'páginas'})\nVista HTML guardada junto al PDF.`);
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
