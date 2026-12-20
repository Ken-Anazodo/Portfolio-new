"use client";

import { useEffect, useRef, type ReactNode } from "react";

import { cn } from "@/lib/utils";

type HeroTileProps = {
  children: ReactNode;
  className?: string;
};

// Degrees of tilt per viewport width or height between cursor and tile.
const TILT = 14;

export function HeroTile({ children, className }: HeroTileProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tile = ref.current;
    if (!tile) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const reset = () => {
      tile.style.transform = "";
    };

    const handleMove = (event: MouseEvent) => {
      if (reducedMotion.matches) return;

      const rect = tile.getBoundingClientRect();
      const x =
        (event.clientX - (rect.left + rect.width / 2)) / window.innerWidth;
      const y =
        (event.clientY - (rect.top + rect.height / 2)) / window.innerHeight;

      tile.style.transform = `perspective(800px) rotateY(${(x * TILT).toFixed(2)}deg) rotateX(${(-y * TILT).toFixed(2)}deg)`;
    };

    const root = document.documentElement;
    document.addEventListener("mousemove", handleMove);
    root.addEventListener("mouseleave", reset);
    reducedMotion.addEventListener("change", reset);

    return () => {
      document.removeEventListener("mousemove", handleMove);
      root.removeEventListener("mouseleave", reset);
      reducedMotion.removeEventListener("change", reset);
      reset();
    };
  }, []);

  return (
    <div
      ref={ref}
      className={cn(
        "duration-editorial-reveal ease-editorial-reveal transition-transform motion-reduce:transition-none",
        className,
      )}
    >
      {children}
    </div>
  );
}
