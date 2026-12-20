import { Fragment } from "react";

import { EditorialLink } from "@/components/ui/EditorialLink";
import { backToTopLink, site, socialLinks } from "@/data/site";
import { cn } from "@/lib/utils";

type FooterProps = {
  className?: string;
};

export function Footer({ className }: FooterProps) {
  return (
    <footer
      className={cn(
        // The accent focus outline is too faint on the orange Contact section.
        "gap-md pt-xl mt-xl border-bone/25 text-mono-sm text-light-on-primary [&_a:focus-visible]:outline-light-on-primary flex flex-wrap items-center justify-between border-t font-mono uppercase",
        className,
      )}
    >
      <ul className="gap-md flex flex-wrap items-center">
        {socialLinks.map((link, index) => (
          <Fragment key={link.label}>
            {index > 0 && <li aria-hidden="true">·</li>}
            <li>
              <EditorialLink href={link.href}>{link.label}</EditorialLink>
            </li>
          </Fragment>
        ))}
      </ul>

      <p>{site.copyright}</p>

      <EditorialLink href={backToTopLink.href} arrow="up">
        {backToTopLink.label}
      </EditorialLink>
    </footer>
  );
}
