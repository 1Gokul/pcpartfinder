import { style } from "@vanilla-extract/css";
import { breakpoints, vars } from "../../styles/theme.css";

export const skipLinkStyle = style({
  position: "fixed",
  top: "1rem",
  left: "-9999px",
  zIndex: 1000,
  padding: "0.75rem 1rem",
  border: `3px solid ${vars.colour.primary}`,
  backgroundColor: vars.colour.bg,
  color: vars.colour.primary,
  fontWeight: 700,
  ":focus": {
    left: "1rem",
  },
});

export const layoutContainerStyle = style({
  display: "flex",
  flexDirection: "column",
  minHeight: "100dvh",
  width: "100%",
  maxWidth: "100%",
  padding: "0 1rem",
  margin: "0 auto",
  "@media": {
    [breakpoints.tablet]: {
      width: "90vw",
      maxWidth: "90vw",
      padding: 0,
    },
    [breakpoints.desktop]: {
      width: "85vw",
      maxWidth: "85vw",
    },
    [breakpoints.wide]: {
      width: "75rem",
      maxWidth: "80rem",
    },
  },
});

export const layoutBodyStyle = style({
  flex: 1,
  padding: "0 1rem 3rem",
  "@media": {
    [breakpoints.tablet]: {
      padding: "0 1.75rem 4rem",
    },
    [breakpoints.desktop]: {
      padding: "0 2rem 4rem",
    },
  },
});
