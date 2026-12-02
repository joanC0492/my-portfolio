"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { Header } from "../ui/Header";
import { SideBar } from "../ui/SideBar";
import { Footer } from "../ui/Footer";
import { ModalLayer } from "../ui/Modal";
import { useUIContext } from "@/store/context/ui/UIContext";
import { ProjectCarrousel } from "@/app/(pages)/home/_components/ui";

interface IProps {
  children: React.ReactNode;
  className?: string;
}
export const TemplateMain = ({ children, className = "" }: IProps) => {
  const pathname = usePathname();
  const { sideMenuOpen, modalCarrouselOpen, closeSideMenu, closeModalCarrousel } = useUIContext();

  useEffect(() => {
    if (pathname !== "/" && modalCarrouselOpen) closeModalCarrousel();
  }, [pathname, modalCarrouselOpen, closeModalCarrousel]);

  return (
    <>
      <main className={className}>
        <Header />
        <SideBar />
        {children}
        <Footer />
      </main>
      {sideMenuOpen && <ModalLayer onClick={closeSideMenu} />}
      {pathname === "/" && modalCarrouselOpen && <ProjectCarrousel />}
    </>
  );
};
