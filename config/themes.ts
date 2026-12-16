import type { CSSProperties } from "react";

export type ThemeMode = "light" | "dark";

export interface ThemeDefinition {
  id: string;
  name: string;
  mode: ThemeMode;
  colors: {
    canvas: string;
    surface: string;
    surfaceAlt: string;
    surfaceSubtle: string;
    ink: string;
    textSecondary: string;
    textMuted: string;
    border: string;
    borderMuted: string;
    shadow: string;
    accentPrimary: string;
    accentPrimaryHover: string;
    accentPrimaryText: string;
    accentHighlight: string;
    accentCyan: string;
    accentCyanSoft: string;
    accentMintSoft: string;
    accentVioletSoft: string;
    accentWarmSoft: string;
    accentRoseSoft: string;
    accentEmerald: string;
    accentRose: string;
    codeBg: string;
    codeHeaderBg: string;
  };
  borders: {
    width: string;
    radiusCard: string;
    radiusButton: string;
    radiusPill: string;
  };
  shadows: {
    sm: string;
    md: string;
    lg: string;
  };
  patterns: {
    gridBoxes: CSSProperties;
    dotMatrix: CSSProperties;
  };
}

export const lightNeoBrutalTheme: ThemeDefinition = {
  id: "light-neo-brutal",
  name: "Professional Light Neo-Brutalism",
  mode: "light",
  colors: {
    canvas: "#f8f7f4",
    surface: "#ffffff",
    surfaceAlt: "#f1efe9",
    surfaceSubtle: "#f4f2ec",
    ink: "#111827",
    textSecondary: "#334155",
    textMuted: "#64748b",
    border: "#111827",
    borderMuted: "#d6d3cd",
    shadow: "#111827",
    accentPrimary: "#2563eb",
    accentPrimaryHover: "#1d4ed8",
    accentPrimaryText: "#ffffff",
    accentHighlight: "#fde047",
    accentCyan: "#06b6d4",
    accentCyanSoft: "#cffafe",
    accentMintSoft: "#a7f3d0",
    accentVioletSoft: "#ddd6fe",
    accentWarmSoft: "#fef08a",
    accentRoseSoft: "#fecdd3",
    accentEmerald: "#059669",
    accentRose: "#e11d48",
    codeBg: "#0f172a",
    codeHeaderBg: "#1e293b",
  },
  borders: {
    width: "2px",
    radiusCard: "16px",
    radiusButton: "12px",
    radiusPill: "9999px",
  },
  shadows: {
    sm: "2px 2px 0px #111827",
    md: "4px 4px 0px #111827",
    lg: "6px 6px 0px #111827",
  },
  patterns: {
    gridBoxes: {
      backgroundImage: `
        linear-gradient(to right, rgba(17, 24, 39, 0.055) 1px, transparent 1px),
        linear-gradient(to bottom, rgba(17, 24, 39, 0.055) 1px, transparent 1px)
      `,
      backgroundSize: "32px 32px",
    },
    dotMatrix: {
      backgroundImage:
        "radial-gradient(circle, rgba(17, 24, 39, 0.12) 1px, transparent 1px)",
      backgroundSize: "22px 22px",
    },
  },
};

/**
 * Multi-theme registry.
 * Add new ThemeDefinition entries here in the future and switch via
 * NEXT_PUBLIC_THEME or `data-theme`.
 */
export const THEMES: Record<string, ThemeDefinition> = {
  [lightNeoBrutalTheme.id]: lightNeoBrutalTheme,
};

export const DEFAULT_THEME_ID = lightNeoBrutalTheme.id;

export function getActiveTheme(requestedId?: string): ThemeDefinition {
  const id = requestedId || process.env.NEXT_PUBLIC_THEME || DEFAULT_THEME_ID;
  return THEMES[id] ?? lightNeoBrutalTheme;
}

export function themeToCssVars(t: ThemeDefinition): Record<string, string> {
  return {
    "--bg-canvas": t.colors.canvas,
    "--bg-surface": t.colors.surface,
    "--bg-surface-alt": t.colors.surfaceAlt,
    "--bg-surface-subtle": t.colors.surfaceSubtle,
    "--text-primary": t.colors.ink,
    "--text-secondary": t.colors.textSecondary,
    "--text-muted": t.colors.textMuted,
    "--border-ink": t.colors.border,
    "--border-muted": t.colors.borderMuted,
    "--shadow-ink": t.colors.shadow,
    "--accent-primary": t.colors.accentPrimary,
    "--accent-primary-hover": t.colors.accentPrimaryHover,
    "--accent-primary-text": t.colors.accentPrimaryText,
    "--accent-highlight": t.colors.accentHighlight,
    "--accent-cyan": t.colors.accentCyan,
    "--accent-cyan-soft": t.colors.accentCyanSoft,
    "--accent-mint-soft": t.colors.accentMintSoft,
    "--accent-violet-soft": t.colors.accentVioletSoft,
    "--accent-warm-soft": t.colors.accentWarmSoft,
    "--accent-rose-soft": t.colors.accentRoseSoft,
    "--accent-emerald": t.colors.accentEmerald,
    "--accent-rose": t.colors.accentRose,
    "--code-bg": t.colors.codeBg,
    "--code-header-bg": t.colors.codeHeaderBg,
    "--border-width": t.borders.width,
    "--radius-card": t.borders.radiusCard,
    "--radius-button": t.borders.radiusButton,
    "--radius-pill": t.borders.radiusPill,
    "--shadow-sm": t.shadows.sm,
    "--shadow-md": t.shadows.md,
    "--shadow-lg": t.shadows.lg,
  };
}
