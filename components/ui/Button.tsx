import { SmartLink, type SmartLinkProps } from "@/components/ui/SmartLink";
import { glassClasses } from "@/lib/theme";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "bone" | "glass";

type ButtonProps = SmartLinkProps & {
  variant?: ButtonVariant;
};

const scaleUp =
  "px-lg py-md text-mono-md duration-editorial-reveal ease-editorial-reveal transition-transform hover:scale-[1.02] motion-reduce:transition-none";

const variantClasses: Record<ButtonVariant, string> = {
  primary: cn("bg-accent-deep text-light-on-primary", scaleUp),
  bone: cn("bg-bone text-ink", scaleUp),
  glass: cn(
    glassClasses,
    "px-md py-xs text-mono-sm text-bone duration-link-wipe transition-colors hover:border-accent",
  ),
};

export function Button({
  variant = "primary",
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <SmartLink
      className={cn(
        "group gap-sm inline-flex items-center rounded-full font-mono uppercase",
        variantClasses[variant],
        className,
      )}
      {...props}
    >
      <span>{children}</span>
      {variant !== "primary" && (
        <span
          aria-hidden="true"
          className="duration-link-wipe inline-block transition-transform group-hover:translate-x-[3px] group-hover:-translate-y-[3px] motion-reduce:transition-none"
        >
          ↗
        </span>
      )}
    </SmartLink>
  );
}
