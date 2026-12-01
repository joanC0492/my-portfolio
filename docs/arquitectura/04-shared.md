# `src/shared`: plantilla, UI y utilidades

**Última revisión:** 2026-12-01.

## Organización

[`TemplateMain`](../../src/shared/components/template/TemplateMain.tsx) coloca Header, SideBar, secciones y Footer dentro de `<main>`; fuera monta la capa del menú y el modal de proyectos cuando sus estados están activos. La plantilla importa el carrusel del módulo `home`, una dependencia específica del portafolio.

[`Header`](../../src/shared/components/ui/Header/Header.tsx) conserva tema y botón de menú. El logo usa `Link` con `href="/"` para volver al inicio desde cualquier ruta. La imagen WebP blanca aplica `dark:brightness-0` para mostrarse negra en modo oscuro. [`SideBar`](../../src/shared/components/ui/SideBar/SideBar.tsx) navega a `hero`, `about`, `resume`, `portfolio` y `contact`; marca la sección activa con `aria-current="location"`, cierra con Escape o clic en la capa y usa botones accesibles. En móvil, el menú cerrado usa `visibility: hidden` para excluir sus botones de Tab; en escritorio permanece visible. [`ModalLayer`](../../src/shared/components/ui/Modal/ModalLayer.tsx) es el fondo interactivo del menú. [`ButtonPrimary`](../../src/shared/components/ui/Buttons/ButtonPrimary/ButtonPrimary.tsx) permanece disponible para enlaces de estilo principal, aunque el selector de CV usa un botón propio.

[`useScrollSpy`](../../src/shared/hooks/useScrollSpy.tsx) determina la sección activa según la línea de 120 px y desplaza a un ID menos 49 px por el header. Respeta `prefers-reduced-motion`: usa desplazamiento inmediato cuando se solicita reducir movimiento. Sus listeners se desmontan con el hook. Un ID ausente no causa navegación.

[`cn`](../../src/shared/helpers/cn.ts) combina `clsx` y `tailwind-merge`. [`site-url.ts`](../../src/shared/config/site-url.ts) valida `SITE_URL` para metadata, robots y sitemap. El tema usa [`ThemeProvider`](../../src/store/context/ThemeProvider.tsx), documentado en [estado](05-store.md).

## Escenarios y límites

1. Un botón lateral desplaza a su sección, actualiza el indicador activo y cierra el menú móvil.
2. Escape o clic fuera cierra el menú móvil. El modal de proyectos gestiona su propio fondo y foco.
3. Una preferencia de movimiento reducido evita scroll suave y acorta transiciones en [`globals.scss`](../../src/app/globals.scss).

La ruta de detalle `/portafolio/[slug]` usa su propio enlace de regreso y no monta `TemplateMain`. Los destinos de la sidebar deben seguir coincidiendo con los IDs de la home.
