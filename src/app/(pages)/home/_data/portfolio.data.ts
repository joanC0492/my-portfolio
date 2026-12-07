import {
  IDataProjects,
  IDataRrss,
  IDataSkills,
  IResume,
  ICurriculum,
} from "../_domain";
import { FaLinkedinIn, FaGithub } from "react-icons/fa";
import {
  MdDeveloperMode,
  MdDns,
  MdEmail,
  MdLaptopMac,
  MdSettings,
} from "react-icons/md";

export const dataCurriculums: ICurriculum[] = [
  {
    id: "wordpress",
    label: "WordPress / PHP Developer",
    href: "/docs/cv-wordpress-joan-omar-cochachi-chiuyari-2026.pdf",
  },
  {
    id: "fullstack",
    label: "Full Stack Developer",
    href: "/docs/cv-fullstack-joan-omar-cochachi-chiuyari-2026.pdf",
  },
  // { id: "frontend", label: "Frontend Developer" },
  // { id: "backend", label: "Backend Developer" },
];

export const dataRrss: IDataRrss[] = [
  {
    id: 0,
    Icon: MdEmail,
    url: "mailto:joan0492@gmail.com",
  },
  {
    id: 1,
    Icon: FaLinkedinIn,
    url: "https://www.linkedin.com/in/joancochachi04/",
  },
  {
    id: 2,
    Icon: FaGithub,
    url: "https://github.com/joanC0492",
  },
];

export const dataSkills: IDataSkills[] = [
  {
    id: 0,
    Icon: MdDns,
    title: "Backend",
    group: "principal",
    skills: [
      "PHP",
      "Laravel",
      "APIs REST",
      "JSON",
      "Programación orientada a objetos",
    ].map((title, id) => ({ id, title })),
  },
  {
    id: 1,
    Icon: MdDeveloperMode,
    title: "Frontend",
    group: "principal",
    skills: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "jQuery",
      "React",
      "Next.js",
      "Tailwind CSS",
      "Bootstrap",
      "AJAX",
    ].map((title, id) => ({ id, title })),
  },
  {
    id: 2,
    Icon: MdDns,
    title: "Bases de datos",
    group: "principal",
    skills: ["MySQL", "SQL Server", "PostgreSQL"].map((title, id) => ({
      id,
      title,
    })),
  },
  {
    id: 3,
    Icon: MdLaptopMac,
    title: "CMS y E-commerce",
    group: "principal",
    skills: [
      "WordPress",
      "WooCommerce",
      "Elementor",
      "ACF",
      "Shopify",
      "Shopify Liquid",
      "Themes y Child Themes",
      "Desarrollo de plugins",
      "Hooks y Shortcodes",
      "Gravity Forms",
      "Contact Form 7",
      "WP Rentals",
    ].map((title, id) => ({ id, title })),
  },
  {
    id: 4,
    Icon: MdSettings,
    title: "Herramientas de desarrollo e infraestructura",
    group: "herramientas",
    skills: [
      "Git",
      "GitHub",
      "Composer",
      "Postman",
      "Docker",
      "SSH",
      "cPanel",
      "Figma",
      "Pug",
      "Gulp",
      "Webpack",
    ].map((title, id) => ({ id, title })),
  },
  {
    id: 5,
    Icon: MdSettings,
    title: "Integraciones y analítica digital",
    group: "herramientas",
    skills: [
      "Stripe",
      "Culqi",
      "Mercado Pago",
      "Mailchimp",
      "HubSpot CMS",
      "Google Analytics 4",
      "Google Tag Manager",
      "Google Ads",
      "Looker Studio",
      "Hotjar",
      "Google Optimize",
    ].map((title, id) => ({ id, title })),
  },
  {
    id: 6,
    Icon: MdLaptopMac,
    title: "Otras tecnologías documentadas",
    group: "herramientas",
    skills: [
      "Vue.js",
      "GraphQL",
      "LearnPress",
      "GamiPress",
      "DIVI",
      "Meta Pixel",
    ].map((title, id) => ({ id, title })),
  },
  {
    id: 7,
    Icon: MdDeveloperMode,
    title: "Experiencia puntual y conocimientos en formación",
    group: "formacion",
    skills: [
      "ASP.NET Web Forms",
      ".NET Framework 4.6",
      "Angular",
      "HubSpot CRM",
      "n8n",
    ].map((title, id) => ({ id, title })),
  },
];

export const dataResumes: IResume[] = [
  {
    id: 0,
    position: "WordPress Developer",
    company: "FULLTIMEFORCE",
    period: "(Septiembre 2025 - Julio 2026)",
    experienceList: [
      `Desarrollo y mantenimiento remoto de sitios WordPress y WooCommerce para clientes internacionales.`,
      `Creación y modificación de funcionalidades mediante PHP, JavaScript, hooks, shortcodes, consultas personalizadas y AJAX.`,
      `Personalización de themes, child themes y plugins, trabajando con Elementor, ACF, Gravity Forms y Contact Form 7.`,
      `Integraciones con APIs, Mailchimp, Stripe, Google Ads, Google Tag Manager y herramientas de analítica.`,
      `Diagnóstico y solución de errores, optimización de rendimiento, migraciones y trabajo en entornos locales, staging y producción.`,
      `Uso de Git, GitHub, SSH, cPanel y MySQL para despliegues, mantenimiento y resolución de incidencias.`,
      `<span class="font-bold">Tecnologías: WordPress, WooCommerce, PHP, JavaScript, HTML, CSS, MySQL, Elementor, ACF, Gravity Forms, Contact Form 7, Git, GitHub, SSH y cPanel</span>`,
    ],
  },
  {
    id: 1,
    position: "Full Stack Developer",
    company: "FREELANCE",
    period: "(Mayo 2022 - Actualmente)",
    experienceList: [
      `Desarrollo de aplicaciones web con PHP, Laravel, JavaScript, React y Next.js.`,
      `Desarrollo y consumo de APIs REST e integración de servicios externos.`,
      `Consultas y procesamiento de información con MySQL y SQL Server.`,
      `Implementación de interfaces administrativas, reportes y exportación de información a Excel.`,
      `Desarrollo de sitios WordPress personalizados con Elementor, WooCommerce y WP Rentals, incluidos mapas interactivos.`,
      `Integración de pasarelas de pago como Mercado Pago y Culqi.`,
      `Creación de landing pages en HubSpot CMS.`,
      `Personalización de temas Shopify mediante Liquid, campos dinámicos y ajustes visuales.`,
      `Elaboración de mailings responsivos compatibles con Outlook Desktop.`,
      `Mantenimiento, optimización y resolución de incidencias en aplicaciones web.`,
      `<span class="font-bold">Tecnologías: PHP, Laravel, JavaScript, React, Next.js, MySQL, SQL Server, WordPress, WooCommerce, Shopify, HubSpot CMS y Git</span>`,
    ],
  },
  {
    id: 2,
    position: "Desarrollador WordPress",
    company: "AMAZON ARGUZ S.A.C.",
    period: "(Julio 2024 - Marzo 2025)",
    experienceList: [
      `Desarrollo de sitios WordPress personalizados con temas hijos, Elementor y DIVI, optimizados para móviles.`,
      `Integración de pagos con Culqi y Mercado Pago, y personalización de tiendas con WooCommerce.`,
      `Programación de funciones a medida con PHP, shortcodes y hooks nativos.`,
      `Optimización de velocidad y SEO técnico (caché, lazy load, estructura de encabezados).`,
      `Implementación de sistemas educativos y de gamificación con LearnPress y GamiPress.`,
      `<span class="font-bold">Tecnologías: WordPress, WooCommerce, PHP, MySQL, LearnPress, GamiPress, Elementor, DIVI</span>`,
    ],
  },
  {
    id: 3,
    position: "CRO UX Analyst & Fullstack Developer",
    company: "HAVAS+ SAC",
    period: "(08/2021 - 04/2022)",
    experienceList: [
      `Desarrollo de funcionalidades en la web pública y catálogo de Movistar.`,
      `Creación de experimentos A/B y personalización de landings usando Google Optimize y GTM.`,
      `Configuración avanzada de etiquetas en GTM, con análisis de comportamiento vía Hotjar.`,
      `<span class="font-bold">Tecnologías utilizadas: Javascript, CSS3, Html5, VueJs, Gulp, GIT, Google Optimize, GTM, Hotjar</span>`,
    ],
  },
  {
    id: 4,
    position: "Frontend Developer",
    company: "SRBURNS PERÚ",
    period: "(01/2021 - 07/2021)",
    experienceList: [
      `Desarrollo de landing pages para Entel Empresas con foco en conversión.`,
      `Implementación de funcionalidades frontend y backend para la web de Entel.`,
      `Mantenimiento técnico y mejora de componentes reutilizables.`,
      `<span class="font-bold">Tecnologías: JavaScript, HTML5, CSS3, PHP, WordPress, MySQL, Pug, Gulp, Webpack, Git, jQuery</span>`,
    ],
  },
  {
    id: 5,
    position: "Web Developer",
    company: "IDEAS LATAM SAC",
    period: "(09/2020 - 01/2021)",
    experienceList: [
      `Creación de sistemas web con WordPress.`,
      `Implementación de Google Tag Manager y Google Analytics para seguimiento en landing pages.`,
      `<span class="font-bold">Tecnologías utilizadas: Javascript, CSS3, Booststrap, Html5, Jquery, PHP y Wordpress</span>`,
    ],
  },
  {
    id: 6,
    position: "Frontend Developer",
    company: "MEDIA IMPACT",
    period: "(2018 - 2020)",
    experienceList: [
      `Maquetación de sitios web responsive.`,
      `Mantenimiento y gestión básica de bases de datos.`,
      `Apoyo en desarrollo de componentes frontend personalizados.`,
      `<span class="font-bold">Tecnologías: JavaScript, PHP, Laravel, MySQL, jQuery, Vue.js, HTML5, CSS3, Git</span>`,
    ],
  },
];

export const dataProjects: IDataProjects[] = [
  {
    id: 11,
    viewMode: "detail",
    company: "Fulltimeforce",
    categories: ["WordPress", "Frontend"],
    stack: "WORDPRESS | JAVASCRIPT | GRAVITY FORMS | GOOGLE ADS",
    img: "/images/portfolio/projects/logotipo-fulltime-force-con-orbita-azul.webp",
    alt: "Logotipo de Fulltimeforce",
    link: "",
    pageLink: "seguimiento-conversiones-formularios",
    description:
      "Corregí el seguimiento de conversiones asociado a envíos exitosos de formularios en WordPress.",
    type: "case-study",
    featured: false,
    title: "Seguimiento de conversiones",
    summary:
      "Corregí el seguimiento de conversiones asociado a envíos exitosos de formularios en WordPress.",
    context:
      "Durante mi etapa en Fulltimeforce, colaboré en la mejora de la medición de conversiones de formularios en un sitio WordPress.",
    problem:
      "Los envíos de formularios realizados mediante AJAX no registraban de forma consistente las conversiones correspondientes.",
    role: "Diagnostiqué el flujo de envío e implementé el seguimiento para registrar conversiones únicamente después de una respuesta exitosa.",
    solution:
      "Implementé código JavaScript para asociar los envíos satisfactorios de formularios con sus respectivas conversiones de Google Ads. Validé el comportamiento en el navegador y en las solicitudes de red.",
    result:
      "El seguimiento quedó configurado para registrar las conversiones tras los envíos satisfactorios y fue comprobado técnicamente en el navegador.",
    technologies: [
      "WordPress",
      "PHP",
      "JavaScript",
      "Gravity Forms",
      "Google Ads",
      "Hello Elementor Child Theme",
    ],
  },
  {
    id: 12,
    viewMode: "detail",
    company: "Fulltimeforce",
    categories: ["WordPress", "Frontend", "Backend"],
    features: [
      "Carga progresiva de imágenes",
      "Mejoras de interacción en galerías",
      "Procesamiento de información",
    ],
    stack: "WORDPRESS | PHP | JAVASCRIPT | AJAX",
    img: "/images/portfolio/projects/logotipo-fulltime-force-con-orbita-azul.webp",
    alt: "Logotipo de Fulltimeforce",
    link: "",
    pageLink: "galerias-dinamicas-wordpress",
    description:
      "Colaboré en la mejora de galerías de WordPress mediante carga progresiva de imágenes y ajustes de interacción.",
    type: "case-study",
    featured: true,
    title: "Galerías dinámicas",
    summary:
      "Colaboré en la mejora de galerías de WordPress mediante carga progresiva de imágenes y ajustes de interacción.",
    context:
      "Durante mi etapa en Fulltimeforce, colaboré en la mejora de galerías multimedia de un sitio WordPress.",
    problem:
      "La carga inicial solicitaba un volumen elevado de imágenes y algunas interacciones de la galería no mantenían sincronizada la selección del usuario.",
    role: "Analicé la estructura de la galería y participé en la implementación de carga progresiva mediante AJAX. También ajusté la interacción entre la imagen seleccionada, las miniaturas y la vista ampliada.",
    solution:
      "Implementé una solicitud AJAX para cargar imágenes adicionales cuando se necesitan y realicé ajustes en el comportamiento de la galería para mantener sincronizada la imagen seleccionada con su vista ampliada.",
    result:
      "La galería quedó preparada para cargar imágenes progresivamente y se mejoró la relación entre la selección y la vista ampliada.",
    technologies: [
      "WordPress",
      "PHP",
      "JavaScript",
      "AJAX",
      "HTML",
      "CSS",
      "Git",
    ],
  },
  {
    id: 13,
    viewMode: "detail",
    company: "Fulltimeforce",
    categories: ["WordPress", "E-commerce"],
    features: [
      "Personalización de tarjetas de regalo",
      "Flujos de email marketing",
      "Mejoras en funcionalidades de comercio electrónico",
    ],
    stack: "WORDPRESS | WOOCOMMERCE | PHP | MAILCHIMP",
    img: "/images/portfolio/projects/logotipo-fulltime-force-con-orbita-azul.webp",
    alt: "Logotipo de Fulltimeforce",
    link: "",
    pageLink: "tarjetas-regalo-email-marketing",
    description:
      "Personalicé funcionalidades de tarjetas de regalo en WooCommerce y colaboré en la definición de flujos de comunicación por email.",
    type: "case-study",
    featured: true,
    title: "Tarjetas de regalo y email marketing",
    summary:
      "Personalicé funcionalidades de tarjetas de regalo en WooCommerce y colaboré en la definición de flujos de comunicación por email.",
    context:
      "Durante mi etapa en Fulltimeforce, colaboré en la evolución de funcionalidades de comercio electrónico y comunicación por email en WordPress.",
    problem:
      "El flujo de compra necesitaba admitir tarjetas de regalo con campos adicionales, mientras que los formularios requerían una organización clara de sus etiquetas y comunicaciones.",
    role: "Implementé lógica PHP para adaptar el flujo de tarjetas de regalo en WooCommerce y colaboré en la definición de flujos de formularios, compras y etiquetas en Mailchimp.",
    solution:
      "Personalicé la presentación y validación de los campos requeridos para las tarjetas de regalo. Para Mailchimp, propuse una estructura de etiquetas y automatizaciones; los escenarios que requerían confirmación quedaron identificados antes de su implementación.",
    result:
      "El flujo de tarjetas de regalo quedó adaptado a WooCommerce. También se documentó una propuesta de organización para las etiquetas y automatizaciones de email que aún requerían confirmación.",
    technologies: [
      "WordPress",
      "WooCommerce",
      "PHP",
      "JavaScript",
      "Gravity Forms",
      "Mailchimp",
      "WooCommerce Gift Cards",
      "HTML",
      "CSS",
      "Git",
    ],
  },
  {
    id: 14,
    viewMode: "detail",
    company: "Fulltimeforce",
    categories: ["WordPress"],
    stack: "WORDPRESS | PHP | AJAX | WP_QUERY",
    img: "/images/portfolio/projects/logotipo-fulltime-force-con-orbita-azul.webp",
    alt: "Logotipo de Fulltimeforce",
    link: "",
    pageLink: "gestion-vacantes-wordpress",
    description:
      "Analicé una propuesta para organizar la gestión de vacantes en WordPress, alineando consultas, filtros, paginación y peticiones AJAX.",
    type: "case-study",
    featured: false,
    title: "Gestión de vacantes",
    summary:
      "Analicé una propuesta para organizar la gestión de vacantes en WordPress, alineando consultas, filtros, paginación y peticiones AJAX.",
    context:
      "Durante mi etapa en Fulltimeforce, analicé una propuesta de mejora para la administración y presentación de vacantes en WordPress.",
    problem:
      "La carga inicial y las búsquedas dinámicas podían mostrar resultados inconsistentes y no mantenían los mismos criterios de filtrado y paginación.",
    role: "Analicé las consultas PHP, los filtros, la paginación y las peticiones AJAX. Definí una estrategia técnica para separar los listados según su estado.",
    solution:
      "La propuesta consistió en aplicar los mismos criterios de estado y paginación en la carga inicial, las búsquedas y las peticiones AJAX, y actualizar las consultas de las secciones que utilizaban lógica anterior.",
    result:
      "Se documentó una propuesta técnica. La implementación final y su validación en producción quedaron fuera del alcance de este trabajo.",
    technologies: [
      "WordPress",
      "PHP",
      "JavaScript",
      "AJAX",
      "WP_Query",
      "Custom Post Types",
      "taxonomías",
      "HTML",
      "CSS",
      "Git",
    ],
  },
  {
    id: 15,
    viewMode: "external",
    company: "Offitravel",
    categories: ["WordPress", "E-commerce", "Frontend", "Backend"],
    features: [
      "Personalización del checkout",
      "Lógica del flujo de compra",
      "Integración de pagos mediante Stripe",
      "Mejoras de comercio electrónico",
    ],
    stack: "WORDPRESS | WOOCOMMERCE | STRIPE | JAVASCRIPT",
    img: "/images/portfolio/case-studies/offitravel-cover-1200x675.webp",
    link: "https://www.offitravel.es/",
    pageLink: "offitravel-checkout-dos-pasos",
    description:
      "Participé en la adaptación del checkout clásico de WooCommerce a un flujo de dos pasos y en la preparación de eventos de seguimiento asociados a cada etapa de la compra.",
    type: "case-study",
    featured: true,
    title: "Checkout en dos pasos",
    summary:
      "Participé en la adaptación del checkout clásico de WooCommerce a un flujo de dos pasos y en la preparación de eventos de seguimiento asociados a cada etapa de la compra.",
    context:
      "Offitravel es un sitio WordPress con WooCommerce para una empresa de viajes y reservas, con pagos procesados mediante Stripe.",
    problem: `El checkout requería dividirse en dos pasos para organizar mejor el proceso de compra y facilitar la medición del avance del usuario.\n\nEl flujo debía:\n\n- Separar los datos personales de la información de pago.\n- Mantener los datos ingresados al avanzar entre pasos.\n- Mostrar un resumen lateral del pedido.\n- Contemplar eventos de seguimiento para cada etapa del proceso.\n\nLos eventos previstos eran:\n\n- \`InitiateCheckout\` al comenzar el checkout.\n- \`AddPaymentInfo\` al avanzar al paso de pago.\n- \`Purchase\` después de completar correctamente la compra.`,
    role: "Participé en la adaptación del checkout clásico dentro de un child theme.\n\nTrabajé en la estructura visual, la navegación entre pasos, el mantenimiento de los datos del formulario, la integración de pagos mediante Stripe y la preparación de los eventos de seguimiento del embudo de compra.",
    solution: `Se adaptó el checkout clásico de WooCommerce para presentarlo en dos pasos:\n\n1. Datos personales.\n2. Información y confirmación del pago.\n\nTambién se trabajó en:\n\n- Separar visualmente los bloques del checkout.\n- Añadir controles para avanzar y retroceder.\n- Mantener visible el resumen lateral del pedido.\n- Conservar la información introducida en el primer paso.\n- Preparar los eventos \`InitiateCheckout\`, \`AddPaymentInfo\` y \`Purchase\`.\n\nLa implementación se realizó mediante un child theme, plantillas, JavaScript y código personalizado, sin modificar directamente plugins de terceros.`,
    result:
      "El checkout quedó estructurado visualmente en dos pasos y se preparó la lógica de seguimiento para las distintas etapas del proceso de compra.\n\nLa validación completa de la persistencia de datos, el comportamiento final del checkout y todos los eventos requería pruebas adicionales.",
    alt: "Checkout de Offitravel en WooCommerce con resumen del pedido y formulario de pago",
    coverImage: "/images/portfolio/case-studies/offitravel-cover-1200x675.webp",
    publicUrl: "https://www.offitravel.es/",
    technologies: [
      "WordPress",
      "WooCommerce",
      "PHP",
      "JavaScript",
      "Stripe",
      "HTML",
      "CSS",
      "Meta Pixel",
      "Git",
    ],
  },
  {
    id: 16,
    viewMode: "detail",
    company: "Fulltimeforce",
    categories: ["WordPress", "Frontend"],
    stack: "WORDPRESS | PHP | REDIRECCIONES | BROWSERSTACK",
    img: "/images/portfolio/projects/logotipo-fulltime-force-con-orbita-azul.webp",
    alt: "Logotipo de Fulltimeforce",
    link: "",
    pageLink: "actualizaciones-sitio-wordpress",
    description:
      "Realicé actualizaciones de navegación, enlaces de llamadas a la acción y redirecciones en WordPress.",
    type: "case-study",
    featured: false,
    title: "Actualizaciones web",
    summary:
      "Realicé actualizaciones de navegación, enlaces de llamadas a la acción y redirecciones en WordPress.",
    context:
      "Durante mi etapa en Fulltimeforce, colaboré en tareas de mantenimiento y actualización de un sitio corporativo desarrollado con WordPress.",
    problem:
      "Era necesario actualizar rutas, mantener una terminología consistente entre las áreas de navegación y asegurar que las llamadas a la acción llevaran al destino correcto.",
    role: "Realicé los ajustes en WordPress y comprobé la consistencia de las redirecciones, los enlaces y los textos en distintas áreas del sitio.",
    solution:
      "Configuré una redirección permanente, actualicé los textos de navegación y corregí el destino de una llamada a la acción. Revisé el comportamiento en distintos navegadores y resoluciones.",
    result:
      "Las rutas, los textos de navegación y el destino de la llamada a la acción quedaron actualizados y comprobados.",
    technologies: [
      "WordPress",
      "PHP",
      "HTML",
      "CSS",
      "JavaScript",
      "redirecciones HTTP",
      "BrowserStack",
      "Git",
    ],
  },
  {
    id: 0,
    viewMode: "image",
    pageImage: {
      src: "/images/portfolio/projects-page/tiosaji.webp",
      width: 1360,
      height: 5404,
    },
    company: "Tío Saji",
    categories: ["Frontend", "E-commerce"],
    stack: "SHOPIFY | LIQUID | HTML | CSS | JS",
    img: "/images/portfolio/projects/project-tio-saji.webp",
    link: "",
    pageLink: "tiosaji",
    description: `Tienda personalizada en Shopify.<br />
    Modificaciones en Liquid, campos dinámicos y ajustes visuales para adaptar el diseño a la identidad de la marca.<br />
    <a class="underline" href="https://tiosaji.com/" target="_blank" rel="noopener noreferrer">https://tiosaji.com/</a>
    `,
  },
  {
    id: 1,
    viewMode: "image",
    pageImage: {
      src: "/images/portfolio/projects-page/solgas.webp",
      width: 1360,
      height: 1496,
    },
    company: "Solgas",
    categories: ["Full Stack", "Frontend", "Backend"],
    type: "case-study",
    featured: true,
    title: "Verifica tu balón",
    summary:
      "Sistema de verificación de precintos de seguridad y generación de reportes administrativos.",
    role: "Desarrollé endpoints REST con Laravel, consultas e integración con SQL Server, interfaces administrativas con React, reportes y exportación a Excel. Integré reportes mediante Looker Studio.",
    features: [
      "Verificación de precintos de seguridad",
      "Interfaces administrativas con React",
      "Generación de reportes",
      "Exportación de registros a Excel",
    ],
    integrations: ["SQL Server", "Looker Studio"],
    technologies: [
      "PHP",
      "Laravel",
      "React",
      "SQL Server",
      "Axios",
      "SheetJS",
      "REST API",
      "Looker Studio",
    ],
    publicUrl: "https://www.solgas.com.pe/verifica-tu-balon",
    stack: "LARAVEL | REACT | SQL SERVER | REST API",
    img: "/images/portfolio/projects/project-solgas.webp",
    link: "https://www.solgas.com.pe/verifica-tu-balon",
    pageLink: "solgas",
    description: `
    Desarrollo de la sección <strong>Verifica tu balón</strong> en el sitio oficial de Solgas.<br />
    Implementación con <strong>Next.js</strong> y <strong>Laravel</strong>, incluyendo integración con bases de datos <strong>MySQL</strong> y <strong>SQL Server</strong> mediante API REST personalizada.<br />
    <a class="underline" href="https://www.solgas.com.pe/verifica-tu-balon" target="_blank" rel="noopener noreferrer">
    https://www.solgas.com.pe/verifica-tu-balon
    </a>`,
  },
  {
    id: 17,
    // viewMode: "detail",
    viewMode: "image",
    pageImage: {
      src: "/images/portfolio/projects-page/project-bcp.png",
      width: 1360,
      height: 1496,
    },
    company: "BCP: Sistema de compensaciones y bonos por desempeño",
    title: "BCP: Sistema de compensaciones y bonos por desempeño",
    stack:
      "ASP.NET WEB FORMS | SQL SERVER | JAVASCRIPT | JQUERY | BOOTSTRAP | AJAX",
    link: "",
    pageLink: "bcp-sistema-de-compensaciones-y-bonos-por-desempeno",
    description:
      "Participé en la implementación frontend de un sistema empresarial privado del sector bancario.",
    summary:
      "Desarrollo frontend e integración de datos en una aplicación empresarial interna basada en ASP.NET Web Forms y SQL Server.",
    context: `
      Proyecto freelance para el Banco de Crédito del Perú (BCP), orientado a la gestión interna de compensaciones, asignación de bonos por desempeño y visualización de información administrativa.
La aplicación estaba desarrollada sobre una arquitectura existente de ASP.NET Web Forms con .NET Framework 4.6 y SQL Server.`,

    role: "Participé en el desarrollo y maquetación de interfaces web, trabajando sobre páginas ASPX e integrando funcionalidades frontend con los mecanismos de consulta de datos existentes en el sistema. Mi trabajo estuvo enfocado en la presentación de información, la interacción con los usuarios y la integración de las interfaces con los servicios existentes de la aplicación.",
    features: [
      "Maquetación y desarrollo de interfaces web sobre ASP.NET Web Forms.",
      "Implementación de componentes visuales utilizando Bootstrap, HTML y CSS.",
      "Desarrollo de interacciones dinámicas mediante JavaScript y jQuery.",
      "Integración de consultas de información mediante AJAX.",
      "Visualización de datos provenientes de SQL Server.",
      "Adaptación de interfaces a la arquitectura existente de la aplicación.",
    ],
    technologies: [
      "ASP.NET Web Forms",
      ".NET Framework 4.6",
      "SQL Server",
      "HTML5",
      "CSS3",
      "JavaScript",
      "jQuery",
      "Bootstrap",
      "AJAX",
    ],
    categories: ["Frontend"],
    type: "case-study",
    featured: true,
    private: true,
    img: "/images/portfolio/projects/project-bcp-v2.webp",
  },
  {
    id: 2,
    viewMode: "image",
    pageImage: {
      src: "/images/portfolio/projects-page/dreduardoflorescirugia.webp",
      width: 1826,
      height: 5436,
    },
    company: "Dr. Manuel Eduardo Flores Vilchez",
    categories: ["WordPress", "Frontend"],
    stack: "WORDPRESS | HTML | CSS | JS",
    img: "/images/portfolio/projects/project-dreduardoflorescirugia.webp",
    link: "https://joancochachi.online/dr-manuel-eduardo-flores-vilchez/",
    pageLink: "dreduardoflorescirugia",
    description: `
    Desarrollo de un sitio WordPress con <strong>tema personalizado desde cero</strong>, basado en un diseño aprobado en Illustrator.  
    Integración con plugins gratuitos y maquetación responsive compatible con Elementor.<br />
    <a class="underline" href="https://dreduardoflorescirugia.pe/" target="_blank" rel="noopener noreferrer">
      https://dreduardoflorescirugia.pe/
    </a>
    `,
  },
  {
    id: 3,
    viewMode: "image",
    pageImage: {
      src: "/images/portfolio/projects-page/spaciuz.webp",
      width: 1826,
      height: 2620,
    },
    company: "Spaciuz",
    categories: ["WordPress", "Frontend"],
    stack: "WORDPRESS | HTML | CSS | JS",
    img: "/images/portfolio/projects/project-spaciuz.webp",
    link: "https://joancochachi.online/spaciuz/",
    pageLink: "spaciuz",
    description: `
    Personalización del tema <strong>WP Rentals</strong> en WordPress para un sitio de publicación y búsqueda de espacios de alquiler.<br />
    Ajustes visuales con CSS y configuración del mapa interactivo mediante panel administrativo.<br />
    <a class="underline" href="https://spaciuz.com/" target="_blank" rel="noopener noreferrer">
      https://spaciuz.com/
    </a>
    `,
  },
  {
    id: 4,
    viewMode: "image",
    pageImage: {
      src: "/images/portfolio/projects-page/the-unconference-23.webp",
      width: 1440,
      height: 8102,
    },
    company: "Colectivo23",
    categories: ["Frontend"],
    stack: "HubSpot CMS | HTML | CSS | JS",
    img: "/images/portfolio/projects/project-the-unconference.webp",
    link: "https://joancochachi.online/the-unconference-23/",
    pageLink: "the-unconference-23",
    description: `
    Maquetación desde cero en <strong>HubSpot CMS</strong> para la landing del evento <strong>The Unconference 2025</strong>.<br />
    Se implementó diseño responsive, <strong>contador dinámico</strong> y campos editables personalizados para permitir la gestión de contenidos por parte del cliente.`,
  },
  {
    id: 5,
    viewMode: "image",
    pageImage: {
      src: "/images/portfolio/projects-page/movistar.webp",
      width: 1360,
      height: 6519,
    },
    company: "Movistar",
    categories: ["Frontend"],
    featured: true,
    features: [
      "Desarrollo de funcionalidades web",
      "Optimización de interfaces",
      "Experimentación A/B",
      "CRO y analítica digital",
    ],
    stack: "HTML | CSS | JS | GA | OPTIMIZE | GTM",
    img: "/images/portfolio/projects/project-movistar.webp",
    link: "https://www.movistar.com.pe/",
    pageLink: "movistar",
    description: `
      Desarrollo de funcionalidades en la web pública y catálogo de Movistar, junto a la implementación de <strong>experimentos A/B</strong> usando Google Optimize.<br />
      Personalización de landings y configuración avanzada de etiquetas en <strong>Google Tag Manager</strong>, con análisis de comportamiento mediante Hotjar.<br />
      <a class="underline" href="https://www.movistar.com.pe/" target="_blank" rel="noopener noreferrer">
        https://www.movistar.com.pe/
      </a>
    `,
  },
  {
    id: 6,
    viewMode: "image",
    pageImage: {
      src: "/images/portfolio/projects-page/entel.webp",
      width: 1360,
      height: 6528,
    },
    company: "Entel Empresas",
    categories: ["Full Stack", "Frontend", "Backend"],
    featured: true,
    features: [
      "Desarrollo y mantenimiento de funcionalidades frontend y backend",
      "Mejoras de interfaces corporativas",
      "Implementación según requerimientos",
    ],
    stack: "WORDPRESS | HTML | PUG | CSS | SCSS | JS",
    img: "/images/portfolio/projects/project-entel-empresas.webp",
    link: "https://www.entel.pe/empresas/",
    pageLink: "entel",
    description: `
      Desarrollo de <strong>landing pages orientadas a conversión</strong> y mejoras técnicas en la web de Entel Empresas.<br />
      Implementación de funcionalidades frontend y backend con PHP y WordPress, y refactorización de componentes reutilizables.<br />
      <a class="underline" href="https://www.entel.pe/empresas/" target="_blank" rel="noopener noreferrer">
        https://www.entel.pe/empresas/
      </a>
    `,
  },
  {
    id: 7,
    viewMode: "external",
    company: "Innovación Digital",
    categories: ["WordPress", "Frontend"],
    stack: "WORDPRESS | HTML | CSS | JS",
    img: "/images/portfolio/projects/project-innovacion-digital.webp",
    link: "https://innovaciondigital.biz/",
    description: `
      Desarrollo de sitio web en <strong>WordPress</strong> para una agencia de servicios digitales.<br />
      Implementación de Google Tag Manager y Google Analytics para medición de conversiones en secciones clave.<br />      
    `,
  },
  {
    id: 8,
    viewMode: "external",
    company: "Exsa",
    categories: ["Frontend", "Backend"],
    stack: "LARAVEL | HTML | CSS | JS",
    img: "/images/portfolio/projects/project-exsa.webp",
    link: "https://exsa.net/es",
    description: ``,
  },
  {
    id: 9,
    viewMode: "image",
    pageImage: {
      src: "/images/portfolio/projects-page/infopesa.webp",
      width: 1360,
      height: 1182,
    },
    company: "Infopesa",
    categories: ["Frontend", "Backend"],
    stack: "LARAVEL | HTML | CSS | JS | VUE",
    img: "/images/portfolio/projects/project-infopesa.webp",
    link: "https://infopesa.com/",
    pageLink: "infopesa",
    description: ``,
  },
  {
    id: 10,
    viewMode: "image",
    pageImage: {
      src: "/images/portfolio/projects-page/vinas-de-oro.webp",
      width: 1360,
      height: 3208,
    },
    company: "Pisco Viñas de Oro",
    categories: ["Frontend", "WordPress"],
    stack: "NextJs | TS | Tailwindcss | WordPress | GraphQL",
    img: "/images/portfolio/projects/project-vinas-de-oro.webp",
    link: "https://www.piscovinasdeoro.com.pe/es",
    pageLink: "vinas-de-oro",
    description: ``,
  },
];
