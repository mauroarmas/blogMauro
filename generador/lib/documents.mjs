import { execFile } from 'node:child_process';
import { TextDecoder } from 'node:util';
import { StudioError } from './errors.mjs';

const MAX_OUTPUT = 2 * 1024 * 1024;

function restrictedEnvironment(env = process.env) {
  const allowed = ['PATH', 'LANG', 'LC_ALL', 'TMPDIR', 'SYSTEMROOT', 'WINDIR'];
  return Object.fromEntries(allowed.filter(key => env[key] !== undefined).map(key => [key, env[key]]));
}

function execute(program, args, input, timeout) {
  return new Promise((resolve, reject) => {
    const child = execFile(program, args, { encoding: 'buffer', timeout, maxBuffer: MAX_OUTPUT, env: restrictedEnvironment(), windowsHide: true }, (error, stdout) => {
      if (error) return reject(new StudioError('UNREADABLE_SOURCE', 'No se pudo leer el PDF.', { status: 422 }));
      resolve(stdout);
    });
    child.stdin.on('error', () => {});
    child.stdin.end(input);
  });
}

function decode(bytes) {
  try { return new TextDecoder('utf-8', { fatal: true }).decode(bytes); }
  catch { throw new StudioError('UNREADABLE_SOURCE', 'El texto debe estar codificado en UTF-8.', { status: 422 }); }
}

export async function extractDocument(input, { type, timeoutMs = 30000 } = {}) {
  if (!(input instanceof Uint8Array)) throw new StudioError('INVALID_INPUT', 'Documento inválido.');
  const bytes = Buffer.from(input);
  if (bytes.length > 25 * 1024 * 1024) throw new StudioError('INPUT_LIMIT', 'El documento supera 25 MiB.', { status: 413 });
  if (type === 'text/plain') {
    const original = decode(bytes);
    if (!original.trim()) throw new StudioError('UNREADABLE_SOURCE', 'El texto está vacío.', { status: 422 });
    return { original, text: original.replace(/\r\n?/g, '\n'), pages: null };
  }
  if (type !== 'application/pdf') throw new StudioError('INVALID_MEDIA_TYPE', 'Solo se admite texto UTF-8 o PDF.');
  const started = Date.now();
  const info = decode(await execute('pdfinfo', ['-'], bytes, timeoutMs));
  const match = /^Pages:\s*(\d+)\s*$/mi.exec(info);
  if (!match || Number(match[1]) < 1) throw new StudioError('UNREADABLE_SOURCE', 'No se pudo determinar la cantidad de páginas.', { status: 422 });
  const pages = Number(match[1]);
  const remaining = timeoutMs - (Date.now() - started);
  if (remaining <= 0) throw new StudioError('UNREADABLE_SOURCE', 'La lectura del PDF superó el tiempo permitido.', { status: 422 });
  const text = decode(await execute('pdftotext', ['-enc', 'UTF-8', '-', '-'], bytes, remaining)).replace(/\r\n?/g, '\n');
  if (!text.replace(/\f/g, '').trim()) throw new StudioError('UNREADABLE_SOURCE', 'El PDF no contiene texto legible.', { status: 422 });
  return { original: null, text, pages };
}
