import { SmartLink } from "@/components/ui/SmartLink";
import { StatusDot } from "@/components/ui/StatusDot";
import { contactLink } from "@/data/site";
import { glassClasses } from "@/lib/theme";
import { cn } from "@/lib/utils";

// Fixed "Get in touch" pill at the bottom of the screen, mobile only.
export function MobileContactPill() {
  return (
    <div className="bottom-md pointer-events-none fixed left-1/2 z-40 -translate-x-1/2 md:hidden">
      <SmartLink
        href={contactLink.href}
        className={cn(
          glassClasses,
          "gap-sm px-lg py-sm text-mono-sm text-bone pointer-events-auto inline-flex min-h-11 items-center rounded-full font-mono whitespace-nowrap uppercase",
        )}
      >
        <StatusDot className="motion-safe:animate-pulse" />
        <span>{contactLink.label}</span>
        <span aria-hidden="true">↗</span>
      </SmartLink>
    </div>
  );
}
