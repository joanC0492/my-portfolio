"use client";
import { RxCross2, RxHamburgerMenu } from "react-icons/rx";
import { cn } from "@/shared/helpers";
import { useUIContext } from "@/store/context/ui/UIContext";

interface IProps {
  className?: string;
}
export const ButtonToggleSideBar = ({ className = "" }: IProps) => {
  const { sideMenuOpen, openSideMenu, closeSideMenu } = useUIContext();

  const handleToggleMenu = () => {
    if (sideMenuOpen) {
      closeSideMenu();
      return;
    }

    openSideMenu();
  };

  return (
    <button
      className={cn(
        "group transition-all duration-[250ms] rounded-md p-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-jc-blue-1",
        "dark:hover:bg-gray-700",
        "lg:hidden",
        className
      )}
      type="button"
      aria-label={sideMenuOpen ? "Cerrar menú" : "Abrir menú"}
      aria-expanded={sideMenuOpen}
      aria-controls="site-sidebar"
      onClick={handleToggleMenu}
    >
      <RxHamburgerMenu className={`text-2xl ${sideMenuOpen ? "hidden" : ""}`} />
      <RxCross2 className={`text-2xl text-jc-dark-5 dark:text-white ${sideMenuOpen ? "" : "hidden"}`} />
    </button>
  );
};
