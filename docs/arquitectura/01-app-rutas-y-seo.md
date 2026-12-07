# `src/app`: rutas, layout y SEO

**Última revisión:** 2026-12-07.

## Rutas

| Archivo | Comportamiento |
| --- | --- |
| [`(pages)/page.tsx`](../../src/app/(pages)/page.tsx) | Compone las cinco secciones de `/` con IDs usados por la navegación |
| [`(pages)/portafolio/[slug]/page.tsx`](../../src/app/(pages)/portafolio/[slug]/page.tsx) | Genera 16 rutas desde `pageLink`, metadata específica y detalle técnico o captura |
| [`robots.ts`](../../src/app/robots.ts) | Permite indexar y apunta al sitemap según `SITE_URL` |
| [`sitemap.ts`](../../src/app/sitemap.ts) | Incluye `/` y cada `pageLink`, incluido el caso bancario con nombre público genérico |

La ruta de proyecto devuelve 404 para un slug inexistente. Cada detalle válido monta `TemplateMain`, con Header fijo, navegación lateral y Footer; el contenido deja espacio superior para el Header. Conserva `pageImage` cuando es válida y, en caso contrario, usa `heroImage || coverImage || img`; si no hay imagen, presenta un icono genérico. Muestra contexto, problema, participación, funcionalidades, solución, arquitectura, integraciones y resultado solo cuando los campos correspondientes existen. El texto de los casos se formatea localmente para párrafos, listas, negritas y código; no se agrega una biblioteca Markdown. Las descripciones HTML heredadas siguen siendo contenido local controlado.

## Metadata e indexabilidad

[`layout.tsx`](../../src/app/layout.tsx) define título `Joan Cochachi | Full Stack & WordPress Developer`, descripción, autor, canonical `/`, Open Graph `website` y Twitter Card. `metadataBase` proviene de `SITE_URL`; en producción debe ser `https://joancochachi.dev` para resolver el canonical solicitado. La imagen social es [`joan-cochachi-og.png`](../../public/images/portfolio/joan-cochachi-og.png), 1200 × 630. [`favicon.ico`](../../src/app/favicon.ico) permanece en uso.

Cada detalle tiene título, descripción sin etiquetas HTML y canonical propios. Cinco entradas atribuidas a Fulltimeforce usan slugs y títulos genéricos; no incluyen nombres de clientes, enlaces externos, imágenes ni imagen Open Graph. Los slugs anteriores de esas entradas dejaron de generarse, por lo que las rutas antiguas responden como inexistentes y se marcan como no indexables. El caso privado mantiene su nombre genérico y no publica URL, captura ni nombre del cliente. `robots.ts` y `sitemap.ts` usan el mecanismo nativo de Next.js; no hay archivos estáticos duplicados.

## Escenarios

1. `/portafolio/solgas` conserva la captura pública y muestra participación, funcionalidades y tecnologías bajo el Header y antes del Footer. El enlace público lleva a `https://www.solgas.com.pe/verifica-tu-balon`.
2. `/portafolio/sistema-interno-compensaciones-sector-bancario` muestra el icono genérico y el aviso de confidencialidad, sin imagen o enlace privado.
3. `/portafolio/seguimiento-conversiones-formularios` muestra el caso genérico de Fulltimeforce, sin enlace externo ni imagen.
4. Desde un detalle, elegir «Contacto» en la navegación lateral lleva a `/#contact` y cierra el menú móvil. Un slug inexistente ejecuta `notFound()`. Un proyecto sin `pageLink` no genera ruta ni entrada de sitemap.

La disponibilidad real de sitios externos y la indexación por buscadores requieren comprobación fuera de este repositorio. Consultar [configuración](07-configuracion.md) para `SITE_URL` y [datos](03-home-datos-y-dominio.md) para slugs.
