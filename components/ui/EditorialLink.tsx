import { SmartLink, type SmartLinkProps } from "@/components/ui/SmartLink";
import { themeClasses, type Theme } from "@/lib/theme";
import { cn } from "@/lib/utils";

type EditorialLinkProps = SmartLinkProps & {
  size?: "sm" | "md";
  /** `external` nudges up and right on hover; `down` and `up` stay still. */
  arrow?: "external" | "down" | "up" | "none";
  /** Adds a permanent underline in the theme's text colour. */
  underline?: Theme;
};

const sizeClasses = { sm: "text-mono-sm", md: "text-mono-md" };
const arrows = { external: "↗", down: "↓", up: "↑" };

export function EditorialLink({
  size = "sm",
  arrow = "none",
  underline,
  className,
  children,
  ...props
}: EditorialLinkProps) {
  return (
    <SmartLink
      className={cn(
        "editorial-link font-mono uppercase",
        sizeClasses[size],
        underline && [
          "underline underline-offset-4",
          themeClasses[underline].underline,
        ],
        className,
      )}
      {...props}
    >
      <span>{children}</span>
      {arrow !== "none" && (
        <span
          aria-hidden="true"
          className={cn(arrow === "external" && "arrow-nudge")}
        >
          {arrows[arrow]}
        </span>
      )}
    </SmartLink>
  );
}
