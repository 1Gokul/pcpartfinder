import { keyframes, style } from "@vanilla-extract/css";
import { breakpoints, vars } from "../../styles/theme.css";
import { buttonStyle } from "../Search/Search.css";

export const buildActionsStyle = style({
  display: "flex",
  flexWrap: "wrap",
  justifyContent: "center",
  gap: "1rem",
  marginTop: "2.5rem",
  paddingInline: "1rem",
  "@media": {
    [breakpoints.tablet]: {
      gap: "1.5rem",
    },
  },
});

const buildActionButtonStyle = style([
  buttonStyle,
  {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "0.5rem",
    padding: "0.75rem 1.25rem",
    fontSize: "1.25rem",
    fontWeight: 600,
    ":disabled": {
      cursor: "not-allowed",
      opacity: 0.45,
      transform: "none",
      backgroundColor: vars.colour.accent,
      boxShadow: `0.2rem 0.2rem 0 ${vars.colour.shadow}`,
    },
    selectors: {
      '&[aria-disabled="true"]': {
        cursor: "not-allowed",
        opacity: 0.45,
        transform: "none",
        backgroundColor: vars.colour.accent,
        boxShadow: `0.2rem 0.2rem 0 ${vars.colour.shadow}`,
      },
    },
    "@media": {
      [breakpoints.tablet]: {
        fontSize: "1.125rem",
        padding: "0.875rem 1.5rem",
      },
    },
  },
]);

export const publishButtonStyle = style([buildActionButtonStyle]);

const secondaryBuildActionButtonStyle = style([
  buildActionButtonStyle,
  {
    color: vars.colour.primary,
    ":disabled": {
      cursor: "not-allowed",
      opacity: 0.45,
      transform: "none",
      backgroundColor: "transparent",
      boxShadow: `0.2rem 0.2rem 0 ${vars.colour.shadow}`,
    },
    selectors: {
      '&[aria-disabled="true"]': {
        cursor: "not-allowed",
        opacity: 0.45,
        transform: "none",
        backgroundColor: "transparent",
        boxShadow: `0.2rem 0.2rem 0 ${vars.colour.shadow}`,
      },
    },
  },
]);

export const copyMarkdownButtonStyle = style([secondaryBuildActionButtonStyle]);

export const copyLinkButtonStyle = style([secondaryBuildActionButtonStyle]);

export const browseBuildsButtonStyle = style([secondaryBuildActionButtonStyle]);

export const clearBuildButtonStyle = style([
  secondaryBuildActionButtonStyle,
  {
    color: vars.colour.red,
    borderColor: vars.colour.red,
    ":hover": {
      backgroundColor: vars.colour.redBgHover,
    },
    ":active": {
      backgroundColor: vars.colour.redBgHover,
    },
  },
]);

export const confirmClearBuildButtonStyle = style([
  buildActionButtonStyle,
  {
    backgroundColor: vars.colour.red,
    color: "#FFF",
    borderColor: vars.colour.red,
    ":hover": {
      backgroundColor: vars.colour.redHover,
    },
    ":active": {
      backgroundColor: vars.colour.redHover,
    },
  },
]);

export const cancelClearBuildButtonStyle = style([secondaryBuildActionButtonStyle]);

const spin = keyframes({
  from: { transform: "rotate(0deg)" },
  to: { transform: "rotate(360deg)" },
});

export const spinnerStyle = style({
  animation: `${spin} 1s linear infinite`,
});
