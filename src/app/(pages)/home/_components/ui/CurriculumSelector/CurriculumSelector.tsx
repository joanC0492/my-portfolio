"use client";

import { useEffect, useRef, useState } from "react";
import { FiChevronDown, FiDownload } from "react-icons/fi";
import { dataCurriculums } from "../../../_data";

export const CurriculumSelector = () => {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const closeOutside = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [open]);

  const focusAvailable = (index: number) => {
    const links = rootRef.current?.querySelectorAll<HTMLAnchorElement>("[data-cv-link]");
    if (!links?.length) return;
    links[(index + links.length) % links.length].focus();
  };

  const handleMenuKeyDown = (event: React.KeyboardEvent<HTMLUListElement>) => {
    const links = Array.from(rootRef.current?.querySelectorAll<HTMLAnchorElement>("[data-cv-link]") || []);
    const current = links.indexOf(document.activeElement as HTMLAnchorElement);
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      focusAvailable(current + (event.key === "ArrowDown" ? 1 : -1));
    } else if (event.key === "Home" || event.key === "End") {
      event.preventDefault();
      focusAvailable(event.key === "Home" ? 0 : links.length - 1);
    }
  };

  return (
    <div
      ref={rootRef}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setOpen(false);
      }}
      className="relative z-20 mt-6 inline-block w-full max-w-[240px] text-left"
    >
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={open}
        aria-controls="curriculum-options"
        onClick={() => setOpen((value) => !value)}
        onKeyDown={(event) => {
          if (!open && event.key === "ArrowDown") {
            event.preventDefault();
            setOpen(true);
            requestAnimationFrame(() => focusAvailable(0));
          }
        }}
        className="flex min-h-12 w-full items-center justify-center gap-2 border border-jc-blue-1 bg-white px-4 font-open-sans text-sm font-semibold text-jc-blue-1 transition-colors hover:bg-jc-blue-1 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-jc-blue-1 dark:border-white dark:bg-jc-gray-1 dark:text-white dark:hover:bg-jc-blue-1 motion-reduce:transition-none"
      >
        <FiDownload aria-hidden="true" /> Descargar CV <FiChevronDown aria-hidden="true" className={open ? "rotate-180" : ""} />
      </button>
      {open && (
        <ul
          id="curriculum-options"
          aria-label="Versiones del currículum"
          onKeyDown={handleMenuKeyDown}
          className="absolute left-0 right-0 top-full mt-2 overflow-hidden rounded-lg border border-jc-dark-4/20 bg-white p-1 shadow-xl dark:border-white/20 dark:bg-jc-gray-1"
        >
          {dataCurriculums.map((curriculum) => (
            <li key={curriculum.id}>
              {curriculum.href ? (
                <a
                  data-cv-link
                  href={curriculum.href}
                  download
                  onClick={() => {
                    triggerRef.current?.focus();
                    setOpen(false);
                  }}
                  className="block rounded px-3 py-2 text-sm text-jc-dark-5 hover:bg-jc-blue-1/10 focus-visible:bg-jc-blue-1/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-jc-blue-1 dark:text-white dark:hover:bg-white/10"
                >
                  {curriculum.label}
                </a>
              ) : (
                <span aria-disabled="true" className="block px-3 py-2 text-sm text-jc-dark-4 dark:text-jc-gray-2">
                  {curriculum.label} · PDF pendiente
                </span>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};
