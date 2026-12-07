# Visión general del proyecto

**Última revisión:** 2026-12-07.

## Propósito y estructura

El portafolio presenta a Joan Cochachi como Full Stack & WordPress Developer. La aplicación usa Next.js 14.1.0 con App Router, React 18 y TypeScript; no contiene una API propia, CMS, base de datos ni autenticación. Los proyectos profesionales describen sistemas externos, no integraciones ejecutadas por este sitio.

| Área | Responsabilidad |
| --- | --- |
| [`src/app/`](../../src/app/) | Layout, metadata, rutas, robots, sitemap y estilos globales |
| [`src/app/(pages)/home/`](../../src/app/(pages)/home/) | Secciones, tarjetas, CV, datos y contratos del portafolio |
| [`src/shared/`](../../src/shared/) | Plantilla, navegación, controles, hook de scroll y URL del sitio |
| [`src/store/`](../../src/store/) | Context de interfaz y `next-themes`; Redux sigue sin integración funcional |
| [`public/`](../../public/) | Imágenes, imagen social y PDF accesibles por URL |
| [`docs/case-studies/`](../case-studies/) | Contenido editorial; no se carga automáticamente en la web |

`(pages)` no forma parte de la URL y `home` no tiene página propia. [`page.tsx`](../../src/app/(pages)/page.tsx) compone Hero, About, Experience, Projects y Contact. La home y los detalles `/portafolio/[slug]` usan `TemplateMain` para mostrar Header, navegación lateral y Footer; en un detalle, la navegación lateral regresa a las anclas de la home. [`portfolio.data.ts`](../../src/app/(pages)/home/_data/portfolio.data.ts) alimenta esas secciones, el modal, los detalles y el sitemap. El estado del modal conserva el **ID** del proyecto, nunca su índice en el array.

## Comportamiento comprobable

- Hay **18 proyectos**: siete destacados y once en «Otros proyectos»; 16 tienen `pageLink`. Cinco entradas de experiencia de Fulltimeforce usan títulos genéricos, sin nombres de clientes, enlaces externos ni imágenes asociadas.
- El sistema bancario es el único proyecto privado y se muestra con un icono genérico, sin captura ni enlace del cliente.
- Hay siete experiencias; la línea de tiempo muestra todas y coloca FREELANCE, vigente, primero.
- El selector de CV ofrece los PDF de WordPress y Full Stack disponibles. Frontend y Backend aparecen como pendientes sin enlaces.
- Los filtros se derivan de categorías presentes. `Automatización` pertenece al contrato, pero no aparece hasta que haya un proyecto publicado con esa categoría.
- El detalle técnico muestra solo secciones con información disponible. Las cinco entradas genéricas de Fulltimeforce usan el logotipo de la empresa como imagen de presentación; los demás proyectos conservan sus recursos configurados. Los casos editoriales y los datos TypeScript requieren sincronización manual.

## Límites

Las URLs externas pueden cambiar después de la revisión. La entrada sobre gestión de vacantes describe una propuesta, no una implementación validada. Los archivos de imagen originales de las cinco entradas anonimizadas siguen en `public/`, aunque ya no se referencian desde el portafolio y continúan accesibles por sus rutas directas. No se publican métricas ni recursos internos del proyecto bancario. La aplicación mantiene datos locales; añadir JCC Real Estate exige documentarlo antes en el catálogo.
