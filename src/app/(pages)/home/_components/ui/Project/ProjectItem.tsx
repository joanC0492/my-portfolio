"use client";

import Image from "next/image";
import Link from "next/link";
import { FaBuildingColumns, FaArrowUpRightFromSquare } from "react-icons/fa6";
import { useUIContext } from "@/store/context/ui/UIContext";
import type { IDataProjects } from "../../../_domain";
import { getProjectUrl } from "../../../_domain/project-view";

interface Props extends IDataProjects {
  visibleProjectIds: number[];
}

export const ProjectItem = (project: Props) => {
  const {
    changeProjectIndexActive,
    changeProjectVisibleIds,
    openModalCarrousel,
  } = useUIContext();
  const title =
    project.title && project.title !== project.company
      ? `${project.company}: ${project.title}`
      : project.company;
  const technologies =
    project.technologies ||
    project.stack
      .split("|")
      .map((item) => item.trim())
      .filter(Boolean);
  const url = getProjectUrl(project);
  const summary =
    project.summary ||
    project.description
      .replace(/<[^>]*>/g, " ")
      .replace(/\s+/g, " ")
      .trim();

  const openDetails = () => {
    changeProjectVisibleIds(project.visibleProjectIds);
    changeProjectIndexActive(project.id);
    openModalCarrousel();
  };

  return (
    <article className="flex min-w-0 flex-col overflow-hidden rounded-xl border border-jc-dark-4/20 bg-white shadow-md dark:border-white/10 dark:bg-jc-gray-1">
      {project.img ? (
        <Image
          src={project.img}
          width={439}
          height={352}
          alt={project.alt || `Vista pública de ${project.company}`}
          className="aspect-video w-full object-cover object-top"
        />
      ) : (
        <div
          className="flex aspect-video items-center justify-center bg-jc-blue-1/10 dark:bg-white/5"
          role="img"
          aria-label={
            project.private
              ? "Representación genérica de un sistema empresarial privado"
              : "Representación genérica de un proyecto web"
          }
        >
          <FaBuildingColumns
            className="text-6xl text-jc-blue-1 dark:text-blue-300"
            aria-hidden="true"
          />
        </div>
      )}
      <div className="flex flex-1 flex-col p-5 text-left">
        <div className="flex flex-wrap gap-1.5">
          {project.categories.map((category) => (
            <span
              key={category}
              className="rounded-full bg-jc-blue-1/10 px-2.5 py-1 text-xs font-semibold text-jc-blue-1 dark:bg-blue-300/15 dark:text-blue-300"
            >
              {category}
            </span>
          ))}
          {project.private && (
            <span className="rounded-full bg-jc-dark-4/10 px-2.5 py-1 text-xs font-semibold text-jc-dark-5 dark:bg-white/10 dark:text-white">
              Proyecto privado
            </span>
          )}
        </div>
        <h4 className="mt-3 font-raleway text-xl font-bold text-jc-dark-5 dark:text-white">
          {title}
        </h4>
        {summary && (
          <p className="mt-2 line-clamp-3 font-open-sans text-sm leading-6 text-jc-dark-5 dark:text-jc-gray-2">
            {summary}
          </p>
        )}
        <div
          className="mt-3 flex flex-wrap gap-1.5"
          aria-label={`Tecnologías de ${project.company}`}
        >
          {technologies.slice(0, 6).map((tech) => (
            <span
              key={tech}
              className="rounded border border-jc-dark-4/20 px-2 py-0.5 text-xs text-jc-dark-5 dark:border-white/20 dark:text-white"
            >
              {tech}
            </span>
          ))}
        </div>
        <div className="mt-auto flex flex-wrap items-center gap-4 pt-5">
          <button
            type="button"
            onClick={openDetails}
            className="rounded font-semibold text-jc-blue-1 underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-jc-blue-1 dark:text-white"
            aria-label={`Ver detalles de ${project.company}`}
          >
            Ver detalles
          </button>
          {url && project.viewMode === "external" && (
            <a
              href={url}
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded font-semibold text-jc-blue-1 underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-jc-blue-1 dark:text-white"
              aria-label={`Visitar proyecto ${project.company}`}
            >
              Visitar sitio
              <FaArrowUpRightFromSquare
                className="text-xs"
                aria-hidden="true"
              />
            </a>
          )}
          {url && project.viewMode !== "external" && (
            <Link
              href={url}
              className="inline-flex items-center gap-1 rounded font-semibold text-jc-blue-1 underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-jc-blue-1 dark:text-white"
              aria-label={`${project.viewMode === "image" ? "Ver captura" : "Ver caso"} ${project.company}`}
            >
              {project.viewMode === "image" ? "Ver captura" : "Ver caso"}
            </Link>
          )}
          {project.pageLink && project.viewMode === "external" && (
            <Link
              href={`/portafolio/${project.pageLink}`}
              aria-label={`Ver caso técnico de ${project.company}`}
              className="rounded font-semibold text-jc-blue-1 underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-jc-blue-1 dark:text-white"
            >
              Ver caso técnico
            </Link>
          )}
        </div>
      </div>
    </article>
  );
};
