"use client";

import { Fragment } from "react";
import { usePathname } from "next/navigation";

import { MobileMenu } from "@/components/layout/MobileMenu";
import { Button } from "@/components/ui/Button";
import { EditorialLink } from "@/components/ui/EditorialLink";
import type { NavLink } from "@/data/site";
import { glassClasses } from "@/lib/theme";
import { cn } from "@/lib/utils";

type HeaderNavProps = {
  links: readonly NavLink[];
  /** Used instead of `links` on paths that start with `caseStudyPathPrefix`. */
  caseStudyLinks: readonly NavLink[];
  caseStudyPathPrefix: string;
  contact: NavLink;
};

/** The header's links: the site nav, or the case-study nav under `/work/`. */
export function HeaderNav({
  links,
  caseStudyLinks,
  caseStudyPathPrefix,
  contact,
}: HeaderNavProps) {
  const pathname = usePathname();
  const active = pathname.startsWith(caseStudyPathPrefix)
    ? caseStudyLinks
    : links;

  return (
    <>
      <MobileMenu links={active} contact={contact} />

      <div
        className={cn(
          glassClasses,
          "gap-lg px-lg py-xs pointer-events-auto flex items-center rounded-full max-md:hidden",
        )}
      >
        <ul className="gap-md text-mono-sm text-bone hidden items-center font-mono uppercase md:flex">
          {active.map((link, index) => (
            <Fragment key={link.href}>
              {index > 0 && (
                <li aria-hidden="true" className="text-muted-dark">
                  ·
                </li>
              )}
              <li>
                <EditorialLink
                  href={link.href}
                  className="duration-link-wipe hover:text-accent tap-area-mobile transition-colors"
                >
                  {link.label}
                </EditorialLink>
              </li>
            </Fragment>
          ))}
        </ul>

        <Button
          variant="glass"
          href={contact.href}
          className="tap-area-mobile relative"
        >
          {contact.label}
        </Button>
      </div>
    </>
  );
}
