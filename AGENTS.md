<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

## Sincronización con Roadmap de Empleabilidad (`/home/mauro/Proyectos/Roadmap`)

Este repositorio convive con el gestor de Roadmap profesional de Mauro en `/home/mauro/Proyectos/Roadmap` (`http://localhost:8765`):
- **Plan maestro y decisiones de carrera:** `/home/mauro/Proyectos/Roadmap/Roadmap.md`
- **Estado vivo de cursos, hitos y entregables:** `/home/mauro/Proyectos/Roadmap/data.json`

### Reglas de alineación entre ambos proyectos
1. **5 perfiles CV activos en `generador/perfiles/`**: `desarrollo` (Full-Stack con enfoque Backend + IA/Automatizaciones, unificando Node.js/NestJS, Python/FastAPI, Java/Spring Boot y React), `ia-automatizaciones` (IA, Visión y Automatizaciones + desarrollo), `cloud-devops`, `redes-soporte-it` (CV listo para oportunidades locales/híbridas de redes y sistemas sin sumar cursos al Roadmap) y `analista-funcional-bi` (más `general` como repositorio maestro). No reintroducir perfiles descartados (`frontend` puro, `qa-testing`, `disruptive-pasante-dev-jr`) ni volver a dividir `desarrollo` en `backend`/`fullstack`/`java-spring`.
2. **Honestidad técnica para entrevistas:** Solo listar como `finalizado` o desplegado en producción aquello que Mauro ya haya completado/desplegado o pueda defender técnicamente según el avance en `/home/mauro/Proyectos/Roadmap/data.json`.
3. **Identidad académica obligatoria en titulares:** Todo perfil en `generador/datos/perfil.mjs` y `generador/perfiles/*.mjs` debe iniciar `role` (bajo *Sobre Mí* en Moderno) y `harvard.headline` con `Estudiante avanzado de Ingeniería en Sistemas de Información` (`es`) y `Advanced Information Systems Engineering Student` (`en`).
4. **Verificación obligatoria al editar CV Studio:** Ejecutar `npm run cv:test` para validar que todos los perfiles en `es`/`en` y formatos `modern`/`harvard` paginen sin desbordes A4.
