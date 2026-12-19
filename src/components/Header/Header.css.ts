import { style, styleVariants } from "@vanilla-extract/css";
import { breakpoints, vars } from "../../styles/theme.css";

export const headerWrapperStyle = style({
  marginBlock: "2rem",
  "@media": {
    [breakpoints.desktop]: {},
  },
});

const headerContainerStyleBase = style({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  boxSizing: "border-box",
  height: "5rem",
  width: "100%",
  borderWidth: "3px",
  borderColor: vars.colour.primary,
  borderStyle: "solid",

  "@media": {
    [breakpoints.desktop]: {
      height: "5.625rem",
    },
  },
});

export const headerContainerStyle = styleVariants({
  default: [headerContainerStyleBase],
  /**
   * Used on the /search page when no search has been made yet.
   * the logo is removed and the header is aligned to the right.
   */
  compact: [headerContainerStyleBase, { width: "fit-content", marginInline: "auto 0" }],
});

export const mobileMenuButtonStyle = style({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  maxWidth: "4rem",
  width: "100%",
  height: "100%",
  backgroundColor: "transparent",
  borderLeft: `2px solid ${vars.colour.primary}`,

  ":hover": {
    backgroundColor: vars.colour.accentHover,
  },
  ":active": {
    backgroundColor: vars.colour.accentHover,
  },

  "@media": {
    [breakpoints.tablet]: {
      display: "none",
    },
  },
  selectors: {
    [`${headerContainerStyle["compact"]} &`]: {
      display: "none",
    },
  },
});

const mobileNavContainerStyleBase = style({
  display: "flex",
  flexDirection: "column",
  overflow: "hidden",
  width: "100%",
  maxHeight: "0",
  borderColor: vars.colour.primary,
  borderStyle: "solid",
  borderWidth: "0 2px",

  "@media": {
    [breakpoints.tablet]: {
      display: "none",
    },
  },

  selectors: {
    [`${headerContainerStyle["compact"]} &`]: {
      display: "none",
    },
  },
});

export const mobileNavContainerStyle = styleVariants({
  default: [mobileNavContainerStyleBase],
  open: [mobileNavContainerStyleBase, { maxHeight: "20rem", borderWidth: "0 2px 2px 2px" }],
});

export const mobileNavLinkStyle = style({
  display: "block",
  color: vars.colour.primary,
  fontSize: "large",
  fontWeight: "500",
  textAlign: "center",
  padding: "1rem",
});

export const themeToggleStyle = style({
  display: "none",
  alignItems: "center",
  justifyContent: "center",
  flexShrink: 0,
  width: "4rem",
  height: "100%",
  color: vars.colour.primary,
  borderLeft: `2px solid ${vars.colour.primary}`,
  ":hover": {
    backgroundColor: vars.colour.accentHover,
  },
  ":active": {
    backgroundColor: vars.colour.accentHover,
  },
  "@media": {
    [breakpoints.tablet]: {
      display: "flex",
      width: "5rem",
      borderLeftWidth: "3px",
    },
  },
  selectors: {
    [`${headerContainerStyle["compact"]} &`]: {
      display: "flex",
    },
  },
});

export const mobileThemeToggleStyle = style({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  gap: "0.5rem",
  width: "100%",
  padding: "1rem",
  color: vars.colour.primary,
  fontSize: "large",
  fontWeight: 500,
  textAlign: "center",
  backgroundColor: "transparent",
  borderTop: `2px solid ${vars.colour.primary}`,
  ":hover": {
    backgroundColor: vars.colour.accentHover,
  },
  ":active": {
    backgroundColor: vars.colour.accentHover,
  },
});

export const headerLogoStyle = style({
  width: "clamp(11rem, 25vw, 21rem)",
  maxWidth: "100%",
  height: "auto",
  marginLeft: "1rem",
});

export const desktopNavStyle = style({
  display: "flex",
  height: "100%",
  marginLeft: "auto",
});

export const desktopNavLinkStyle = style({
  display: "none",
  color: vars.colour.primary,
  height: "100%",
  fontSize: "large",
  fontWeight: "500",
  textAlign: "center",
  width: "7rem",
  flexShrink: 0,
  borderColor: vars.colour.primary,
  borderStyle: "solid",
  borderWidth: "0 3px 0 0",
  ":first-child": {
    borderLeftWidth: "3px",
  },
  ":last-child": {
    borderRight: "0",
  },
  ":hover": {
    backgroundColor: vars.colour.accentHover,
  },
  "@media": {
    [breakpoints.tablet]: {
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    },
  },
  selectors: {
    [`${headerContainerStyle["compact"]} &`]: {
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      width: "6rem",
      "@media": {
        [breakpoints.tablet]: {
          width: "7rem",
        },
      },
    },
    [`${headerContainerStyle["compact"]} &:first-child`]: {
      borderLeftWidth: 0,
    },
  },
});
