/**
 * Centralized color tokens. Import these instead of hardcoding hex values
 * anywhere in the app.
 */
export const colorTokens = {
  primary: "#1F5D42",
  primaryDark: "#164633",
  primaryLight: "#2E7D57",
  sage: "#A8C5B5",
  mint: "#E8F3EC",
  background: "#F8FAF8",
  surface: "#FFFFFF",
  textPrimary: "#1F2933",
  textSecondary: "#4B5563",
  textMuted: "#6B7280",
  border: "#D9E5DE",
  white: "#FFFFFF",
} as const;

export type ColorToken = keyof typeof colorTokens;