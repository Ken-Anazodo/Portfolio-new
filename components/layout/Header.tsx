import { HeaderNav } from "@/components/layout/HeaderNav";
import { SmartLink } from "@/components/ui/SmartLink";
import {
  caseStudyNavLinks,
  caseStudyPathPrefix,
  contactLink,
  homeLink,
  navLinks,
} from "@/data/site";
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

        <HeaderNav
          links={navLinks}
          caseStudyLinks={caseStudyNavLinks}
          caseStudyPathPrefix={caseStudyPathPrefix}
          contact={contactLink}
        />
      </nav>
    </header>
  );
}
