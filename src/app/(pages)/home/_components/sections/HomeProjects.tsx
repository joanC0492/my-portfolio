"use client";
import { useState } from "react";
import { cn } from "@/shared/helpers";
import { ProjectItem, ProjectList, Title } from "../ui";
import { dataProjects } from "../../_data";
import { filterProjects, getAvailableCategories } from "../../_domain/project-view";
import type { ProjectCategory } from "../../_domain";

interface IProps extends React.ComponentPropsWithoutRef<"section"> {}
const featuredOrder = [1, 17, 12, 15, 13, 6, 5];
export const HomeProjects = (props: IProps) => {
  const { className, ...restProps } = props;
  const [activeCategory, setActiveCategory] = useState<ProjectCategory | "Todos">("Todos");
  const categories = getAvailableCategories(dataProjects);
  const filteredProjects = filterProjects(dataProjects, activeCategory);
  const featuredProjects = filteredProjects
    .filter((project) => project.featured === true)
    .sort((a, b) => featuredOrder.indexOf(a.id) - featuredOrder.indexOf(b.id));
  const otherProjects = filteredProjects.filter((project) => project.featured !== true);
  const visibleProjectIds = [...featuredProjects, ...otherProjects].map((project) => project.id);

  return (
    <section
      className={cn("py-12 container", className)}
      {...restProps}
    >
      <div
        className={cn(
          "text-center grid ",
          "lg:grid-cols-12 lg:items-center lg:h-full"
        )}
      >
        <div
          className={cn(
            "lg:col-start-2 lg:col-span-10",
            // "2xl:col-start-2 2xl:col-span-10"
          )}
        >
          <Title variant="h2" text="PORTAFOLIO" className="text-center" line />
          <p className="mt-8 font-open-sans font-normal text-lg text-jc-dark-5 dark:text-white">
            ALGUNAS COSAS QUE HE CONSTRUIDO
          </p>

          <div role="group" aria-label="Filtrar proyectos" className="mt-8 flex flex-wrap justify-center gap-2">
            {(["Todos", ...categories] as const).map((category) => (
              <button
                key={category}
                type="button"
                aria-pressed={activeCategory === category}
                onClick={() => setActiveCategory(category)}
                className={cn(
                  "rounded-full border border-jc-blue-1 px-4 py-2 font-open-sans text-sm font-semibold text-jc-blue-1 hover:bg-jc-blue-1/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-jc-blue-1 dark:border-white dark:text-white dark:hover:bg-white/10",
                  activeCategory === category && "bg-jc-blue-1 text-white hover:bg-jc-blue-1 dark:border-jc-blue-1 dark:bg-jc-blue-1 dark:text-white dark:hover:bg-jc-blue-1"
                )}
              >
                {category}
              </button>
            ))}
          </div>

          {filteredProjects.length === 0 && <p className="mt-8 dark:text-white">Aún no hay proyectos publicados en esta categoría.</p>}

          {featuredProjects.length > 0 && <>
            <h3 className="mt-8 text-left font-raleway text-2xl font-bold text-jc-dark-5 dark:text-white">Casos destacados</h3>
            <ProjectList>
              {featuredProjects.map((project) => (
                <ProjectItem key={project.id} {...project} visibleProjectIds={visibleProjectIds} />
              ))}
            </ProjectList>
          </>}

          {otherProjects.length > 0 && <>
            <h3 className="mt-12 text-left font-raleway text-2xl font-bold text-jc-dark-5 dark:text-white">Otros proyectos</h3>
            <ProjectList>
              {otherProjects.map((project) => (
                <ProjectItem key={project.id} {...project} visibleProjectIds={visibleProjectIds} />
              ))}
            </ProjectList>
          </>}
        </div>
      </div>
    </section>
  );
};
