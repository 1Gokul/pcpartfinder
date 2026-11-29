import { style } from "@vanilla-extract/css";
import { breakpoints, vars } from "../../styles/theme.css";

export const browseHeadingStyle = style({
  fontSize: "2.25rem",
  lineHeight: "2.25rem",
  letterSpacing: -0.75,
  fontWeight: 800,
  color: vars.colour.primary,
  "@media": {
    [breakpoints.tablet]: {
      fontSize: "3rem",
      lineHeight: "3rem",
    },
  },
});

export const categoryGridStyle = style({
  display: "grid",
  gridTemplateColumns: "1fr",
  gap: "1rem",
  margin: 0,
  padding: 0,
  listStyle: "none",
  "@media": {
    [breakpoints.tablet]: {
      gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
    },
    [breakpoints.desktop]: {
      gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
    },
  },
});

export const categoryItemStyle = style({
  display: "flex",
});

export const categoryCardStyle = style({
  display: "flex",
  flex: 1,
  width: "100%",
  // 8rem of content plus vertical padding and borders, since box-sizing is border-box.
  minHeight: "calc(8rem + 2.5rem + 6px)",
  flexDirection: "column",
  justifyContent: "space-between",
  border: `3px solid ${vars.colour.primary}`,
  backgroundColor: vars.colour.inputBg,
  boxShadow: `0.45rem 0.45rem 0 ${vars.colour.shadow}`,
  padding: "1.25rem",
  ":hover": {
    transform: "translate(-2px, -2px)",
    boxShadow: `0.6rem 0.6rem 0 ${vars.colour.shadow}`,
    backgroundColor: vars.colour.accentHover,
  },
  ":active": {
    transform: "translate(4px, 4px)",
    boxShadow: "none",
    backgroundColor: vars.colour.accentHover,
  },
});

export const categoryNameStyle = style({
  fontSize: "1.4rem",
  fontWeight: 800,
  letterSpacing: "0.02em",
});

export const categoryMetaStyle = style({
  fontSize: "0.95rem",
  color: vars.colour.secondary,
  textTransform: "uppercase",
  letterSpacing: "0.06em",
});
