import type { ProjectArt } from "@/components/ui/ProjectCard";
import type { ProjectId } from "@/data/projects";

export const projectArt: Record<ProjectId, ProjectArt> = {
  // Stethoscope
  plateaumed: {
    iconPlacement: "below",
    thread: {
      path: "M 720 0 C 780 260, 420 520, 720 900",
      node: { x: 628, y: 450 },
    },
    icon: (
      <>
        <path d="M18 10v16a12 12 0 0 0 24 0V10" />
        <path d="M30 38v8a10 10 0 0 0 20 0v-6" />
        <circle cx="50" cy="36" r="4" className="stroke-accent" />
      </>
    ),
  },
  // Magnifying glass
  "hiring-insights": {
    iconPlacement: "below",
    thread: {
      path: "M 720 0 C 980 280, 560 620, 720 900",
      node: { x: 776, y: 440 },
    },
    icon: (
      <>
        <circle cx="28" cy="28" r="16" />
        <path d="M40 40l14 14" className="stroke-accent" />
      </>
    ),
  },
  // Pen nib
  adjunqy: {
    iconPlacement: "beside",
    thread: {
      path: "M 720 0 C 440 300, 920 620, 720 900",
      node: { x: 670, y: 450 },
    },
    icon: (
      <>
        <path d="M14 50l10-28 24-12-12 24-22 16z" />
        <circle cx="34" cy="30" r="3" className="stroke-accent" />
      </>
    ),
  },
  // Shopping bag
  "zodo-terminal": {
    iconPlacement: "beside",
    thread: {
      path: "M 720 0 C 900 320, 500 580, 720 900",
      node: { x: 710, y: 450 },
    },
    icon: (
      <>
        <path d="M16 22h32l-3 30H19l-3-30z" />
        <path d="M24 22v-4a8 8 0 0 1 16 0v4" className="stroke-accent" />
      </>
    ),
  },
  // Price tag
  "beta-disney": {
    iconPlacement: "beside",
    thread: {
      path: "M 720 0 C 520 260, 880 620, 720 900",
      node: { x: 696, y: 450 },
    },
    icon: (
      <>
        <path d="M12 32l20-20h20v20L32 52 12 32z" />
        <circle cx="42" cy="22" r="3" className="stroke-accent" />
      </>
    ),
  },
  // Film frame
  "headborn-studios": {
    iconPlacement: "beside",
    thread: {
      path: "M 720 0 C 960 240, 480 640, 720 900",
      node: { x: 720, y: 450 },
    },
    icon: (
      <>
        <rect x="10" y="14" width="44" height="36" rx="4" />
        <path d="M18 14v36M46 14v36" className="stroke-accent" />
      </>
    ),
  },
  // Dress form
  "lumiere-couture": {
    iconPlacement: "beside",
    thread: {
      path: "M 720 0 C 560 280, 880 620, 720 900",
      node: { x: 720, y: 450 },
    },
    icon: (
      <>
        <path d="M24 12h16l-3 14 7 22H20l7-22-3-14z" />
        <path d="M32 48v8" className="stroke-accent" />
      </>
    ),
  },
};
