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

    // Touch taps also fire a mouse event; only a real mouse should tilt.
    const handleMove = (event: PointerEvent) => {
      if (reducedMotion.matches || event.pointerType !== "mouse") return;

      const rect = tile.getBoundingClientRect();
      const x =
        (event.clientX - (rect.left + rect.width / 2)) / window.innerWidth;
      const y =
        (event.clientY - (rect.top + rect.height / 2)) / window.innerHeight;

      tile.style.transform = `perspective(800px) rotateY(${(x * TILT).toFixed(2)}deg) rotateX(${(-y * TILT).toFixed(2)}deg)`;
    };

    const root = document.documentElement;
    document.addEventListener("pointermove", handleMove);
    root.addEventListener("mouseleave", reset);
    reducedMotion.addEventListener("change", reset);

    return () => {
      document.removeEventListener("pointermove", handleMove);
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
