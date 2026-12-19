import { style } from "@vanilla-extract/css";
import { breakpoints, vars } from "../../styles/theme.css";

export const footerContainerStyle = style({
  display: "grid",
  gridTemplateColumns: "1fr",
  gap: "1.25rem",
  padding: "2rem 0",
  placeItems: "center",
  marginTop: '12.5rem',
  "@media": {
    [breakpoints.tablet]: {
      gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
    },
  },
});

export const footerLinkStyle = style({
  color: vars.colour.primary,
  fontSize: "large",
  fontWeight: "500",
  textDecoration: "underline",
  textUnderlineOffset: "0.5rem",
  ":hover": {
    color: vars.colour.accentTextHover,
    textUnderlineOffset: "0.75rem",
  },
});
