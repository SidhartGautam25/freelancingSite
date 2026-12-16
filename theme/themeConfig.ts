import {
  DEFAULT_THEME_ID,
  THEMES,
  getActiveTheme,
  themeToCssVars,
  type ThemeDefinition,
  type ThemeMode,
} from "@/config/themes";

export {
  DEFAULT_THEME_ID,
  THEMES,
  getActiveTheme,
  themeToCssVars,
  type ThemeDefinition,
  type ThemeMode,
};

export const activeTheme = getActiveTheme();

/**
 * Semantic theme helpers for light Neo-Brutalist sections and accent rotation.
 */
export const theme = {
  id: activeTheme.id,
  mode: activeTheme.mode,
  colors: activeTheme.colors,
  borders: activeTheme.borders,
  shadows: activeTheme.shadows,
  patterns: activeTheme.patterns,

  accents: {
    cyan: "bg-[#cffafe] text-[#0e7490]",
    violet: "bg-[#ddd6fe] text-[#5b21b6]",
    mint: "bg-[#a7f3d0] text-[#065f46]",
    yellow: "bg-[#fef08a] text-[#854d0e]",
    rose: "bg-[#fecdd3] text-[#9f1239]",
    cobalt: "bg-[#dbeafe] text-[#1e40af]",
  },

  cardTopBars: [
    "bg-[#06b6d4]",
    "bg-[#8b5cf6]",
    "bg-[#10b981]",
    "bg-[#f59e0b]",
    "bg-[#ec4899]",
    "bg-[#2563eb]",
  ],

  sections: {
    hero: {
      badgeText: "Engineering & Product Studio",
    },
    services: {
      badgeText: "Engineering & Strategic Capabilities",
    },
    blog: {
      badgeText: "Technical Publications",
    },
    techStack: {
      badgeText: "Technologies We Master",
    },
    packages: {
      badgeText: "Transparent Pricing & Services",
    },
    projects: {
      badgeText: "Case Studies & Deliveries",
    },
  },
} as const;
