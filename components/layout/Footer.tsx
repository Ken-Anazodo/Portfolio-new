import { Fragment } from "react";

import { EditorialLink } from "@/components/ui/EditorialLink";
import { backToTopLink, site, socialLinks } from "@/data/site";
import { cn } from "@/lib/utils";

type FooterProps = {
  className?: string;
  /** Where "Back to top" goes; defaults to the home page's hero. */
  backToTopHref?: string;
};

export function Footer({
  className,
  backToTopHref = backToTopLink.href,
}: FooterProps) {
  return (
    <footer
      className={cn(
        // The accent focus outline is too faint on the orange Contact section.
        "gap-x-sm gap-y-md md:gap-md pt-lg md:pt-xl mt-md md:mt-xl border-bone/25 text-mono-sm text-light-on-primary [&_a:focus-visible]:outline-light-on-primary grid grid-cols-[1fr_auto] items-center border-t font-mono uppercase md:flex md:flex-wrap md:justify-between",
        className,
      )}
    >
      <ul className="gap-x-sm gap-y-md md:gap-md flex flex-wrap items-center max-md:col-span-2">
        {socialLinks.map((link, index) => (
          <Fragment key={link.label}>
            {index > 0 && <li aria-hidden="true">·</li>}
            <li>
              <EditorialLink href={link.href} className="tap-area-mobile">
                {link.label}
              </EditorialLink>
            </li>
          </Fragment>
        ))}
      </ul>

      <p>{site.copyright}</p>

      <EditorialLink
        href={backToTopHref}
        arrow="up"
        className="tap-area-down shrink-0"
      >
        <span className="md:hidden">{backToTopLink.shortLabel}</span>
        <span className="max-md:hidden">{backToTopLink.label}</span>
      </EditorialLink>
    </footer>
  );
}
