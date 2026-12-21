# CV Studio local

Generador local de currículums en formato A4 con HTML/CSS de impresión y Chromium (Playwright), texto seleccionable, enlaces activos, fotografía opcional y tipografías Newsreader, Hanken Grotesk y JetBrains Mono.

Los datos del generador son **independientes de la web pública** (`src/content/`): podés ampliar todo tu recorrido en el repositorio maestro de `CV general` o adaptar cada `perfil CV` a una oferta concreta sin modificar el portafolio online.

## Estructura de datos y perfiles

| Ruta | Propósito |
|---|---|
| `generador/datos/perfil.mjs` | Identidad, contacto, idiomas y presentación general (`es` y `en`, Moderno y Harvard) |
| `generador/datos/proyectos.mjs` | Repositorio maestro con todos los proyectos, experiencias aplicadas, bullets y tecnologías |
| `generador/datos/formacion.mjs` | Carrera universitaria, bootcamps y certificaciones |
| `generador/datos/stack.mjs` | Repositorio maestro de competencias técnicas y de gestión |
| `generador/perfiles/*.mjs` | **Perfiles CV especializados** precargados y listos para adaptar a ofertas puntuales |
| `src/styles/tokens.css` | Paleta tipográfica y cromática compartida |
| `public/mauro.png` | Fotografía original referenciada por la identidad |

### Perfiles CV incluidos

- **`general`** — CV general (repositorio maestro)
- **`desarrollo`** — Desarrollador Full-Stack (Enfoque Backend + IA/Automatizaciones) (`generador/perfiles/desarrollo.mjs`)
- **`ia-automatizaciones`** — IA, Visión y Automatizaciones (más desarrollo) (`generador/perfiles/ia-automatizaciones.mjs`)
- **`cloud-devops`** — Cloud & DevOps Trainee / Jr. (`generador/perfiles/cloud-devops.mjs`)
- **`redes-soporte-it`** — Redes, Sistemas y Soporte IT (`generador/perfiles/redes-soporte-it.mjs`)
- **`analista-funcional-bi`** — Analista Funcional / BI & Datos Jr. (`generador/perfiles/analista-funcional-bi.mjs`)

Para sumar un perfil nuevo, basta con crear un archivo `.mjs` en `generador/perfiles/` exportando `perfilCv`. No requiere reiniciar el servidor: los cambios en `generador/datos/` y `generador/perfiles/` se releen en caliente al actualizar la vista previa o descargar el PDF.

## Abrir el panel

```bash
npm install
npm run cv:install  # solo la primera vez, o tras actualizar Playwright
npm run cv:dev
```

Abrí **http://127.0.0.1:4317** (o `CV_PORT=4318 npm run cv:dev` para otro puerto). Elegí **Perfil de CV**, **Idioma** (`es` / `en`), **Formato** (**Moderno · dos columnas** o **Harvard · una columna ATS**), proyectos incluidos y fotografía.

## Generar desde la terminal

```bash
npm run cv:pdf -- --list-profiles
npm run cv:pdf
npm run cv:pdf -- --profile desarrollo --format harvard --locale es
npm run cv:pdf -- --profile cloud-devops --locale es
npm run cv:pdf -- --profile analista-funcional-bi --locale en --no-photo
npm run cv:pdf -- --output output/pdf/CV-postulacion.pdf
```

Se guardan el PDF y su vista HTML autónoma en `output/pdf/` (ignorado por Git).

## Verificación

```bash
npm run cv:test
npm run lint
npm run build -- --webpack
```
