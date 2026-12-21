import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { randomBytes, randomUUID } from 'node:crypto';
import { pathToFileURL } from 'node:url';
import { InputError, loadContent, suggestedPdfFileName } from './lib/content.mjs';
import { renderCv } from './lib/template.mjs';
import { generatePdfFromModel } from './lib/pdf.mjs';
import { assertLocalContext, assertToken, readJson, sendError } from './lib/http.mjs';
import { StudioError } from './lib/errors.mjs';

const assets = new Map([
  ['/assets/studio.css', ['studio.css', 'text/css']],
  ['/assets/studio.js', ['studio.js', 'text/javascript']],
]);
const asset = name => readFile(new URL(`./assets/${name}`, import.meta.url), 'utf8');

function queryOptions(url) {
  return {
    profile: url.searchParams.get('profile') || 'general',
    locale: url.searchParams.get('locale') || 'es',
    format: url.searchParams.get('format') || 'modern',
    photo: url.searchParams.get('photo') !== 'false',
    portfolioUrl: url.searchParams.get('portfolioUrl') || '',
    ...(url.searchParams.has('projects') ? { projects: url.searchParams.get('projects').split(',').filter(Boolean) } : {}),
  };
}

export async function startServer({ port = 4317, root } = {}) {
  if (!Number.isInteger(port) || port < 0 || port > 65535) throw new Error('Puerto inválido.');
  const token = randomBytes(32).toString('hex');
  let actualPort;

  const server = http.createServer(async (req, res) => {
    const send = (status, type, body) => {
      res.writeHead(status, { 'Content-Type': `${type}; charset=utf-8` });
      res.end(body);
    };
    res.setHeader('Cache-Control', 'no-store');
    res.setHeader('X-Robots-Tag', 'noindex, nofollow');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('X-Frame-Options', 'SAMEORIGIN');
    res.setHeader('Referrer-Policy', 'no-referrer');
    res.setHeader('Content-Security-Policy', "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src data:; connect-src 'self'; frame-ancestors 'self'; object-src 'none'; base-uri 'none'; form-action 'none'");
    try {
      assertLocalContext(req, actualPort);
      if (!['GET', 'HEAD', 'OPTIONS'].includes(req.method)) assertToken(req, token);
      const url = new URL(req.url, `http://${req.headers.host}`);

      if (req.method === 'GET' && url.pathname === '/') {
        send(200, 'text/html', (await asset('studio.html')).replace('__TOKEN__', token));
      } else if (req.method === 'GET' && assets.has(url.pathname)) {
        const [name, type] = assets.get(url.pathname);
        send(200, type, await asset(name));
      } else if (req.method === 'GET' && url.pathname === '/api/content') {
        const model = await loadContent({
          profile: url.searchParams.get('profile') || 'general',
          locale: url.searchParams.get('locale') || 'es',
          photo: false,
        }, { root });
        send(200, 'application/json', JSON.stringify({
          name: model.profile.name,
          revision: model.revision,
          activeProfile: model.activeProfile,
          profiles: model.profiles,
          defaultProjects: model.defaultProjects,
          projects: model.allProjects.map(p => ({
            slug: p.slug,
            name: (p.i18n[model.options.locale] || p.i18n.es).name,
          })),
        }));
      } else if (req.method === 'GET' && url.pathname === '/preview') {
        send(200, 'text/html', await renderCv(await loadContent(queryOptions(url), { root })));
      } else if (req.method === 'POST' && url.pathname === '/api/pdf') {
        const options = await readJson(req);
        const model = await loadContent(options, { root });
        const generated = await generatePdfFromModel(model);
        const filename = suggestedPdfFileName(model.options, model.activeProfile);
        res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
        res.setHeader('X-CV-Profile', model.options.profile);
        res.setHeader('X-CV-Pages', String(generated.pages));
        res.writeHead(200, { 'Content-Type': 'application/pdf', 'Content-Length': generated.pdf.byteLength });
        res.end(generated.pdf);
      } else {
        send(404, 'text/plain', 'No encontrado.');
      }
    } catch (error) {
      if (!res.headersSent) {
        const safeError = error instanceof InputError ? new StudioError('INVALID_INPUT', error.message) : error;
        sendError(res, safeError, randomUUID());
      } else {
        res.end();
      }
    }
  });

  server.requestTimeout = 30000;
  const host = process.env.CV_HOST || '127.0.0.1';
  await new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(port, host, resolve);
  });
  actualPort = server.address().port;
  return {
    server,
    url: `http://${host}:${actualPort}`,
    close: () => new Promise((resolve, reject) => server.close(error => (error ? reject(error) : resolve()))),
  };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const app = await startServer({ port: Number(process.env.CV_PORT || 4317) });
  for (const sig of ['SIGINT', 'SIGTERM']) process.once(sig, () => app.close().finally(() => process.exit(0)));
  console.log(`\nCV Studio · privado y local\n${app.url}\n\nLee generador/datos/ (CV general) y generador/perfiles/ en cada vista previa y exportación.\nCtrl+C para cerrar.\n`);
}
