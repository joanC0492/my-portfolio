# `home/_data` y `home/_domain`: contenido y contratos

**Última revisión:** 2026-12-07.

## Fuentes

[`portfolio.data.ts`](../../src/app/(pages)/home/_data/portfolio.data.ts) exporta tres redes, ocho tarjetas de habilidades, siete experiencias, 18 proyectos y cuatro opciones de CV. Es la fuente consumida por la web. [`portfolio.interface.ts`](../../src/app/(pages)/home/_domain/portfolio.interface.ts) tipa estos datos. Los Markdown en [`docs/case-studies/`](../case-studies/) son editoriales y no se importan en tiempo de ejecución.

## Contratos y reglas

`IDataProjects` conserva `id`, `company`, `stack`, `link`, `description` y `viewMode`; `img` es opcional para el caso privado. `categories: ProjectCategory[]` es obligatorio y admite `Full Stack`, `Frontend`, `Backend`, `WordPress`, `E-commerce` y `Automatización`. `featured`, `private`, `features`, `integrations`, `architecture`, `role`, `context`, `problem`, `solution`, `result` y datos de imagen son opcionales. `projectIndexActive` guarda el **ID**, no una posición. Mantener IDs y `pageLink` únicos: hay 18 IDs y 16 slugs.

[`project-view.ts`](../../src/app/(pages)/home/_domain/project-view.ts) contiene:

- `getAvailableCategories`: devuelve en orden fijo únicamente categorías presentes; por ello oculta `Automatización` actualmente.
- `filterProjects`: selecciona por pertenencia a una categoría o devuelve todos.
- `getProjectUrl`: en `external` acepta `publicUrl || link` solo si es HTTP/HTTPS; en `image` exige slug y `pageImage` local con dimensiones positivas; en `detail` exige slug y no requiere imagen. Una configuración incompleta devuelve `null`.

`stack` sigue separado por `|` para proyectos anteriores; `technologies` es la lista técnica cuando existe. `description` y `experienceList` heredados incluyen HTML local; no deben alimentarse con datos externos sin revisar el renderizado. Los casos largos usan campos de texto; los apartados sin evidencia se omiten.

## Contenido y límites

Solgas (ID 1) conserva su imagen y slug, tiene URL pública corregida y figura como destacado. El sistema bancario (ID 17) es un caso privado con `viewMode: "detail"`, sin `img` ni enlace externo. Cinco entradas atribuidas a Fulltimeforce usan `viewMode: "detail"`, títulos y slugs genéricos, `link` vacío y ningún campo de imagen o URL pública. Sus descripciones no identifican los sitios de los clientes; la entrada sobre vacantes conserva explícitamente que se documentó una propuesta y no una implementación final. Los demás proyectos permanecen en el catálogo; las categorías de Exsa e Infopesa se basan en el stack documentado y no añaden funciones no registradas.

`dataCurriculums` enlaza los PDF existentes de WordPress y Full Stack con nombres estables de 2026. Frontend y Backend no tienen `href`; añadir un PDF verificado y su ruta habilita su descarga. No se calcula el nombre por año en ejecución.

## Escenarios

1. Añadir un proyecto publicado con `categories: ["Automatización"]` hace visible ese filtro sin modificar UI.
2. Editar un Markdown editorial no cambia la web hasta sincronizar `portfolio.data.ts`; documentar cualquier diferencia intencional.
3. Cambiar el orden del array afecta a consumidores que lo recorren; la rejilla destacada aplica además un orden explícito en `HomeProjects`.
