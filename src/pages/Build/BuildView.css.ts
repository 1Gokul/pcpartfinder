import { style } from "@vanilla-extract/css";
import { breakpoints, fonts, vars } from "../../styles/theme.css";

export const buildViewStatusStyle = style({
  fontFamily: fonts.mono,
  fontSize: "1.125rem",
  textAlign: "center",
  marginBlock: "4rem",
});

export const buildViewHeadingStyle = style({
  fontFamily: fonts.base,
  fontSize: "1.5rem",
  lineHeight: 1.5,
  fontWeight: 500,
  textAlign: "center",
  color: vars.colour.primary,
  margin: "1.5rem auto",
  padding: "1rem 0",
  overflowWrap: "anywhere",
  "@media": {
    [breakpoints.tablet]: {
      fontSize: "2rem",
      paddingInline: "1.25rem",
      maxWidth: "32rem",
    },
  },
});

export const buildViewWarningStyle = style({
  fontFamily: fonts.mono,
  textAlign: "center",
  lineHeight: 1.5,
  marginBlock: "0 1.5rem",
  textWrap: "pretty",
  "@media": {
    [breakpoints.tablet]: {
      paddingInline: "3rem",
    },
  },
});

export const buildViewEmptyStyle = style({
  padding: "1rem",
  lineHeight: 2,
  color: vars.colour.muted,
  fontStyle: "italic",
});

export const buildViewActionsStyle = style({
  display: "flex",
  flexWrap: "wrap",
  gap: "1rem",
  marginBottom: "2rem",
});
