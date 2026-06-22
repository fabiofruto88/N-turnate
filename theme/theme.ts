"use client"

import { createTheme } from "@mui/material/styles"

/**
 * PortGate design system.
 * Light mode only. Navy primary, emerald secondary, neutral surfaces.
 */
const navy = "#0A2540"
const emerald = "#00C896"
const surface = "#F7F8FA"

const theme = createTheme({
  cssVariables: true,
  palette: {
    mode: "light",
    primary: {
      main: navy,
      light: "#1B3A5C",
      dark: "#061829",
      contrastText: "#FFFFFF",
    },
    secondary: {
      main: emerald,
      light: "#33D4AC",
      dark: "#00A37B",
      contrastText: "#06231B",
    },
    background: {
      default: "#FFFFFF",
      paper: "#FFFFFF",
    },
    text: {
      primary: navy,
      secondary: "#54657A",
    },
    divider: "rgba(10, 37, 64, 0.1)",
    grey: {
      50: surface,
      100: "#EEF1F5",
    },
  },
  shape: {
    borderRadius: 14,
  },
  typography: {
    fontFamily: "var(--font-inter), system-ui, -apple-system, sans-serif",
    h1: { fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1.05 },
    h2: { fontWeight: 800, letterSpacing: "-0.02em", lineHeight: 1.1 },
    h3: { fontWeight: 700, letterSpacing: "-0.02em", lineHeight: 1.15 },
    h4: { fontWeight: 700, letterSpacing: "-0.01em" },
    h5: { fontWeight: 700 },
    h6: { fontWeight: 700 },
    subtitle1: { fontWeight: 600 },
    button: { fontWeight: 700, textTransform: "none", letterSpacing: 0 },
    body1: { lineHeight: 1.65 },
    body2: { lineHeight: 1.6 },
  },
  components: {
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: {
          borderRadius: 999,
          paddingInline: 24,
          paddingBlock: 11,
          fontSize: "0.95rem",
        },
        containedSecondary: {
          color: "#06231B",
          boxShadow: "0 8px 24px -8px rgba(0, 200, 150, 0.6)",
          "&:hover": { boxShadow: "0 12px 32px -8px rgba(0, 200, 150, 0.7)" },
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: { backgroundImage: "none" },
      },
    },
    MuiContainer: {
      defaultProps: { maxWidth: "lg" },
    },
    MuiChip: {
      styleOverrides: {
        root: { fontWeight: 600 },
      },
    },
  },
})

export default theme
