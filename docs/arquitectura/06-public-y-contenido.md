# `public` y `docs`: recursos y contenido editorial

**Última revisión:** 2026-12-07.

## Recursos públicos

`public/` se sirve desde la raíz del sitio. La carpeta `docs/` de la raíz contiene Markdown editorial y técnico; la web no lo carga automáticamente.

| Recurso | Uso |
| --- | --- |
| [`public/docs/`](../../public/docs/) | Ocho PDF. El selector enlaza los CV WordPress y Full Stack de 2026; Frontend y Backend no tienen archivo ni enlace |
| [`public/images/portfolio/case-studies/`](../../public/images/portfolio/case-studies/) | Portadas WebP existentes de los seis casos anteriores |
| [`public/images/portfolio/projects/`](../../public/images/portfolio/projects/) | Imágenes de tarjetas heredadas, incluida Solgas |
| [`public/images/portfolio/projects-page/`](../../public/images/portfolio/projects-page/) | Capturas completas usadas por `pageImage` |
| [`joan-cochachi-og.png`](../../public/images/portfolio/joan-cochachi-og.png) | Imagen social estática de 1200 × 630 px con la paleta del sitio |
| [`public/images/portfolio/`](../../public/images/portfolio/) | Fondo Hero y laptop de About, conservados |

[`logotipo-fulltime-force-con-orbita-azul.webp`](../../public/images/portfolio/projects/logotipo-fulltime-force-con-orbita-azul.webp) se usa como imagen de las cinco entradas genéricas de Fulltimeforce en tarjetas, modal y páginas internas. El proyecto bancario no tiene imagen en `public/`: tarjeta, modal y detalle renderizan un icono genérico de `react-icons`. Las capturas originales de los casos anonimizados se conservan en `public/` por ahora y siguen accesibles por URL directa; no se usan en las páginas. Las imágenes de los demás casos siguen priorizando `pageImage`; sus dimensiones declaradas deben coincidir con los recursos. La laptop de About sigue oculta con `hidden`.

## Contenido editorial

[`docs/case-studies/`](../case-studies/) contiene los seis casos WordPress previos y los nuevos documentos de [Solgas](../case-studies/solgas.md) y [sistema bancario](../case-studies/sistema-interno-compensaciones-sector-bancario.md). `portfolio.data.ts` es la copia consumida por la web. Los apartados sobre H&H Classics y Offitravel incorporan información nueva aportada por el propietario; My Chef Steph mantiene la distinción entre gift cards implementadas y automatizaciones de Mailchimp propuestas.

Los documentos editoriales de `docs/case-studies/` no se importan en la web y no se modificaron en esta entrega; conservan contenido histórico que no coincide en todos sus detalles con las cinco fichas genéricas de `portfolio.data.ts`. Las páginas públicas consumen únicamente los datos TypeScript. Las limitaciones de validación siguen explícitas en las fichas publicadas.

## Mantenimiento

1. Antes de habilitar un CV, comprobar que el PDF existe en `public/docs/` y añadir su ruta fija a `dataCurriculums`; el selector no construye nombres por año.
2. Al modificar un caso, revisar su Markdown y el registro en `portfolio.data.ts`. Registrar diferencias deliberadas, especialmente cuando una ficha publicada se anonimiza mientras el documento editorial se conserva.
3. Una captura completa nueva requiere archivo público, `pageImage` con ruta y dimensiones reales, y un slug único. `viewMode: "detail"` permite un caso sin captura.

No se verificó la disponibilidad permanente de URLs de terceros ni se publicaron archivos confidenciales del caso bancario.
