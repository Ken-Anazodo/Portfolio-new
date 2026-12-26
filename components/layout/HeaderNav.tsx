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
  const isCaseStudy = pathname.startsWith(caseStudyPathPrefix);
  const active = isCaseStudy ? caseStudyLinks : links;

  return (
    <>
      <MobileMenu links={active} contact={contact} />

      <div
        className={cn(
          glassClasses,
          "gap-lg px-lg py-xs pointer-events-auto flex items-center rounded-full max-md:hidden",
          // Case-study pages have four links, so the pill is tighter from 768px
          // to 1023px (the tablet export). The home page keeps its spacing.
          isCaseStudy && "max-lg:gap-md max-lg:px-md",
        )}
      >
        <ul
          className={cn(
            "gap-md text-mono-sm text-bone hidden items-center font-mono uppercase md:flex",
            isCaseStudy && "max-lg:gap-sm whitespace-nowrap",
          )}
        >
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
          className={cn(
            "tap-area-mobile relative",
            isCaseStudy &&
              "max-lg:gap-xs max-lg:px-sm shrink-0 whitespace-nowrap",
          )}
        >
          {contact.label}
        </Button>
      </div>
    </>
  );
}
