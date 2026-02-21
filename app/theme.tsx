import { createTheme } from "@mui/material/styles";

export const BRAND = {
  bg: "#0B1220",
  surface: "#0F1A2E",
  text: "#E6EEF9",
  muted: "#A6B3C8",
  divider: "rgba(230, 238, 249, 0.08)",
  accent: "#5BA7FF",
  glow: "#22D3EE",
};

export const theme = createTheme({
  palette: {
    mode: "dark",
    background: {
      default: BRAND.bg,
      paper: BRAND.surface,
    },
    primary: { main: BRAND.accent },
    text: { primary: BRAND.text, secondary: BRAND.muted },
    divider: BRAND.divider,
  },
  shape: { borderRadius: 18 },
  typography: {
    fontFamily:
      "Inter, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif",
    h1: { fontWeight: 850, letterSpacing: -1.2 },
    h2: { fontWeight: 800, letterSpacing: -0.6 },
    h3: { fontWeight: 750 },
    button: { textTransform: "none", fontWeight: 700 },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        html: { scrollBehavior: "smooth" },
        body: { backgroundColor: BRAND.bg },
        a: { color: "inherit", textDecoration: "none" },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          border: BRAND.divider ? `1px solid ${BRAND.divider}` : undefined,
          backgroundImage: "none",
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: { borderRadius: 14, paddingInline: 16, paddingBlock: 10 },
      },
    },
    MuiChip: { styleOverrides: { root: { borderRadius: 999 } } },
  },
});
