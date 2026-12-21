import { Fragment } from "react";

import { MobileMenu } from "@/components/layout/MobileMenu";
import { Button } from "@/components/ui/Button";
import { EditorialLink } from "@/components/ui/EditorialLink";
import { SmartLink } from "@/components/ui/SmartLink";
import { contactLink, homeLink, navLinks } from "@/data/site";
import { glassClasses } from "@/lib/theme";
import { cn } from "@/lib/utils";

export function Header() {
  return (
    <header className="px-md md:px-margin py-md pointer-events-none fixed top-0 right-0 left-0 z-50">
      <nav
        aria-label="Primary navigation"
        className="gap-gutter flex items-center justify-between"
      >
        <SmartLink
          href={homeLink.href}
          className={cn(
            glassClasses,
            "px-md py-xs font-display text-headline-md text-bone pointer-events-auto rounded-full tracking-tight uppercase",
          )}
        >
          {homeLink.label}
        </SmartLink>

        <MobileMenu links={navLinks} contact={contactLink} />

        <div
          className={cn(
            glassClasses,
            "gap-lg px-lg py-xs pointer-events-auto flex items-center rounded-full max-md:hidden",
          )}
        >
          <ul className="gap-md text-mono-sm text-bone hidden items-center font-mono uppercase md:flex">
            {navLinks.map((link, index) => (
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
            href={contactLink.href}
            className="tap-area-mobile relative"
          >
            {contactLink.label}
          </Button>
        </div>
      </nav>
    </header>
  );
}
