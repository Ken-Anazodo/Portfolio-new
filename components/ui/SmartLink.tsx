import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";

export type SmartLinkProps = Omit<ComponentPropsWithoutRef<"a">, "href"> & {
  href: string;
};

export function SmartLink({ href, ...props }: SmartLinkProps) {
  if (href.startsWith("/")) {
    return <Link href={href} {...props} />;
  }

  if (href.startsWith("http")) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" {...props} />
    );
  }

  return <a href={href} {...props} />;
}
