// Módulo plano (sin 'use client') para que tanto Server Components (page.js) como
// Client Components (ProjectFilter) compartan la misma normalización de área sin
// cruzar el boundary cliente/servidor. Las etiquetas visibles viven en los
// diccionarios de idioma (dict.filters), alineadas a los 3 pilares del perfil.
export const AREA_KEYS = ['todos', 'desarrollo', 'ia', 'infraestructura'];

export function normalizeArea(value) {
  return AREA_KEYS.includes(value) ? value : 'todos';
}
