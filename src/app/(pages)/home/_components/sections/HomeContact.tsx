import { cn } from "@/shared/helpers";
import { RrssList, Title } from "../ui";

interface IProps extends React.ComponentPropsWithoutRef<"section"> {}
export const HomeContact = (props: IProps) => {
  const { className, ...restProps } = props;
  return (
    <section className={cn("container flex min-h-svh items-center py-16", className)} {...restProps}>
      <div className={cn("grid w-full", "lg:grid-cols-12 items-center")}>
        <div className="lg:col-start-2 lg:col-span-10">
          <Title variant="h2" className="text-center" text="CONTACTO" line />
          <div
            className={cn(
              "text-center mx-auto px-4 mt-8 text-lg font-open-sans text-jc-dark-4 dark:text-jc-white-1"
            )}
          >
            <h3 className="font-bold text-[26px]">Joan Cochachi</h3>
            <p className="mt-4">Full Stack &amp; WordPress Developer</p>
            <p className="mt-4">
              Disponible para nuevas oportunidades profesionales en desarrollo Full Stack, Frontend, Backend, WordPress y PHP.
            </p>
            <p className="mt-3">Lima, Perú | Disponibilidad inmediata.</p>
            <p className="mt-3">Modalidades: Remoto · Híbrido · Presencial.</p>
            <div className="max-w-screen-sm mx-auto">
              <hr className="my-5 opacity-20" />
            </div>
            <RrssList className="mt-5" />
          </div>
        </div>
      </div>
    </section>
  );
};
