"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/Button";
import { SmartLink } from "@/components/ui/SmartLink";
import { StatusDot } from "@/components/ui/StatusDot";
import { homeLink, mobileMenu, site, type NavLink } from "@/data/site";
import { glassClasses } from "@/lib/theme";
import { cn } from "@/lib/utils";

type MobileMenuProps = {
  links: readonly NavLink[];
  contact: NavLink;
};

const overlayId = "mobile-menu-overlay";
const focusable = "a[href], button:not([disabled])";

export function MobileMenu({ links, contact }: MobileMenuProps) {
  const [open, setOpen] = useState(false);
  const openButton = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const overlay = useRef<HTMLDivElement>(null);

  const close = useCallback(() => setOpen(false), []);

  // Escape closes, Tab stays inside the overlay.
  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        close();
        return;
      }
      if (event.key !== "Tab" || !overlay.current) return;

      const items = overlay.current.querySelectorAll<HTMLElement>(focusable);
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, close]);

  // Lock page scroll while open, and move focus in and back out.
  useEffect(() => {
    if (!open) return;

    const trigger = openButton.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButton.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      trigger?.focus();
    };
  }, [open]);

  // The overlay is mobile only: close it if the window grows past `md`.
  useEffect(() => {
    const query = window.matchMedia("(min-width: 768px)");
    const onChange = (event: MediaQueryListEvent) => {
      if (event.matches) close();
    };
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, [close]);

  const pill = cn(
    glassClasses,
    "px-md py-xs text-mono-sm text-bone pointer-events-auto tap-area-mobile relative rounded-full font-mono uppercase",
  );

  return (
    <>
      <button
        ref={openButton}
        type="button"
        aria-expanded={open}
        aria-controls={overlayId}
        onClick={() => setOpen(true)}
        className={cn(pill, "md:hidden")}
      >
        {mobileMenu.openLabel}
      </button>

      <div
        ref={overlay}
        id={overlayId}
        role="dialog"
        aria-modal="true"
        aria-label={mobileMenu.dialogLabel}
        className={cn(
          "bg-dark-surface text-bone px-md py-md pointer-events-auto fixed inset-0 z-50 flex-col justify-between md:hidden",
          open ? "flex" : "hidden",
        )}
      >
        <div className="flex items-center justify-between">
          <span className="font-display text-headline-md uppercase">
            {homeLink.label}
          </span>
          <button
            ref={closeButton}
            type="button"
            onClick={close}
            className={cn(pill, "bg-transparent backdrop-blur-none")}
          >
            {mobileMenu.closeLabel}
          </button>
        </div>

        <ul className="gap-md my-auto flex flex-col">
          {links.map((link) => (
            <li key={link.href}>
              <SmartLink
                href={link.href}
                onClick={close}
                className="font-display text-display-section-mobile [font-size:min(var(--text-display-section-mobile),calc((100vw-2rem)/6.4))] hover:text-accent duration-link-wipe block uppercase transition-colors motion-reduce:transition-none"
              >
                {link.shortLabel ?? link.label}
              </SmartLink>
            </li>
          ))}
        </ul>

        <div className="gap-md pb-md flex flex-col">
          <p className="gap-sm text-mono-sm text-muted-dark flex items-center font-mono uppercase">
            <StatusDot className="motion-safe:animate-pulse" />
            {site.availability}
          </p>
          <Button
            href={contact.href}
            onClick={close}
            className="w-full justify-center"
          >
            {contact.label} <span aria-hidden="true">↗</span>
          </Button>
        </div>
      </div>
    </>
  );
}
