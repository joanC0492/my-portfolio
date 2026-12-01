import type { IDataProjects, IProjectPageImage, ProjectCategory } from "./portfolio.interface";

export const projectCategories: ProjectCategory[] = [
  "Full Stack", "Frontend", "Backend", "WordPress", "E-commerce", "Automatización",
];

export const getAvailableCategories = (projects: Pick<IDataProjects, "categories">[]): ProjectCategory[] =>
  projectCategories.filter((category) => projects.some((project) => project.categories.includes(category)));

export const filterProjects = <T extends Pick<IDataProjects, "categories">>(
  projects: T[], category: ProjectCategory | "Todos"
): T[] => category === "Todos" ? projects : projects.filter((project) => project.categories.includes(category));

type ProjectDestination = Pick<
  IDataProjects,
  "viewMode" | "publicUrl" | "link" | "pageLink" | "pageImage"
>;

export const isValidPageImage = (
  image?: IProjectPageImage
): image is IProjectPageImage =>
  Boolean(
    image?.src?.trim() &&
      image.src.startsWith("/") &&
      !image.src.startsWith("//") &&
      Number.isInteger(image.width) &&
      image.width > 0 &&
      Number.isInteger(image.height) &&
      image.height > 0
  );

export const getProjectUrl = (project: ProjectDestination): string | null => {
  if (project.viewMode === "external") {
    const url = (project.publicUrl || project.link)?.trim();
    if (!url) return null;

    try {
      const parsed = new URL(url);
      return ["http:", "https:"].includes(parsed.protocol) ? url : null;
    } catch {
      return null;
    }
  }

  if (
    project.viewMode === "image" &&
    project.pageLink?.trim() &&
    isValidPageImage(project.pageImage)
  ) {
    return `/portafolio/${project.pageLink}`;
  }

  if (project.viewMode === "detail" && project.pageLink?.trim()) {
    return `/portafolio/${project.pageLink}`;
  }

  return null;
};
