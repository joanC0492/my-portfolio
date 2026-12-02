import { Background } from "@/shared/components/ui/Background";
import { cn } from "@/shared/helpers";
import { RrssList, Title } from "../ui";
import { CurriculumSelector } from "../ui/CurriculumSelector/CurriculumSelector";

interface IProps extends React.ComponentPropsWithoutRef<"section"> {}
export const HomeHero = (props: IProps) => {
  const { className, ...restProps } = props;
  return (
    <section
      className={cn("relative container flex min-h-svh items-center py-24", className)}
      {...restProps}
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true"><Background
        // src="/images/portfolio/home-background.svg"
        src="/images/portfolio/home-background--compress.webp"
        name=""
        className={cn(
          "opacity-25 -left-16",
          "md:left-16",
          "lg:top-1/2 lg:left-1/2 lg:translate-x-[calc(50%-35rem)] lg:-translate-y-1/2",
        )}
      /></div>
      <div className={cn("relative z-10 grid w-full items-center", "lg:grid-cols-12")}>
        <div
          className={cn(
            "text-center",
            "lg:text-left lg:col-start-2 lg:col-span-6",
          )}
        >
          <Title
            variant="h1"
            className="mb-2 lg:text-[64px]"
            text="Joan Cochachi"
          />
          <p
            className={cn(
              "text-xl/none font-raleway font-semibold tracking-wider text-jc-blue-1",
              "lg:text-[26px]/none lg:mt-6",
              "dark:text-jc-gray-2",
            )}
          >
            Full Stack &amp; WordPress Developer
          </p>
          <p className="dark:text-jc-gray-2 lg:text-lg mx-auto lg:ml-0 max-w-[360px] lg:max-w-[576px] mt-1 px-4 md:px-0">
            Desarrollo aplicaciones web, soluciones empresariales y plataformas de comercio electrónico. Trabajo con PHP, Laravel, JavaScript, React, WordPress y bases de datos SQL, implementando funcionalidades, integraciones y soluciones personalizadas.
          </p>
          <RrssList className="mt-6 lg:justify-start" />
          <div className="flex flex-col items-center gap-3 lg:items-start">
            <CurriculumSelector />
            <a href="#portfolio" className="flex min-h-12 w-full max-w-[240px] items-center justify-center border border-jc-blue-1 bg-white px-4 font-open-sans text-sm font-semibold text-jc-blue-1 transition-colors hover:bg-jc-blue-1 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-jc-blue-1 dark:border-white dark:bg-jc-gray-1 dark:text-white dark:hover:bg-jc-blue-1 motion-reduce:transition-none">
              Ver proyectos
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
