import { SmartLink } from "@/components/ui/SmartLink";
import { contactLink, site } from "@/data/site";
import { glassClasses } from "@/lib/theme";
import { cn } from "@/lib/utils";

export function AvailabilityTab() {
  return (
    <aside
      aria-label="Availability status"
      className="right-sm fixed top-1/2 z-40 hidden -translate-y-1/2 items-center lg:flex"
    >
      {/* Physical padding: px/py would rotate with the vertical writing mode. */}
      <SmartLink
        href={contactLink.href}
        className={cn(
          glassClasses,
          "gap-sm pt-md pr-sm pb-md pl-sm text-mono-sm text-bone duration-link-wipe hover:border-accent flex rotate-180 items-center rounded-full font-mono uppercase transition-colors [writing-mode:vertical-rl]",
        )}
      >
        <span
          aria-hidden="true"
          className="bg-accent h-2 w-2 rounded-full motion-safe:animate-pulse"
        />
        <span>{site.availability}</span>
      </SmartLink>
    </aside>
  );
}
