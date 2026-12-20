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

export const buildViewTimestampStyle = style({
  fontFamily: fonts.mono,
  fontSize: "0.875rem",
  textAlign: "center",
  color: vars.colour.muted,
  marginBlock: "-1rem 1.5rem",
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

export const buildViewActionsStyle = style({
  display: "flex",
  flexWrap: "wrap",
  justifyContent: "center",
  gap: "1rem",
  marginBottom: "2rem",
});

export const buildViewActionSectionStyle = style({
  marginTop: "2.5rem",
});

export const buildViewActionBarStyle = style([
  buildViewActionsStyle,
  {
    alignItems: "center",
    paddingInline: "1rem",
    marginBottom: 0,
  },
]);

export const buildViewDisclaimerStyle = style({
  maxWidth: "60ch",
  margin: "1rem auto 0",
  paddingInline: "1rem",
  color: vars.colour.red,
  fontSize: "0.875rem",
  lineHeight: 1.4,
  textAlign: "center",
  textWrap: "pretty",
});
