import { globalStyle, style, styleVariants } from "@vanilla-extract/css";
import { breakpoints, fonts, vars } from "../../../../../styles/theme.css";

const ResultItemContainerStyleBase = style({
  display: "grid",
  gridTemplateColumns: "1fr",
  alignItems: "center",
  justifyContent: "center",
  borderWidth: "0 3px",
  borderStyle: "solid",
  borderColor: vars.colour.primary,
  fontWeight: 500,
  "@media": {
    [breakpoints.desktop]: {
      gridTemplateColumns: "8fr 5fr",
    },
    [breakpoints.wide]: {
      fontSize: "1.125rem",
    },
  },
});

export const ResultItemContainerStyle = styleVariants({
  base: [ResultItemContainerStyleBase],
  /**
   * The items the one being replaced or the item being
   * added to the build.
   */
  disableDuringReplacementPrompt: [
    ResultItemContainerStyleBase,
    { pointerEvents: "none", color: vars.colour.muted },
  ],
  itemBeingReplaced: [
    ResultItemContainerStyleBase,
    {
      color: "#FFF",
      backgroundColor: vars.colour.red,
    },
  ],
  alreadyInBuild: [
    ResultItemContainerStyleBase,
    {
      backgroundColor: vars.colour.gold,
    },
  ],
});

export const ResultItemLinkStyle = style({
  padding: "1rem 1rem 0.5rem",
  color: vars.colour.primary,
  selectors: {
    [`${ResultItemContainerStyle["itemBeingReplaced"]} &`]: {
      color: "#FFF",
    },
    [`${ResultItemContainerStyle["itemBeingReplaced"]} &:hover`]: {
      color: "#FFF",
    },
    [`${ResultItemContainerStyle["disableDuringReplacementPrompt"]} &`]: {
      color: vars.colour.muted,
    },
  },

  "@media": {
    [breakpoints.desktop]: {
      textUnderlineOffset: "0.5rem",
      padding: "1.25rem",
      ":hover": {
        textDecoration: "underline",
        color: vars.colour.accentTextHover,
        textUnderlineOffset: "0.75rem",
      },
    },
    [breakpoints.wide]: {
      padding: "1.5rem",
      textOverflow: "ellipsis",
      whiteSpace: "nowrap",
      overflow: "hidden",
    },
  },
});

export const ResultItemDetailGridStyle = style({
  display: "grid",
  gridTemplateColumns: "1fr 1fr",
  rowGap: "0.75rem",
  alignItems: "center",
  justifyContent: "center",
  "@media": {
    [breakpoints.tablet]: {
      gridTemplateColumns: "2fr 1.5fr 1.5fr",
    },
  },
  height: "100%",
});

globalStyle(`${ResultItemDetailGridStyle} > *`, {
  textAlign: "center",
});
globalStyle(`${ResultItemDetailGridStyle} > .result-store`, {
  gridColumn: "1 / -1",
  "@media": {
    [breakpoints.tablet]: {
      gridColumn: "auto",
    },
  },
});

export const resultItemPriceStyle = style({
  fontFamily: fonts.mono,
});

export const resultItemAddToBuildButtonStyle = style({
  appearance: "none",
  backgroundClip: "padding-box",
  display: "flex",
  alignItems: "center",
  gap: "0.25rem",
  borderStyle: "solid",
  borderColor: "transparent",
  borderWidth: "3px 0 3px 3px",
  margin: 0,
  padding: "0.5rem",
  justifyContent: "center",
  "@media": {
    [breakpoints.desktop]: {
      padding: "0",
    },
  },
  ":hover": {
    backgroundColor: vars.colour.accentHover,
    borderColor: vars.colour.primary,
  },
  ":active": {
    backgroundColor: vars.colour.accentHover,
  },
  selectors: {
    [`${ResultItemContainerStyle["itemBeingReplaced"]} &:hover`]: {
      backgroundColor: vars.colour.redHover,
    },
    [`${ResultItemContainerStyle["alreadyInBuild"]} &:hover`]: {
      backgroundColor: vars.colour.goldHover,
    },
  },
  height: "100%",
});
