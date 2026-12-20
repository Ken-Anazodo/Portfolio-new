import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";

export type SmartLinkProps = Omit<ComponentPropsWithoutRef<"a">, "href"> & {
  href: string;
  /** Passed to `next/link`; ignored for other links. */
  prefetch?: boolean;
};

export function SmartLink({ href, prefetch, ...props }: SmartLinkProps) {
  if (href.startsWith("/")) {
    return <Link href={href} prefetch={prefetch} {...props} />;
  }

  if (href.startsWith("http")) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" {...props} />
    );
  }

  return <a href={href} {...props} />;
}
