# `src/store`: estado de interfaz y tema

**Última revisión:** 2026-12-01.

## Implementación activa

[`UIContext.tsx`](../../src/store/context/ui/UIContext.tsx) y [`UIReducer.ts`](../../src/store/context/ui/UIReducer.ts) gestionan el menú, el modal y el proyecto seleccionado. El estado inicial es `sideMenuOpen: false`, `modalCarrouselOpen: false`, `projectIndexActive: 0`, `projectVisibleIds: []`.

| Método | Efecto |
| --- | --- |
| `openSideMenu` / `closeSideMenu` | Alternan menú y bloqueo de scroll del body |
| `openModalCarrousel` / `closeModalCarrousel` | Alternan modal y bloqueo de scroll |
| `changeProjectIndexActive(id)` | Guarda el **ID** del proyecto, nunca su índice |
| `changeProjectVisibleIds(ids)` | Guarda el orden de IDs que el modal recorre para el filtro activo |

La tarjeta fija primero IDs visibles e ID seleccionado, luego abre el modal. Al cerrarlo, el estado permanece en memoria. Si no hay IDs visibles, el carrusel usa el orden completo de `dataProjects` como recuperación. No se persiste este estado en servidor o almacenamiento local.

[`ThemeProvider.tsx`](../../src/store/context/ThemeProvider.tsx) envuelve la app con `next-themes`, atributo `class`, tema inicial oscuro y detección de sistema. Tailwind usa `darkMode: "class"`; el botón existente alterna claro y oscuro. Durante el renderizado inicial, `ButtonToggleTheme` anuncia «Cambiar tema» tanto en servidor como en cliente; tras montarse, anuncia «Activar tema claro» u «Activar tema oscuro» según el tema resuelto.

Los archivos de `redux/`, `GlobalProvider.tsx` y `GlobalReducer.tsx` siguen siendo esqueletos sin integración funcional. No se introdujo Redux para filtros o CV.

## Escenario

Con el filtro Frontend activo, abrir un proyecto envía los IDs visibles al Context. Las flechas del modal avanzan circularmente dentro de ese conjunto y `projectIndexActive` cambia al ID del proyecto mostrado.
