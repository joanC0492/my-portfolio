import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FaBuildingColumns } from "react-icons/fa6";
import { TemplateMain } from "@/shared/components/template";
import { dataProjects } from "../../home/_data";
import { isValidPageImage } from "../../home/_domain/project-view";

interface Props { params: { slug: string } }

const getProjectBySlug = (slug: string) => dataProjects.find((project) => project.pageLink === slug);

export const generateStaticParams = () => dataProjects
  .filter((project) => Boolean(project.pageLink))
  .map((project) => ({ slug: project.pageLink as string }));

export const generateMetadata = ({ params }: Props): Metadata => {
  const project = getProjectBySlug(params.slug);
  if (!project) return { title: "Proyecto no encontrado | Joan Cochachi", robots: { index: false, follow: false } };
  const title = project.title && project.title !== project.company ? `${project.company}: ${project.title}` : project.company;
  const description = project.summary || project.description.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
  const image = project.coverImage || project.heroImage || project.img;
  const canonical = `/portafolio/${project.pageLink}`;
  return {
    title: `${title} | Joan Cochachi`,
    description,
    alternates: { canonical },
    openGraph: { type: "article", url: canonical, title, description, ...(image ? { images: [{ url: image, alt: project.alt || title }] } : {}) },
    twitter: { card: "summary_large_image", title, description, ...(image ? { images: [image] } : {}) },
  };
};

const inline = (line: string) => line.split(/(\*\*[^*]+\*\*|`[^`]+`)/g).map((part, index) => {
  if (part.startsWith("**") && part.endsWith("**")) return <strong key={index}>{part.slice(2, -2)}</strong>;
  if (part.startsWith("`") && part.endsWith("`")) return <code key={index} className="rounded bg-jc-blue-1/10 px-1">{part.slice(1, -1)}</code>;
  return part;
});

const CaseText = ({ text }: { text: string }) => (
  <div className="space-y-3 leading-7">
    {text.trim().split(/\n\s*\n/).map((block, index) => {
      const lines = block.trim().split("\n");
      if (lines.every((line) => line.trim().startsWith("- "))) return <ul key={index} className="list-disc space-y-1 pl-6">{lines.map((line, lineIndex) => <li key={lineIndex}>{inline(line.trim().slice(2))}</li>)}</ul>;
      if (lines.every((line) => /^\d+\. /.test(line.trim()))) return <ol key={index} className="list-decimal space-y-1 pl-6">{lines.map((line, lineIndex) => <li key={lineIndex}>{inline(line.trim().replace(/^\d+\. /, ""))}</li>)}</ol>;
      return <p key={index}>{lines.map((line, lineIndex) => <span key={lineIndex}>{lineIndex > 0 && <br />}{inline(line)}</span>)}</p>;
    })}
  </div>
);

const Section = ({ title, text }: { title: string; text?: string }) => text ? (
  <section className="mt-8"><h2 className="mb-3 font-raleway text-2xl font-bold">{title}</h2><CaseText text={text} /></section>
) : null;

const FeatureList = ({ title, items }: { title: string; items?: string[] }) => items?.length ? (
  <section className="mt-8"><h2 className="mb-3 font-raleway text-2xl font-bold">{title}</h2><ul className="list-disc space-y-2 pl-6">{items.map((item) => <li key={item}>{item}</li>)}</ul></section>
) : null;

export default function PortafolioPage({ params }: Props) {
  const project = getProjectBySlug(params.slug);
  if (!project) notFound();
  const pageImage = isValidPageImage(project.pageImage) ? project.pageImage : undefined;
  const image = pageImage?.src || project.heroImage || project.coverImage || project.img;
  const title = project.title && project.title !== project.company ? `${project.company}: ${project.title}` : project.company;
  const publicUrl = !project.private ? project.publicUrl || (project.viewMode === "external" ? project.link : undefined) : undefined;
  const hasTechnicalContent = Boolean(project.context || project.problem || project.role || project.solution || project.features?.length);

  return (
    <TemplateMain className="bg-white dark:bg-jc-gray-1">
    <div className="min-h-screen px-4 pb-10 pt-28 font-open-sans text-jc-dark-5 dark:text-white sm:px-8">
      <article className="mx-auto max-w-5xl">
        <Link href="/#portfolio" className="rounded font-semibold text-jc-blue-1 underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-jc-blue-1 dark:text-white">← Volver al portafolio</Link>
        <header className="mt-8">
          <div className="flex flex-wrap gap-2">{project.categories.map((category) => <span key={category} className="rounded-full bg-jc-blue-1/10 px-3 py-1 text-sm font-semibold text-jc-blue-1 dark:text-blue-300">{category}</span>)}{project.private && <span className="rounded-full bg-jc-dark-4/10 px-3 py-1 text-sm dark:bg-white/10">Proyecto privado</span>}</div>
          <h1 className="mt-4 font-raleway text-3xl font-bold sm:text-4xl">{title}</h1>
          {project.summary && <p className="mt-4 max-w-3xl text-lg leading-8">{project.summary}</p>}
        </header>
        {hasTechnicalContent ? (
          <>
            <Section title="Contexto del proyecto" text={project.context} />
            <Section title="Problema o necesidad" text={project.problem} />
            <Section title="Mi participación" text={project.role} />
            <FeatureList title="Funcionalidades desarrolladas" items={project.features} />
            <Section title="Solución técnica" text={project.solution} />
            <Section title="Arquitectura" text={project.architecture} />
            <FeatureList title="Integraciones" items={project.integrations} />
            {project.result && <Section title="Resultado documentado" text={project.result} />}
          </>
        ) : project.description && <div className="mt-6 max-w-3xl leading-7 [&_a]:underline" dangerouslySetInnerHTML={{ __html: project.description }} />}
        <section className="mt-8"><h2 className="mb-3 font-raleway text-2xl font-bold">Tecnologías</h2><ul className="flex flex-wrap gap-2">{(project.technologies || project.stack.split("|").map((item) => item.trim())).map((tech) => <li key={tech} className="rounded border border-jc-dark-4/20 px-3 py-1 text-sm dark:border-white/20">{tech}</li>)}</ul></section>
        {publicUrl && <p className="mt-8"><a href={publicUrl} target="_blank" rel="noopener noreferrer" className="rounded font-semibold text-jc-blue-1 underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-jc-blue-1 dark:text-white">Visitar sitio público</a></p>}
        {project.private && <p className="mt-8 rounded-lg bg-jc-blue-1/5 p-4 text-sm dark:bg-white/5">Por confidencialidad, este caso no incluye capturas internas, código, enlaces privados ni datos del cliente.</p>}
        {image ? <section className="mt-10"><h2 className="mb-4 font-raleway text-2xl font-bold">{pageImage ? "Captura pública" : "Imagen de presentación"}</h2><Image src={image} alt={project.alt || `Vista pública de ${project.company}`} width={pageImage?.width || 1200} height={pageImage?.height || 675} sizes="(max-width: 1024px) 100vw, 1024px" className="block h-auto w-full rounded-lg" /></section> : <div className="mt-10 flex aspect-video items-center justify-center rounded-lg bg-jc-blue-1/10 dark:bg-white/5" role="img" aria-label={project.private ? "Representación genérica de un sistema empresarial privado" : "Representación genérica de un proyecto web"}><FaBuildingColumns className="text-7xl text-jc-blue-1 dark:text-blue-300" aria-hidden="true" /></div>}
      </article>
    </div>
    </TemplateMain>
  );
}
