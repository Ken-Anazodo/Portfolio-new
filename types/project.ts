import type { Theme } from "@/lib/theme";

export type BadgeVariant =
  | "accent-tint"
  | "ink-tint"
  | "outline"
  | "solid"
  | "accent-text"
  | "ink-text"
  | "muted-text";

/** A run of text inside a snapshot line. A plain string inherits the line's style. */
export type SnapshotSpan =
  | string
  | {
      text: string;
      bold?: true;
      mono?: true;
      /** `strong` is full-strength text inside a muted line. */
      tone?: "strong" | "muted";
    };

/** One piece of a snapshot card's body. Everything but text is a decorative sketch. */
export type SnapshotBlock =
  | {
      kind: "line";
      spans: readonly SnapshotSpan[];
      muted?: true;
      bold?: true;
      /** `small` is 13px, `code` is 12px mono, `compact` is 13px on 18px. */
      size?: "small" | "code" | "compact";
      /** Lets long unbroken strings such as file names wrap anywhere. */
      breakAll?: true;
    }
  | { kind: "group"; blocks: readonly SnapshotBlock[] }
  | { kind: "tags"; tags: readonly string[]; action?: string }
  | { kind: "progress" }
  | { kind: "week"; days: readonly string[]; active: number }
  | {
      kind: "bars";
      rows: readonly { label: string; value: "full" | "most" | "half" }[];
    }
  | { kind: "stepper"; value: number }
  | { kind: "detail-stepper"; label: string; value: number }
  | { kind: "media" }
  | { kind: "dots" }
  | { kind: "toggle"; label: string }
  | { kind: "fields" };

/** A small "product snapshot" card: what the product does, in one glance. */
export type Snapshot = {
  title: string;
  /** `dark` keeps the card dark on a light panel. */
  tone?: "dark";
  /** Space between the body's blocks. */
  gap: "xs" | "sm" | "bars";
  blocks: readonly SnapshotBlock[];
  /** `quiet` drops the accent dot and mutes the label. */
  status: { label: string; quiet?: true };
};

export type Project = {
  id: string;
  theme: Theme;
  category: string;
  tagline: string;
  title: string;
  /** The title is too long for the default giant size, so it scales with the viewport. */
  fitTitle?: true;
  snapshots: readonly [Snapshot, Snapshot, Snapshot];
  stack: readonly string[];
  /** `prefetch: false` for an internal page that isn't built yet. */
  link: { label: string; href: string; prefetch?: false };
};
