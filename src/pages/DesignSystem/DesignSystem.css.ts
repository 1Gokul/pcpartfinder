import { style, styleVariants } from "@vanilla-extract/css";
import { barcodeFont } from "../../styles/fonts.css";
import { fonts, vars } from "../../styles/theme.css";

export const pageStyle = style({
  display: "grid",
  gap: "2rem",
  maxWidth: "64rem",
  paddingBlock: "1rem 3rem",
});

export const headerStyle = style({
  display: "grid",
  gap: "0.5rem",
});

export const introStyle = style({
  maxWidth: "80ch",
  fontSize: vars.text.lg,
  lineHeight: 1.6,
  color: vars.colour.primary,
});

export const sectionStyle = style({
  display: "grid",
  gap: "1rem",
});

export const sectionTitleStyle = style({
  paddingBottom: "0.5rem",
  borderBottom: `1px solid ${vars.colour.secondary}`,
  color: vars.colour.secondary,
  fontSize: vars.text["2xl"],
  fontWeight: 800,
});

export const stackStyle = style({
  display: "grid",
  gap: "1rem",
});

export const rowStyle = style({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  gap: "1.25rem",
});

/* Typography */

export const typeRowStyle = style({
  display: "grid",
  gap: "0.75rem",
});

export const typeMetaStyle = style({
  fontFamily: fonts.mono,
  fontSize: vars.text.sm,
  color: vars.colour.muted,
});

export const displayStyle = style({
  fontSize: vars.text.display,
  lineHeight: 1.1,
  fontWeight: 800,
  color: vars.colour.primary,
});

export const headingStyle = style({
  fontSize: vars.text["2xl"],
  lineHeight: 1.2,
  fontWeight: 800,
  color: vars.colour.primary,
});

export const subheadingStyle = style({
  fontSize: vars.text.xl,
  lineHeight: 1.3,
  fontWeight: 700,
  color: vars.colour.primary,
});

export const bodyStyle = style({
  fontSize: vars.text.base,
  lineHeight: 1.6,
  color: vars.colour.primary,
});

export const smallStyle = style({
  fontSize: vars.text.sm,
  lineHeight: 1.5,
  color: vars.colour.primary,
});

export const textColourRowStyle = style({
  display: "grid",
  gap: "0.15rem",
});

export const monospaceRowStyle = style({
  display: "grid",
  gap: "0.5rem",
});

export const textColourSampleStyle = style({
  fontSize: vars.text.lg,
  fontWeight: 600,
});

export const textColourNameStyle = style({
  fontFamily: fonts.mono,
  fontSize: vars.text.sm,
  color: vars.colour.muted,
});

export const textPrimaryStyle = style({ color: vars.colour.primary });
export const textSecondaryStyle = style({ color: vars.colour.secondary });
export const textMutedStyle = style({ color: vars.colour.muted });
export const textAccentStyle = style({ color: vars.colour.accentTextHover });
export const textErrorStyle = style({ color: vars.colour.red });

export const inlineCodeStyle = style({
  padding: "0.1rem 0.3rem",
  backgroundColor: "transparent",
  fontFamily: fonts.mono,
  fontSize: vars.text.lg,
});

export const barcodeSampleStyle = style({
  fontFamily: barcodeFont,
  fontSize: vars.text["3xl"],
  lineHeight: 1,
  color: vars.colour.primary,
});

/* Colour */

export const swatchGridStyle = style({
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(14rem, 1fr))",
  gap: "1rem",
});

export const swatchStyle = style({
  display: "grid",
  gap: "0.5rem",
});

export const swatchBlockStyle = style({
  display: "grid",
  alignContent: "end",
  minHeight: "8rem",
  padding: "0.75rem",
  border: `1px solid ${vars.colour.primary}`,
});

export const swatchValuesStyle = style({
  display: "grid",
  gap: "0.15rem",
  fontFamily: fonts.mono,
  fontSize: vars.text.xs,
  lineHeight: 1.4,
});

export const swatchValuesLightStyle = style({
  selectors: {
    "[data-theme='dark'] &": {
      display: "none",
    },
  },
});

export const swatchValuesDarkStyle = style({
  display: "none",
  selectors: {
    "[data-theme='dark'] &": {
      display: "grid",
    },
  },
});

export const swatchColourStyle = styleVariants({
  bg: { backgroundColor: vars.colour.bg },
  primary: { backgroundColor: vars.colour.primary },
  secondary: { backgroundColor: vars.colour.secondary },
  muted: { backgroundColor: vars.colour.muted },
  accent: { backgroundColor: vars.colour.accent },
  accentHover: { backgroundColor: vars.colour.accentHover },
  red: { backgroundColor: vars.colour.red },
  gold: { backgroundColor: vars.colour.gold },
});

export const swatchLabelStyle = style({
  fontFamily: fonts.mono,
  fontSize: vars.text.xs,
  color: vars.colour.secondary,
});

/* Buttons and links */

export const demoItemStyle = style({
  display: "grid",
  justifyItems: "start",
  gap: "0.5rem",
});

export const demoLabelStyle = style({
  fontFamily: fonts.mono,
  fontSize: vars.text.xs,
  letterSpacing: "0.06em",
  textTransform: "uppercase",
  color: vars.colour.muted,
});

export const buttonStyle = style({
  padding: "0.5rem 1rem",
  border: `1px solid ${vars.colour.primary}`,
  backgroundColor: "transparent",
  boxShadow: vars.shadow.sm,
  color: vars.colour.primary,
  fontFamily: fonts.base,
  fontSize: vars.text.base,
  fontWeight: 600,
  cursor: "pointer",
  transition: "transform 80ms ease, box-shadow 80ms ease, background-color 120ms ease",
  selectors: {
    "&:hover, &[data-state='hover']": {
      transform: "translate(-2px, -2px)",
      boxShadow: `0.3rem 0.3rem 0 ${vars.colour.shadow}`,
      backgroundColor: vars.colour.accentHover,
    },
    "&:active, &[data-state='active']": {
      transform: "translate(2px, 2px)",
      boxShadow: "none",
      backgroundColor: vars.colour.accent,
    },
    "&:disabled, &[data-state='disabled']": {
      cursor: "not-allowed",
      opacity: 0.45,
      transform: "none",
      boxShadow: vars.shadow.sm,
      backgroundColor: "transparent",
    },
    "&:focus-visible, &[data-state='focus']": {
      outline: `2px solid ${vars.colour.accentTextHover}`,
      outlineOffset: "2px",
    },
  },
});

export const linkStyle = style({
  color: vars.colour.secondary,
  fontFamily: fonts.base,
  fontSize: vars.text.base,
  fontWeight: 600,
  textDecoration: "underline",
  textUnderlineOffset: "0.25em",
  cursor: "pointer",
  selectors: {
    "&:hover, &[data-state='hover']": {
      color: vars.colour.accentTextHover,
      textUnderlineOffset: "0.5em",
    },
    "&:active, &[data-state='active']": {
      color: vars.colour.primary,
    },
    "&:focus-visible, &[data-state='focus']": {
      outline: `2px solid ${vars.colour.accentTextHover}`,
      outlineOffset: "2px",
    },
  },
});

/* Form */

export const fieldStyle = style({
  display: "grid",
  gap: "0.35rem",
  maxWidth: "24rem",
});

export const labelStyle = style({
  fontSize: vars.text.sm,
  fontWeight: 700,
  color: vars.colour.primary,
});

export const inputStyle = style({
  padding: "0.5rem 0.75rem",
  border: `1px solid ${vars.colour.primary}`,
  backgroundColor: "transparent",
  color: vars.colour.primary,
  fontFamily: fonts.base,
  fontSize: vars.text.base,
  "::placeholder": {
    color: vars.colour.muted,
  },
  ":focus-visible": {
    outline: `2px solid ${vars.colour.accentTextHover}`,
    outlineOffset: "2px",
  },
  ":disabled": {
    cursor: "not-allowed",
    opacity: 0.45,
  },
  selectors: {
    "&[aria-invalid='true']": {
      borderColor: vars.colour.red,
      backgroundColor: vars.colour.redBg,
    },
    "&[aria-invalid='true']:focus-visible": {
      outlineColor: vars.colour.red,
    },
  },
});

export const errorTextStyle = style({
  fontSize: vars.text.xs,
  color: vars.colour.red,
});
