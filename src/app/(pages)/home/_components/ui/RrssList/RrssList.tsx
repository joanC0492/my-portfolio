import { cn } from "@/shared/helpers";
import { dataRrss } from "../../../_data";

interface IProps {
  className?: string;
}
export const RrssList = ({ className = "" }: IProps) => {
  return (
    <ul className={cn("flex gap-4 justify-center items-center", className)}>
      {dataRrss.map((item) => (
        <li key={item.id}>
          <a
            href={item.url}
            target={item.url.startsWith("mailto:") ? undefined : "_blank"}
            rel="noopener noreferrer"
            aria-label={item.url.startsWith("mailto:") ? "Enviar correo electrónico" : item.url.includes("linkedin") ? "Ver perfil de LinkedIn" : "Ver perfil de GitHub"}
            className="text-2xl rounded text-jc-blue-1 hover:text-jc-dark-5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-jc-blue-1 dark:text-white dark:hover:text-jc-gray-2"
          >
            <item.Icon aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  );
};
