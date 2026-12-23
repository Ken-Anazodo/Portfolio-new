import type { Theme } from "@/lib/theme";

export type BadgeVariant =
  | "accent-tint"
  | "ink-tint"
  | "outline"
  | "solid"
  | "accent-text"
  | "ink-text"
  | "muted-text";

/** What a mockup card shows under its header. */
export type MockupBody =
  | {
      kind: "text";
      text: string;
      /** Balance the line breaks on tablet widths only. */
      balanceOnTablet?: boolean;
    }
  | { kind: "code"; text: string }
  | { kind: "chart" };

export type ProjectMockup = {
  title: string;
  /** The mobile design shows two of the three mockups. */
  hideOnMobile?: true;
  badge: { label: string; variant: BadgeVariant };
  body: MockupBody;
};

export type Project = {
  id: string;
  theme: Theme;
  category: string;
  tagline: string;
  title: string;
  /** The title is too long for the default giant size, so it scales with the viewport. */
  fitTitle?: true;
  mockups: readonly ProjectMockup[];
  stack: readonly string[];
  /** `prefetch: false` for an internal page that isn't built yet. */
  link: { label: string; href: string; prefetch?: false };
};
