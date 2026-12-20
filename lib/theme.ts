export type Theme = "dark" | "light";

type ThemeClasses = {
  surface: string;
  card: string;
  text: string;
  secondary: string;
  muted: string;
  border: string;
  label: string;
  chip: string;
  underline: string;
};

export const themeClasses: Record<Theme, ThemeClasses> = {
  dark: {
    surface: "bg-dark-surface",
    card: "bg-dark-surface-container",
    text: "text-bone",
    secondary: "text-bone/60",
    muted: "text-muted-dark",
    border: "border-bone/15",
    label: "text-accent",
    chip: "border-bone/15 bg-dark-surface-container/60 text-bone",
    underline: "text-bone decoration-bone/40",
  },
  light: {
    surface: "bg-light-surface",
    card: "bg-light-surface",
    text: "text-ink",
    secondary: "text-ink/60",
    muted: "text-muted-light",
    border: "border-ink/15",
    label: "text-ink",
    chip: "border-ink/15 text-ink",
    underline: "text-ink decoration-ink/40",
  },
};

// The burnt-orange Contact section, which is neither dark nor light.
export const accentClasses = {
  section: "bg-accent-deep text-light-on-primary",
  text: "text-light-on-primary",
  secondary: "text-ink",
} as const;

// Translucent pill used by floating chrome: nav, availability tab, labels.
export const glassClasses =
  "border border-bone/15 bg-dark-surface-container/60 backdrop-blur-md";
