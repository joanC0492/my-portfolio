# `home/_components`: secciones e interacción

**Última revisión:** 2026-12-01. **Carpeta:** `src/app/(pages)/home/_components/`.

## Secciones

La [home](../../src/app/(pages)/page.tsx) monta Hero (`hero`), About (`about`), Experience (`resume`), Projects (`portfolio`) y Contact (`contact`). Hero conserva nombre, fondo, redes y añade «Ver proyectos» hacia `#portfolio`. [`CurriculumSelector`](../../src/app/(pages)/home/_components/ui/CurriculumSelector/CurriculumSelector.tsx) muestra cuatro perfiles: dos PDF descargables y dos opciones pendientes sin enlaces. Su botón admite Tab, flechas, Inicio/Fin, Escape y clic exterior. El selector se cierra al salir con Tab y devuelve el foco al botón después de activar una descarga.

About usa `dataSkills.group` para separar stack principal, herramientas y experiencia puntual o en formación; [`Skills`](../../src/app/(pages)/home/_components/ui/Skills/Skills.tsx) mantiene las etiquetas sin porcentajes. La imagen de laptop permanece declarada y oculta. Experience usa [`TimelineResume`](../../src/app/(pages)/home/_components/ui/TimelineResume/TimelineResume.tsx), que renderiza los siete registros y coloca primero la experiencia freelance vigente. Contact no contiene formulario ni teléfono visible; reutiliza [`RrssList`](../../src/app/(pages)/home/_components/ui/RrssList/RrssList.tsx) con nombres accesibles para correo, LinkedIn y GitHub.

## Portafolio

[`HomeProjects`](../../src/app/(pages)/home/_components/sections/HomeProjects.tsx) deriva los filtros de categorías presentes mediante `getAvailableCategories`. «Todos» muestra siete destacados en el orden Solgas, sistema bancario, H&H Classics, Offitravel, My Chef Steph, Entel Empresas y Movistar; los otros once siguen visibles. `Automatización` no aparece hasta que un registro publicado la incluya. Un registro puede responder a varios filtros sin duplicarse.

[`ProjectItem`](../../src/app/(pages)/home/_components/ui/Project/ProjectItem.tsx) muestra siempre imagen o icono genérico, nombre, resumen disponible, categorías, tecnologías y acciones. El contenido no depende del hover. `getProjectUrl` mantiene destinos externos y de captura, y añade el modo `detail` para un caso sin captura. Los casos externos con `pageLink` ofrecen además «Ver caso técnico».

[`ProjectCarrousel`](../../src/app/(pages)/home/_components/ui/Project/ProjectCarrousel.tsx) reutiliza el registro seleccionado por ID. Muestra participación y funcionalidades si existen, limita la navegación circular a los IDs del filtro activo y admite botones, flechas izquierda/derecha, Escape, clic exterior y ciclo de Tab. Recupera el foco dentro del diálogo si el cambio de proyecto desmonta el enlace enfocado y lo restaura al disparador al cerrar. Las descripciones heredadas usan HTML local controlado; los nuevos campos se renderizan como texto.

## Escenarios y límites

1. Elegir «Backend» reduce ambas rejillas a proyectos con esa categoría; el modal recorre solo esos proyectos.
2. Abrir el caso bancario no revela capturas internas ni enlace del cliente.
3. Si se añade un proyecto documentado con `Automatización`, el filtro aparece sin editar la lista de botones.

Los botones sociales y de proyecto tienen nombres accesibles. La verificación visual, de contraste y de teclado debe repetirse al cambiar estilos o contenido. Véanse [datos](03-home-datos-y-dominio.md) y [estado](05-store.md).
