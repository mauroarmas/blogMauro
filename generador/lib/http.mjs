import { timingSafeEqual } from 'node:crypto';
import { StudioError, publicError } from './errors.mjs';

const MAX_JSON_BYTES = 64 * 1024;

export function assertLocalContext(req, port) {
  const extra = process.env.CV_ALLOWED_HOSTS ? process.env.CV_ALLOWED_HOSTS.split(',').map(s => s.trim()).filter(Boolean) : [];
  const hosts = [`127.0.0.1:${port}`, `localhost:${port}`, ...extra];
  const origins = hosts.map(host => `http://${host}`);
  if (!hosts.includes(req.headers.host) || (req.headers.origin && !origins.includes(req.headers.origin)) || req.headers['sec-fetch-site'] === 'cross-site') {
    throw new StudioError('FORBIDDEN', 'Este módulo solo admite acceso local desde su propio panel.', { status: 403 });
  }
}

export function assertToken(req, token) {
  const supplied = Buffer.from(String(req.headers['x-cv-token'] || ''));
  const expected = Buffer.from(token);
  if (supplied.length !== expected.length || !timingSafeEqual(supplied, expected)) {
    throw new StudioError('FORBIDDEN', 'Abrí el panel local para continuar.', { status: 403 });
  }
}

export async function readJson(req, { maxBytes = MAX_JSON_BYTES } = {}) {
  if (req.headers['content-type']?.split(';')[0] !== 'application/json') throw new StudioError('INVALID_INPUT', 'Se requiere JSON.');
  let size = 0;
  const chunks = [];
  for await (const chunk of req) {
    size += chunk.length;
    if (size > maxBytes) throw new StudioError('INPUT_LIMIT', 'La solicitud es demasiado grande.', { status: 413 });
    chunks.push(chunk);
  }
  try { return JSON.parse(Buffer.concat(chunks).toString('utf8')); }
  catch { throw new StudioError('INVALID_INPUT', 'El JSON no es válido.'); }
}

export function sendError(res, error, requestId) {
  const body = JSON.stringify(publicError(error, requestId));
  res.writeHead(error instanceof StudioError ? error.status : 500, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(body);
}
