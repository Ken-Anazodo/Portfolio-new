import { SmartLink, type SmartLinkProps } from "@/components/ui/SmartLink";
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
  glass:
    "px-md py-xs text-mono-sm border-bone/15 bg-dark-surface-container/60 text-bone duration-link-wipe hover:border-accent border backdrop-blur-md transition-colors",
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
