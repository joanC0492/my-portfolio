import { cn } from "@/shared/helpers";
import { ButtonToggleSideBar, ButtonToggleTheme } from "../Buttons";
import Image from "next/image";
import Link from "next/link";

export const Header = () => {
  return (
    <header className="fixed top-0 inset-x-0 z-40">
      <nav
        aria-label="Navegación principal"
        className={cn(
          "border-b border-gray-700/15 w-full flex backdrop-blur-lg py-2 px-3 shadow-sm",
          "dark:border-gray-200/15",
          "items-center",
        )}
      >
        <div className="">
          <Link href="/" aria-label="Ir al inicio">
            <Image
              src="/images/logo-jc.webp"
              alt="Logo de Joan Omar Cochachi Chiuyari"
              width={62}
              height={62}
              className="w-[62px] h-auto | lg:w-[72px] | brightness-0 dark:brightness-100"
            />
          </Link>
        </div>
        <div className="ml-auto">
          <div className="flex items-center gap-x-2">
            <ButtonToggleTheme />
            <ButtonToggleSideBar />
          </div>
        </div>
      </nav>
    </header>
  );
};
