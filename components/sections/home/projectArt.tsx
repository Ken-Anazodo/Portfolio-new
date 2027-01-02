import type { ProjectArt } from "@/components/ui/ProjectCard";
import type { ProjectId } from "@/data/projects";

export const projectArt: Record<ProjectId, ProjectArt> = {
  plateaumed: {
    art: { src: "/images/art/3d_cushion_tile_stethoscope_plateaumed.png", position: "left-[58%] md:left-[60%]" },
    cards: [
      "w-[276px] md:-rotate-2",
      "w-[280px] md:rotate-[1.5deg]",
      "w-[276px] md:-rotate-[1.5deg]",
    ],
    thread: {
      path: "M 720 0 C 780 260, 420 520, 720 900",
      node: { x: 628, y: 450 },
    },
  },
  "hiring-insights": {
    art: { src: "/images/art/image_5.png", position: "left-[34%] md:left-[40%]" },
    cards: [
      "w-[280px] md:-rotate-2",
      "w-[276px] md:rotate-2",
      "w-[280px] md:-rotate-[1.5deg]",
    ],
    thread: {
      path: "M 720 0 C 980 280, 560 620, 720 900",
      node: { x: 776, y: 440 },
    },
  },
  adjunqy: {
    art: { src: "/images/art/image_6.png", position: "left-[58%]" },
    cards: [
      "w-[280px] md:-rotate-[2.5deg]",
      "w-[276px] md:rotate-2",
      "w-[276px] md:-rotate-1",
    ],
    thread: {
      path: "M 720 0 C 440 300, 920 620, 720 900",
      node: { x: 670, y: 450 },
    },
  },
  "zodo-terminal": {
    art: { src: "/images/art/3d_cushion_tile_shopping_bag_zodo_terminal.png", position: "left-[34%] md:left-[40%]" },
    cards: [
      "w-[276px] md:-rotate-2",
      "w-[276px] md:rotate-[1.5deg]",
      "w-[280px] md:-rotate-2",
    ],
    thread: {
      path: "M 720 0 C 900 320, 500 580, 720 900",
      node: { x: 710, y: 450 },
    },
  },
  "beta-disney": {
    art: { src: "/images/art/image_7.png", position: "left-[58%] md:left-[60%]" },
    cards: [
      "w-[280px] md:-rotate-2",
      "w-[280px] md:rotate-2",
      "w-[276px] md:-rotate-[1.5deg]",
    ],
    thread: {
      path: "M 720 0 C 520 260, 880 620, 720 900",
      node: { x: 696, y: 450 },
    },
  },
  "headborn-studios": {
    art: { src: "/images/art/image_8.png", position: "left-[34%] md:left-[40%]" },
    cards: [
      "w-[280px] md:-rotate-2",
      "w-[280px] md:rotate-[1.5deg]",
      "w-[276px] md:-rotate-2",
    ],
    thread: {
      path: "M 720 0 C 960 240, 480 640, 720 900",
      node: { x: 720, y: 450 },
    },
  },
  "lumiere-couture": {
    art: { src: "/images/art/image_9.png", position: "left-[58%] md:left-[60%]" },
    cards: [
      "w-[280px] md:-rotate-2",
      "w-[280px] md:rotate-[1.5deg]",
      "w-[280px] md:-rotate-[1.5deg]",
    ],
    thread: {
      path: "M 720 0 C 560 280, 880 620, 720 900",
      node: { x: 720, y: 450 },
    },
  },
};
