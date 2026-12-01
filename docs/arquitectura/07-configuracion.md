# Configuración, estilos y ejecución

**Última revisión:** 2026-12-01.

## Dependencias y comandos

[`package.json`](../../package.json) conserva Next.js 14.1.0, React 18, TypeScript 5, Tailwind 3.3, Sass, `next-themes`, `react-icons`, `clsx` y `tailwind-merge`. No se añadieron ni actualizaron dependencias. Scripts: `npm run dev`, `npm run build`, `npm run start` y `npm run lint`. La comprobación de tipos usa `npx --no-install tsc --noEmit`; las pruebas existentes usan `node --test tests/project-view.test.cjs`. No hay script `npm test`.

`SITE_URL` debe ser un origen absoluto HTTP/HTTPS para producción. [`site-url.ts`](../../src/shared/config/site-url.ts) falla en producción si falta; en desarrollo advierte y usa `http://localhost:3000`. Para verificar metadata de producción:

```powershell
$env:SITE_URL = 'https://joancochachi.dev'
npm run build
```

El archivo `.env` local se conserva físicamente, pero se excluye con `/.env` en [`.gitignore`](../../.gitignore) y se retira del seguimiento de Git sin borrarlo. Contiene una asignación `SITE_URL`; no se necesita exponer su valor en componentes cliente. [`.env.local.example`](../../.env.local.example) permanece como muestra. No colocar credenciales en `public/`, en datos de proyectos o en variables `NEXT_PUBLIC_`.

## Estilos y configuración

[`tailwind.config.ts`](../../tailwind.config.ts) mantiene colores `jc-*`, modo oscuro por clase y familias Raleway/Open Sans. [`layout.tsx`](../../src/app/layout.tsx) carga esas fuentes con `next/font/google`; la compilación puede necesitar red para obtenerlas. [`globals.scss`](../../src/app/globals.scss) carga Tailwind, conserva utilidades existentes, añade margen de scroll para secciones y reduce animaciones/transiciones cuando el usuario lo solicita. La regla global que suprimía el contorno de foco de inputs se retiró.

[`next.config.mjs`](../../next.config.mjs) no se alteró: su configuración de SVG afecta imágenes, no establece una CSP global. [`tsconfig.json`](../../tsconfig.json) conserva `strict`, `noEmit` y alias `@/* → src/*`. [`.eslintrc.json`](../../.eslintrc.json) extiende `next/core-web-vitals`. No hay Dockerfile ni pipeline CI propio versionado.

## Escenarios

1. `npm run build` con `SITE_URL` válido genera canonical, robots y sitemap desde ese origen.
2. Sin `SITE_URL` en producción, la compilación falla por la validación existente.
3. Un PDF sin `href` en `dataCurriculums` se presenta como pendiente y no produce enlace roto.

Véase [mantenimiento](08-mantenimiento.md) para los resultados de comprobaciones de esta entrega; compilar no equivale a una prueba visual.
