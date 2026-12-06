import type { CSSProperties } from "react";

export type ThemeKey =
  | "anodized-architect"
  | "midnight-glazing"
  | "warm-reforma";

export type ColorMode = "light" | "dark";

export interface ThemePreset {
  id: ThemeKey;
  label: string;
  isDark: boolean;
  textureClass: string;
  cssVars: {
    "--surface": string;
    "--surface-elevated": string;
    "--surface-contrast": string;
    "--surface-contrast-elevated": string;
    "--ink": string;
    "--ink-muted": string;
    "--ink-contrast": string;
    "--ink-contrast-muted": string;
    "--accent": string;
    "--accent-hover": string;
    "--accent-ink": string;
    "--accent-on-surface": string;
    "--accent-on-contrast": string;
    "--border-hairline": string;
    "--border-contrast": string;
    "--font-display": string;
    "--font-body": string;
    "--font-mono": string;
    "--radius-card": string;
    "--radius-btn": string;
  };
}

export const THEME_PRESETS: Record<ThemeKey, ThemePreset> = {
  "anodized-architect": {
    id: "anodized-architect",
    label: "Anodized Architect",
    isDark: false,
    textureClass: "texture-grid-light",
    cssVars: {
      "--surface": "#F5F5F4",
      "--surface-elevated": "#FFFFFF",
      "--surface-contrast": "#18181B",
      "--surface-contrast-elevated": "#222227",
      "--ink": "#18181B",
      "--ink-muted": "#52525B",
      "--ink-contrast": "#FAFAFA",
      "--ink-contrast-muted": "#A1A1AA",
      "--accent": "#B45309",
      "--accent-hover": "#92400E",
      "--accent-ink": "#FFFFFF",
      "--accent-on-surface": "#B45309",
      "--accent-on-contrast": "#F59E0B",
      "--border-hairline": "rgba(24, 24, 27, 0.12)",
      "--border-contrast": "rgba(250, 250, 250, 0.14)",
      "--font-display": "'Space Grotesk', system-ui, sans-serif",
      "--font-body": "'Plus Jakarta Sans', system-ui, sans-serif",
      "--font-mono": "'JetBrains Mono', ui-monospace, monospace",
      "--radius-card": "2px",
      "--radius-btn": "2px",
    },
  },
  "midnight-glazing": {
    id: "midnight-glazing",
    label: "Midnight Glazing",
    isDark: true,
    textureClass: "texture-grid-dark",
    cssVars: {
      "--surface": "#09090B",
      "--surface-elevated": "#121216",
      "--surface-contrast": "#111115",
      "--surface-contrast-elevated": "#1B1B22",
      "--ink": "#E4E4E7",
      "--ink-muted": "#94A3B8",
      "--ink-contrast": "#F4F4F5",
      "--ink-contrast-muted": "#94A3B8",
      "--accent": "#0284C7",
      "--accent-hover": "#0369A1",
      "--accent-ink": "#FFFFFF",
      "--accent-on-surface": "#38BDF8",
      "--accent-on-contrast": "#38BDF8",
      "--border-hairline": "rgba(228, 228, 231, 0.12)",
      "--border-contrast": "rgba(228, 228, 231, 0.14)",
      "--font-display": "'Space Grotesk', system-ui, sans-serif",
      "--font-body": "'Plus Jakarta Sans', system-ui, sans-serif",
      "--font-mono": "'JetBrains Mono', ui-monospace, monospace",
      "--radius-card": "0px",
      "--radius-btn": "0px",
    },
  },
  "warm-reforma": {
    id: "warm-reforma",
    label: "Warm Reforma",
    isDark: false,
    textureClass: "texture-dots-warm",
    cssVars: {
      "--surface": "#FAF8F5",
      "--surface-elevated": "#FFFFFF",
      "--surface-contrast": "#1C2621",
      "--surface-contrast-elevated": "#26332C",
      "--ink": "#1C2621",
      "--ink-muted": "#57534E",
      "--ink-contrast": "#FAF8F5",
      "--ink-contrast-muted": "#D6D3D1",
      "--accent": "#C2410C",
      "--accent-hover": "#9A3412",
      "--accent-ink": "#FFFFFF",
      "--accent-on-surface": "#C2410C",
      "--accent-on-contrast": "#FB923C",
      "--border-hairline": "rgba(28, 38, 33, 0.12)",
      "--border-contrast": "rgba(250, 248, 245, 0.15)",
      "--font-display": "'Space Grotesk', system-ui, sans-serif",
      "--font-body": "'Plus Jakarta Sans', system-ui, sans-serif",
      "--font-mono": "'JetBrains Mono', ui-monospace, monospace",
      "--radius-card": "2px",
      "--radius-btn": "2px",
    },
  },
};

export function isValidThemeKey(value: string | null): value is ThemeKey {
  return (
    value === "anodized-architect" ||
    value === "midnight-glazing" ||
    value === "warm-reforma"
  );
}

export function getThemeStyle(themeKey: ThemeKey): CSSProperties {
  return THEME_PRESETS[themeKey].cssVars as unknown as CSSProperties;
}

export function getResolvedTheme(
  themeKey: ThemeKey,
  mode: ColorMode
): { style: CSSProperties; textureClass: string; isDark: boolean } {
  const preset = THEME_PRESETS[themeKey];
  const wantDark = mode === "dark";

  if (wantDark === preset.isDark) {
    return {
      style: preset.cssVars as unknown as CSSProperties,
      textureClass: preset.textureClass,
      isDark: preset.isDark,
    };
  }

  if (wantDark) {
    return {
      style: {
        ...preset.cssVars,
        "--surface": "#0B1120",
        "--surface-elevated": "#131C31",
        "--surface-contrast": "#070B14",
        "--surface-contrast-elevated": "#18233C",
        "--ink": "#F8FAFC",
        "--ink-muted": "#94A3B8",
        "--ink-contrast": "#F8FAFC",
        "--ink-contrast-muted": "#CBD5E1",
        "--accent-on-surface":
          themeKey === "warm-reforma" ? "#FB923C" : "#60A5FA",
        "--border-hairline": "rgba(248, 250, 252, 0.14)",
        "--border-contrast": "rgba(248, 250, 252, 0.14)",
      } as unknown as CSSProperties,
      textureClass: "texture-grid-dark",
      isDark: true,
    };
  }

  return {
    style: {
      ...preset.cssVars,
      "--surface": "#F5F5F4",
      "--surface-elevated": "#FFFFFF",
      "--surface-contrast": "#18181B",
      "--surface-contrast-elevated": "#222227",
      "--ink": "#18181B",
      "--ink-muted": "#52525B",
      "--ink-contrast": "#FAFAFA",
      "--ink-contrast-muted": "#A1A1AA",
      "--accent-on-surface": "#1D4ED8",
      "--border-hairline": "rgba(24, 24, 27, 0.12)",
      "--border-contrast": "rgba(250, 250, 250, 0.14)",
    } as unknown as CSSProperties,
    textureClass: "texture-grid-light",
    isDark: false,
  };
}
