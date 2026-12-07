"use client";
import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { FaAngleLeft, FaAngleRight, FaBuildingColumns } from "react-icons/fa6";
import { RxCross2 } from "react-icons/rx";
import { useUIContext } from "@/store/context/ui/UIContext";
import { dataProjects } from "../../../_data";
import { getProjectUrl } from "../../../_domain/project-view";

export const ProjectCarrousel = () => {
  const {
    changeProjectIndexActive,
    projectIndexActive,
    projectVisibleIds,
    closeModalCarrousel,
  } = useUIContext();
  const dialogRef = useRef<HTMLDivElement>(null);
  const visibleIds = projectVisibleIds.length
    ? projectVisibleIds
    : dataProjects.map((item) => item.id);
  const project = dataProjects.find((item) => item.id === projectIndexActive);

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    dialogRef.current?.focus();
    return () => previous?.focus();
  }, []);

  useEffect(() => {
    if (!dialogRef.current?.contains(document.activeElement))
      dialogRef.current?.focus();
  }, [projectIndexActive]);

  if (!project) return null;

  const move = (step: number) => {
    const current = visibleIds.indexOf(project.id);
    if (current < 0) return;
    changeProjectIndexActive(
      visibleIds[(current + step + visibleIds.length) % visibleIds.length],
    );
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Escape") {
      event.stopPropagation();
      closeModalCarrousel();
    } else if (event.key === "ArrowLeft") {
      move(-1);
    } else if (event.key === "ArrowRight") {
      move(1);
    } else if (event.key === "Tab") {
      const focusable = Array.from(
        dialogRef.current?.querySelectorAll<HTMLElement>(
          "a[href], button:not([disabled])",
        ) || [],
      );
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (
        event.shiftKey &&
        (document.activeElement === first ||
          document.activeElement === dialogRef.current)
      ) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  };

  const projectUrl = getProjectUrl(project);
  const title =
    project.title && project.title !== project.company
      ? `${project.company}: ${project.title}`
      : project.company;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-3 sm:p-6">
      <div
        className="absolute inset-0 bg-black/75"
        aria-hidden="true"
        onMouseDown={closeModalCarrousel}
      />
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-dialog-title"
        tabIndex={-1}
        onKeyDown={handleKeyDown}
        className="relative z-10 max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl bg-white p-5 text-jc-dark-5 shadow-2xl outline-none dark:bg-jc-gray-1 dark:text-white sm:p-7"
      >
        <button
          type="button"
          aria-label="Cerrar detalles del proyecto"
          onClick={closeModalCarrousel}
          className="absolute right-3 top-3 rounded p-2 hover:bg-jc-dark-4/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-jc-blue-1 dark:hover:bg-white/10"
        >
          <RxCross2 className="text-xl" aria-hidden="true" />
        </button>
        {project.img ? (
          <Image
            src={project.img}
            width={640}
            height={360}
            alt={project.alt || `Vista pública de ${project.company}`}
            className="aspect-video w-full rounded-lg object-cover object-top"
          />
        ) : (
          <div
            className="flex aspect-video items-center justify-center rounded-lg bg-jc-blue-1/10 dark:bg-white/5"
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
        <div className="mt-4 flex flex-wrap gap-2">
          {project.categories.map((category) => (
            <span
              key={category}
              className="rounded-full bg-jc-blue-1/10 px-3 py-1 text-xs font-semibold text-jc-blue-1 dark:text-blue-300"
            >
              {category}
            </span>
          ))}
          {project.private && (
            <span className="rounded-full bg-jc-dark-4/10 px-3 py-1 text-xs dark:bg-white/10">
              Proyecto privado
            </span>
          )}
        </div>
        <h2
          id="project-dialog-title"
          className="mt-3 pr-9 font-raleway text-2xl font-bold"
        >
          {title}
        </h2>
        {project.summary && <p className="mt-3 leading-7">{project.summary}</p>}
        {!project.summary && project.description && (
          <div
            className="mt-3 leading-7 [&_a]:underline"
            dangerouslySetInnerHTML={{ __html: project.description }}
          />
        )}
        {project.role && (
          <section className="mt-4">
            <h3 className="font-raleway text-lg font-bold">Mi participación</h3>
            <p className="mt-1 whitespace-pre-line leading-7">{project.role}</p>
          </section>
        )}
        {project.features?.length ? (
          <section className="mt-4">
            <h3 className="font-raleway text-lg font-bold">Funcionalidades</h3>
            <ul className="mt-1 list-disc space-y-1 pl-5">
              {project.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </section>
        ) : null}
        <p className="mt-4 text-sm">
          <strong>Tecnologías:</strong>{" "}
          {(
            project.technologies ||
            project.stack.split("|").map((item) => item.trim())
          ).join(", ")}
        </p>
        <div className="mt-5 flex flex-wrap gap-4">
          {projectUrl && project.viewMode === "external" && (
            <a
              href={projectUrl}
              rel="noopener noreferrer"
              className="rounded font-semibold text-jc-blue-1 underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-jc-blue-1 dark:text-white"
            >
              Visitar sitio
            </a>
          )}
          {projectUrl && project.viewMode !== "external" && (
            <Link
              href={projectUrl}
              onClick={closeModalCarrousel}
              className="rounded font-semibold text-jc-blue-1 underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-jc-blue-1 dark:text-white"
            >
              Ver proyecto
            </Link>
          )}
          {project.pageLink && project.viewMode === "external" && (
            <Link
              href={`/portafolio/${project.pageLink}`}
              onClick={closeModalCarrousel}
              className="rounded font-semibold text-jc-blue-1 underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-jc-blue-1 dark:text-white"
            >
              Ver caso técnico
            </Link>
          )}
        </div>
        <div className="mt-6 flex justify-between border-t border-jc-dark-4/20 pt-4 dark:border-white/20">
          <button
            type="button"
            onClick={() => move(-1)}
            aria-label="Proyecto anterior"
            className="rounded p-2 hover:bg-jc-blue-1/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-jc-blue-1"
          >
            <FaAngleLeft aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => move(1)}
            aria-label="Proyecto siguiente"
            className="rounded p-2 hover:bg-jc-blue-1/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-jc-blue-1"
          >
            <FaAngleRight aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
};
