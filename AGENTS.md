# Instrucciones para trabajar con el contenido

## Modelo de contenido

- `src/content/projects/<slug>.md` es la fuente editorial (`summary`, `technologyGroups` y cuerpo).
- `src/data/portfolio.ts` guarda solo metadata de presentación y navegación (`slug`, categoría, estado, fecha, enlaces, imágenes, destacado). Al revisar o migrar un proyecto, mueve su texto al Markdown y elimina sus campos heredados de `portfolio.ts`.
- Validación de no duplicación: `node scripts/check-content-source.mjs` (pruebas: `node --test scripts/check-content-source.test.mjs`).

## Marketing y marca personal

Antes de trabajar en copy, textos del portfolio, SEO, meta tags, imagen OG,
redes sociales o contenido de marca personal, lee la skill `marketing`, aunque
el pedido no mencione «marketing». Este sitio no es un producto con usuarios que
pagan: usa solo las guías de copy (`copywriting`, `copy-editing`), SEO
(`seo-audit`, `schema`), contenido (`content-strategy`), `social` y, para el
posicionamiento personal, `product-marketing`. Ignora las de precios,
cobro, retención, fichas de tienda y similares.

## Currículum

El CV se genera con LaTeX: `cv/cv.cls` define la plantilla (estilo Harvard, IBM Plex Serif, una página A4) y cada variante es un `.tex` propio con su contenido. `cv/es.tex` y `cv/en.tex` son las versiones fijas; `bun run cv` las compila a `public/cv-vicente-rivera.pdf` y `public/cv-vicente-rivera-en.pdf`, que enlaza el sitio. Los PDF se versionan; no los edites a mano. Una variante por postulación es un `cv/variante-<empresa>.tex` nuevo con `\documentclass[spanish|english]{cv}`; nunca reescribas las bases ni otra variante para adaptarla. Git ignora esos archivos porque el repositorio es público, así que no los versiones ni los copies a `public/`. Se compilan con `latexmk -pdf -outdir=.build <archivo>` dentro de `cv/`, y el PDF para postular se copia a `cv/postulaciones/<empresa>/vicente-rivera-cv.pdf`, también ignorado por git.
